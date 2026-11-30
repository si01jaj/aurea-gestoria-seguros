import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

const VALID_STATUSES = ["RECIBIDO", "EN_TRAMITACION", "PERITAJE", "RESUELTO"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user || user.role !== "BROKER") {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const existing = await prisma.claim.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ error: "Siniestro no encontrado." }, { status: 404 });
    }

    const nextStatus = body.status ? String(body.status) : existing.status;
    if (!VALID_STATUSES.includes(nextStatus)) {
      return NextResponse.json({ error: "Estado de siniestro inválido." }, { status: 400 });
    }

    let timeline: Array<{ date: string; status: string; note: string }> = [];
    try {
      timeline = JSON.parse(existing.timelineJson);
    } catch {
      timeline = [];
    }

    const note = body.note ? String(body.note).trim() : `Estado actualizado a ${nextStatus.replace("_", " ")}.`;
    const nowFormatted = new Date().toISOString().slice(0, 16).replace("T", " ");
    timeline.push({
      date: nowFormatted,
      status: nextStatus,
      note,
    });

    const updated = await prisma.claim.update({
      where: { id },
      data: {
        status: nextStatus,
        assignedAgent: body.assignedAgent ? String(body.assignedAgent) : existing.assignedAgent,
        timelineJson: JSON.stringify(timeline),
      },
    });

    return NextResponse.json({ claim: updated });
  } catch (error) {
    console.error("Error actualizando siniestro:", error);
    return NextResponse.json({ error: "No se pudo actualizar el siniestro." }, { status: 500 });
  }
}
