import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

const VALID_SERVICES = [
  "TRANSFERENCIA_VEHICULO",
  "REVISION_POLIZAS",
  "CERTIFICADO_COBERTURA",
  "BAJA_POLIZA",
  "ASESORIA_PYME",
];

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Debes iniciar sesión." }, { status: 401 });
  }

  const where = user.role === "BROKER" ? {} : { userId: user.id };
  const requests = await prisma.gestoriaRequest.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ requests });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = await getSessionUser();

    const serviceType = String(body.serviceType || "").toUpperCase();
    if (!VALID_SERVICES.includes(serviceType)) {
      return NextResponse.json({ error: "Tipo de trámite de gestoría inválido." }, { status: 400 });
    }

    const clientName = String(body.clientName || user?.name || "").trim();
    const clientEmail = String(body.clientEmail || user?.email || "").trim().toLowerCase();
    const clientPhone = String(body.clientPhone || user?.phone || "").trim();
    const details = String(body.details || "").trim();

    if (!clientName || !clientEmail || !clientPhone || !details) {
      return NextResponse.json(
        { error: "Completa nombre, correo, teléfono y descripción del trámite." },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(300 + Math.random() * 699);
    const reference = `GES-2026-${randomCode}`;

    const created = await prisma.gestoriaRequest.create({
      data: {
        reference,
        userId: user?.id || null,
        clientName,
        clientEmail,
        clientPhone,
        serviceType,
        details,
        status: "PENDIENTE",
      },
    });

    return NextResponse.json({ request: created }, { status: 201 });
  } catch (error) {
    console.error("Error creando trámite gestoría:", error);
    return NextResponse.json({ error: "No se pudo registrar el trámite." }, { status: 500 });
  }
}
