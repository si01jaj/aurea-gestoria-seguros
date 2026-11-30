import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

const VALID_STATUSES = ["NUEVA", "CONTACTADA", "EMITIDA", "DESCARTADA"];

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
    const existing = await prisma.quote.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Presupuesto no encontrado." }, { status: 404 });
    }

    const nextStatus = body.status ? String(body.status) : existing.status;
    if (!VALID_STATUSES.includes(nextStatus)) {
      return NextResponse.json({ error: "Estado de presupuesto inválido." }, { status: 400 });
    }

    const updated = await prisma.quote.update({
      where: { id },
      data: {
        status: nextStatus,
        notes: body.notes !== undefined ? String(body.notes) : existing.notes,
      },
    });

    let emittedPolicy = null;
    if (body.emitPolicy === true && nextStatus === "EMITIDA") {
      // Buscar usuario por email del presupuesto o asociarlo al cliente demo para poder inspeccionarlo en demo
      let owner = await prisma.user.findUnique({
        where: { email: existing.clientEmail.toLowerCase() },
      });
      if (!owner) {
        owner = await prisma.user.findUnique({
          where: { email: "carlos.mendoza@ejemplo.es" },
        });
      }

      if (owner) {
        const prefix = existing.selectedInsurer.slice(0, 3).toUpperCase();
        const randomNum = Math.floor(100000 + Math.random() * 899999);
        const startDate = new Date();
        const renewalDate = new Date();
        renewalDate.setFullYear(renewalDate.getFullYear() + 1);

        emittedPolicy = await prisma.policy.create({
          data: {
            policyNumber: `POL-${prefix}-${randomNum}`,
            userId: owner.id,
            category: existing.category,
            insurer: existing.selectedInsurer,
            productName: existing.selectedPlan,
            status: "ACTIVA",
            annualPremium: existing.annualPrice,
            paymentFrequency: "ANUAL",
            startDate,
            renewalDate,
            coverageSummary: `Póliza emitida desde presupuesto ${existing.reference} (${existing.clientName}). Análisis objetivo RDL 3/2020 completado.`,
            assetLabel: `${existing.clientName} · CP ${existing.postalCode}`,
          },
        });
      }
    }

    return NextResponse.json({ quote: updated, emittedPolicy });
  } catch (error) {
    console.error("Error actualizando presupuesto:", error);
    return NextResponse.json({ error: "No se pudo actualizar el presupuesto." }, { status: 500 });
  }
}
