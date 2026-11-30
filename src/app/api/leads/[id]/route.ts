import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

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
    const status = String(body.status || "ATENDIDO");

    if (!["NUEVO", "ATENDIDO"].includes(status)) {
      return NextResponse.json({ error: "Estado inválido." }, { status: 400 });
    }

    const updated = await prisma.contactLead.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ lead: updated });
  } catch (error) {
    console.error("Error actualizando lead:", error);
    return NextResponse.json({ error: "No se pudo actualizar la consulta." }, { status: 500 });
  }
}
