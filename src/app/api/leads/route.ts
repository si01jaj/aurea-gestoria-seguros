import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== "BROKER") {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const leads = await prisma.contactLead.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const topic = String(body.topic || "Estudio personalizado de seguros").trim();
    const message = String(body.message || "").trim();
    const preferredContact = String(body.preferredContact || "TELEFONO").toUpperCase();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Completa nombre, correo, teléfono y tu consulta." },
        { status: 400 }
      );
    }

    const lead = await prisma.contactLead.create({
      data: {
        name,
        email,
        phone,
        topic,
        message,
        preferredContact: ["TELEFONO", "WHATSAPP", "EMAIL"].includes(preferredContact)
          ? preferredContact
          : "TELEFONO",
        status: "NUEVO",
      },
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch (error) {
    console.error("Error creando lead:", error);
    return NextResponse.json({ error: "No se pudo enviar la solicitud." }, { status: 500 });
  }
}
