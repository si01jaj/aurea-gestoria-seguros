import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

const VALID_STATUSES = ["PENDIENTE", "EN_PROCESO", "COMPLETADA"];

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
    const status = String(body.status || "");

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: "Estado inválido." }, { status: 400 });
    }

    const updated = await prisma.gestoriaRequest.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ request: updated });
  } catch (error) {
    console.error("Error actualizando trámite:", error);
    return NextResponse.json({ error: "No se pudo actualizar el trámite." }, { status: 500 });
  }
}
