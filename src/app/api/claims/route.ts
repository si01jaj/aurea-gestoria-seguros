import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const claimNumber = searchParams.get("claimNumber")?.trim().toUpperCase();

  if (claimNumber) {
    const claim = await prisma.claim.findUnique({
      where: { claimNumber },
    });
    if (!claim) {
      return NextResponse.json(
        { error: `No encontramos ningún expediente con la referencia ${claimNumber}.` },
        { status: 404 }
      );
    }
    return NextResponse.json({ claim });
  }

  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Debes iniciar sesión o indicar una referencia." }, { status: 401 });
  }

  const where = user.role === "BROKER" ? {} : { userId: user.id };
  const claims = await prisma.claim.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ claims });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = await getSessionUser();

    const policyNumberRef = String(body.policyNumberRef || "").trim().toUpperCase();
    const reporterName = String(body.reporterName || user?.name || "").trim();
    const reporterEmail = String(body.reporterEmail || user?.email || "").trim().toLowerCase();
    const incidentType = String(body.incidentType || "").trim();
    const location = String(body.location || "").trim();
    const description = String(body.description || "").trim();
    const incidentDateStr = body.incidentDate ? String(body.incidentDate) : new Date().toISOString();

    if (!policyNumberRef || !reporterName || !reporterEmail || !incidentType || !location || !description) {
      return NextResponse.json(
        { error: "Completa todos los campos obligatorios del parte de siniestro." },
        { status: 400 }
      );
    }

    const linkedPolicy = await prisma.policy.findUnique({
      where: { policyNumber: policyNumberRef },
    });

    const randomCode = Math.floor(200 + Math.random() * 799);
    const claimNumber = `SIN-2026-${randomCode}`;
    const nowFormatted = new Date().toISOString().slice(0, 16).replace("T", " ");

    const timeline = [
      {
        date: nowFormatted,
        status: "RECIBIDO",
        note: "Parte de siniestro recibido en Áurea Seguros. Asignado a tramitación preferente.",
      },
    ];

    const claim = await prisma.claim.create({
      data: {
        claimNumber,
        policyId: linkedPolicy?.id || null,
        policyNumberRef,
        userId: user?.id || linkedPolicy?.userId || null,
        reporterName,
        reporterEmail,
        incidentDate: new Date(incidentDateStr),
        incidentType,
        location,
        description,
        estimatedAmount: body.estimatedAmount ? Number(body.estimatedAmount) : null,
        status: "RECIBIDO",
        assignedAgent: "Elena Navarro",
        timelineJson: JSON.stringify(timeline),
      },
    });

    return NextResponse.json({ claim }, { status: 201 });
  } catch (error) {
    console.error("Error registrando siniestro:", error);
    return NextResponse.json({ error: "No se pudo registrar el siniestro." }, { status: 500 });
  }
}
