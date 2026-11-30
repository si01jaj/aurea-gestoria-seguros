import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { calculateQuotes, InsuranceCategory } from "@/lib/pricing";

const VALID_CATEGORIES: InsuranceCategory[] = [
  "AUTO",
  "HOGAR",
  "SALUD",
  "VIDA",
  "PYME_RC",
  "COMERCIO",
];

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== "BROKER") {
    return NextResponse.json(
      { error: "Acceso restringido al equipo gestor de la correduría." },
      { status: 403 }
    );
  }

  const quotes = await prisma.quote.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ quotes });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const category = String(body.category || "").toUpperCase() as InsuranceCategory;

    if (!VALID_CATEGORIES.includes(category)) {
      return NextResponse.json({ error: "Ramo de seguro no válido." }, { status: 400 });
    }

    const clientName = String(body.clientName || "").trim();
    const clientEmail = String(body.clientEmail || "").trim().toLowerCase();
    const clientPhone = String(body.clientPhone || "").trim();
    const postalCode = String(body.postalCode || "28001").trim();

    if (!clientName || !clientEmail || !clientPhone) {
      return NextResponse.json(
        { error: "Nombre, correo electrónico y teléfono son obligatorios para guardar tu estudio." },
        { status: 400 }
      );
    }

    const details = body.details && typeof body.details === "object" ? body.details : {};
    const options = calculateQuotes({
      category,
      postalCode,
      ...details,
    });

    const chosenOption =
      options.find(
        (opt) =>
          opt.insurer === body.selectedInsurer && opt.planName === body.selectedPlan
      ) || options[0];

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const reference = `COT-2026-${randomCode}`;

    const quote = await prisma.quote.create({
      data: {
        reference,
        category,
        clientName,
        clientEmail,
        clientPhone,
        postalCode,
        detailsJson: JSON.stringify(details),
        selectedInsurer: chosenOption.insurer,
        selectedPlan: chosenOption.planName,
        annualPrice: chosenOption.annualPrice,
        monthlyPrice: chosenOption.monthlyPrice,
        status: "NUEVA",
        notes: body.notes ? String(body.notes) : null,
      },
    });

    return NextResponse.json({ quote, options }, { status: 201 });
  } catch (error) {
    console.error("Error creando presupuesto:", error);
    return NextResponse.json({ error: "No se pudo guardar el presupuesto." }, { status: 500 });
  }
}
