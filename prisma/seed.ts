import crypto from "node:crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export async function seedDatabase() {
  console.log("Sembrando datos iniciales de Nexo Seguros...");

  const clientUser = await prisma.user.upsert({
    where: { email: "carlos.mendoza@ejemplo.es" },
    update: {},
    create: {
      email: "carlos.mendoza@ejemplo.es",
      passwordHash: hashPassword("Demo2026!"),
      name: "Carlos Mendoza Ruiz",
      dniNie: "48291045K",
      phone: "612 345 678",
      companyName: "Estudio Mendoza Arquitectura S.L.",
      role: "CLIENT",
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@nexoseguros.es" },
    update: {
      passwordHash: hashPassword("Admin2026!"),
      companyName: "Nexo Correduría y Gestoría Digital S.L.",
    },
    create: {
      email: "admin@nexoseguros.es",
      passwordHash: hashPassword("Admin2026!"),
      name: "Elena Navarro Gómez",
      dniNie: "51029384M",
      phone: "910 482 910",
      companyName: "Nexo Correduría y Gestoría Digital S.L.",
      role: "BROKER",
    },
  });

  const policiesData = [
    {
      policyNumber: "POL-ALZ-982341",
      userId: clientUser.id,
      category: "AUTO",
      insurer: "Allianz",
      productName: "Auto Óptimo Todo Riesgo (Franquicia 200 €)",
      status: "ACTIVA",
      annualPremium: 618.4,
      paymentFrequency: "ANUAL",
      startDate: new Date("2026-01-15T00:00:00Z"),
      renewalDate: new Date("2027-01-15T00:00:00Z"),
      coverageSummary:
        "Todo riesgo con franquicia 200 €, asistencia km 0, lunas a domicilio, vehículo de sustitución 7 días y defensa jurídica.",
      assetLabel: "Audi Q3 Sportback · 4829 LXP",
    },
    {
      policyNumber: "POL-MAP-551902",
      userId: clientUser.id,
      category: "HOGAR",
      insurer: "Mapfre",
      productName: "Hogar Familiar Plus",
      status: "ACTIVA",
      annualPremium: 284.5,
      paymentFrequency: "ANUAL",
      startDate: new Date("2026-03-01T00:00:00Z"),
      renewalDate: new Date("2027-03-01T00:00:00Z"),
      coverageSummary:
        "Continente 180.000 €, contenido 45.000 €, daños por agua, robo, RC familiar 600.000 € y servicio manitas.",
      assetLabel: "Vivienda C/ Velázquez 48, 4ºB · Madrid",
    },
    {
      policyNumber: "POL-SAN-331840",
      userId: clientUser.id,
      category: "SALUD",
      insurer: "Sanitas",
      productName: "Más Salud Sin Copagos",
      status: "PENDIENTE_RENOVACION",
      annualPremium: 1296.0,
      paymentFrequency: "MENSUAL",
      startDate: new Date("2025-12-10T00:00:00Z"),
      renewalDate: new Date("2026-12-10T00:00:00Z"),
      coverageSummary:
        "Cuadro médico nacional completo sin copagos, hospitalización, urgencias 24h, dental básico y videoconsulta.",
      assetLabel: "Unidad familiar (2 asegurados)",
    },
    {
      policyNumber: "POL-AXA-774120",
      userId: clientUser.id,
      category: "PYME_RC",
      insurer: "AXA",
      productName: "RC Profesional Arquitectura & Explotación",
      status: "ACTIVA",
      annualPremium: 445.0,
      paymentFrequency: "SEMESTRAL",
      startDate: new Date("2026-02-10T00:00:00Z"),
      renewalDate: new Date("2027-02-10T00:00:00Z"),
      coverageSummary:
        "Límite 600.000 € por siniestro, RC profesional técnica, patronal, defensa penal y fianzas.",
      assetLabel: "Estudio Mendoza Arquitectura S.L.",
    },
  ];

  const createdPolicies: Record<string, string> = {};
  for (const p of policiesData) {
    const record = await prisma.policy.upsert({
      where: { policyNumber: p.policyNumber },
      update: {},
      create: p,
    });
    createdPolicies[p.policyNumber] = record.id;
  }

  const claimsData = [
    {
      claimNumber: "SIN-2026-104",
      policyId: createdPolicies["POL-ALZ-982341"],
      policyNumberRef: "POL-ALZ-982341",
      userId: clientUser.id,
      reporterName: "Carlos Mendoza Ruiz",
      reporterEmail: "carlos.mendoza@ejemplo.es",
      incidentDate: new Date("2026-11-18T10:30:00Z"),
      incidentType: "Impacto en luna delantera e intermitente",
      location: "M-30 km 14, Madrid",
      description:
        "Proyección de grava desde camión en incorporación a M-30 provocando fisura de 12 cm en parabrisas.",
      estimatedAmount: 540,
      status: "PERITAJE",
      assignedAgent: "Elena Navarro",
      timelineJson: JSON.stringify([
        {
          date: "2026-11-18 11:15",
          status: "RECIBIDO",
          note: "Parte registrado online en Nexo Seguros. Documentación fotográfica verificada.",
        },
        {
          date: "2026-11-18 16:40",
          status: "EN_TRAMITACION",
          note: "Expediente trasladado a Allianz. Solicitada cita preferente en taller concertado.",
        },
        {
          date: "2026-11-20 09:20",
          status: "PERITAJE",
          note: "Perito asignado; reparación autorizada sin afectación de bonificación ni franquicia.",
        },
      ]),
    },
    {
      claimNumber: "SIN-2026-089",
      policyId: createdPolicies["POL-MAP-551902"],
      policyNumberRef: "POL-MAP-551902",
      userId: clientUser.id,
      reporterName: "Carlos Mendoza Ruiz",
      reporterEmail: "carlos.mendoza@ejemplo.es",
      incidentDate: new Date("2026-09-05T18:00:00Z"),
      incidentType: "Daños por agua en baño principal",
      location: "C/ Velázquez 48, 4ºB, Madrid",
      description:
        "Rotura de latiguillo bajo lavabo con filtración parcial a techo de cocina del vecino inferior.",
      estimatedAmount: 1120,
      status: "RESUELTO",
      assignedAgent: "Javier Soler",
      timelineJson: JSON.stringify([
        {
          date: "2026-09-05 19:05",
          status: "RECIBIDO",
          note: "Urgencia reportada. Enviado fontanero de guardia en 90 minutos.",
        },
        {
          date: "2026-09-07 10:15",
          status: "PERITAJE",
          note: "Valoración de pintura estética en vivienda propia y colindante.",
        },
        {
          date: "2026-09-19 14:30",
          status: "RESUELTO",
          note: "Pintura completada e indemnización abonada al 100% por Mapfre.",
        },
      ]),
    },
  ];

  for (const c of claimsData) {
    await prisma.claim.upsert({
      where: { claimNumber: c.claimNumber },
      update: {},
      create: c,
    });
  }

  const quotesData = [
    {
      reference: "COT-2026-4102",
      category: "AUTO",
      clientName: "Lucía Fernández Gil",
      clientEmail: "lucia.fernandez@correo.es",
      clientPhone: "654 908 112",
      postalCode: "28006",
      detailsJson: JSON.stringify({
        vehicleBrand: "BMW Serie 1 118i",
        vehicleYear: 2023,
        driverAge: 34,
        coverageLevel: "todo_riesgo",
      }),
      selectedInsurer: "Allianz",
      selectedPlan: "Auto Óptimo Todo Riesgo",
      annualPrice: 693.45,
      monthlyPrice: 59.52,
      status: "NUEVA",
      notes: "Interesada en comparar franquicia 200 € vs sin franquicia.",
    },
    {
      reference: "COT-2026-4103",
      category: "PYME_RC",
      clientName: "Marcos Ortega Diseño S.L.",
      clientEmail: "marcos@ortegastudio.es",
      clientPhone: "678 112 409",
      postalCode: "08008",
      detailsJson: JSON.stringify({
        sector: "tecnologia",
        turnover: 240000,
      }),
      selectedInsurer: "Hiscox",
      selectedPlan: "RC Tech & Consultoría Ágil",
      annualPrice: 682.12,
      monthlyPrice: 58.55,
      status: "CONTACTADA",
      notes: "Enviado proyecto comparativo con extensión ciber.",
    },
    {
      reference: "COT-2026-4104",
      category: "SALUD",
      clientName: "Patricia Serrano Vega",
      clientEmail: "p.serrano@ejemplo.es",
      clientPhone: "633 789 001",
      postalCode: "46002",
      detailsJson: JSON.stringify({
        insuredCount: 3,
        ageBracket: "36_50",
        copayment: "sin_copago",
      }),
      selectedInsurer: "Sanitas",
      selectedPlan: "Más Salud Sin Copagos",
      annualPrice: 2232.91,
      monthlyPrice: 191.66,
      status: "NUEVA",
      notes: "Solicita información de carencias para parto y pediatría.",
    },
    {
      reference: "COT-2026-4105",
      category: "HOGAR",
      clientName: "David Alonso Martín",
      clientEmail: "dalonso@correo.es",
      clientPhone: "622 440 318",
      postalCode: "41004",
      detailsJson: JSON.stringify({
        homeSqm: 115,
        homeType: "piso",
        homeRole: "propietario",
      }),
      selectedInsurer: "Mapfre",
      selectedPlan: "Hogar Familiar Plus",
      annualPrice: 320.1,
      monthlyPrice: 27.48,
      status: "EMITIDA",
      notes: "Póliza emitida y domiciliada para el 01/12.",
    },
    {
      reference: "COT-2026-4106",
      category: "COMERCIO",
      clientName: "Clínica Dental Sonrisa Norte",
      clientEmail: "gerencia@sonrisanorte.es",
      clientPhone: "699 304 551",
      postalCode: "28020",
      detailsJson: JSON.stringify({
        businessSqm: 140,
        activity: "oficina",
      }),
      selectedInsurer: "Allianz",
      selectedPlan: "Comercio Total + Pérdida Beneficios",
      annualPrice: 560.72,
      monthlyPrice: 48.13,
      status: "NUEVA",
      notes: "Pendiente validar capital de maquinaria clínica.",
    },
  ];

  for (const q of quotesData) {
    await prisma.quote.upsert({
      where: { reference: q.reference },
      update: {},
      create: q,
    });
  }

  const gestoriaData = [
    {
      reference: "GES-2026-201",
      userId: clientUser.id,
      clientName: "Carlos Mendoza Ruiz",
      clientEmail: "carlos.mendoza@ejemplo.es",
      clientPhone: "612 345 678",
      serviceType: "CERTIFICADO_COBERTURA",
      details:
        "Certificado oficial de estar al corriente de pago en RC Profesional para licitación pública municipal.",
      status: "COMPLETADA",
    },
    {
      reference: "GES-2026-202",
      userId: null,
      clientName: "Roberto Iglesias Pardo",
      clientEmail: "roberto.iglesias@ejemplo.es",
      clientPhone: "645 210 998",
      serviceType: "TRANSFERENCIA_VEHICULO",
      details:
        "Cambio de titularidad vehículo matrícula 9104 KLM (Madrid) + cancelación póliza anterior y emisión nueva.",
      status: "EN_PROCESO",
    },
    {
      reference: "GES-2026-203",
      userId: null,
      clientName: "Restaurante La Brasa S.L.",
      clientEmail: "admin@labrasa.es",
      clientPhone: "688 502 314",
      serviceType: "REVISION_POLIZAS",
      details:
        "Auditoría gratuita de 4 pólizas actuales (local, RC, convenio colectivo hostelería y vida socios) para detectar duplicidades.",
      status: "PENDIENTE",
    },
  ];

  for (const g of gestoriaData) {
    await prisma.gestoriaRequest.upsert({
      where: { reference: g.reference },
      update: {},
      create: g,
    });
  }

  const existingLeadsCount = await prisma.contactLead.count();
  if (existingLeadsCount === 0) {
    await prisma.contactLead.createMany({
      data: [
        {
          name: "Sofía Morales Torres",
          email: "sofia.morales@ejemplo.es",
          phone: "619 884 201",
          topic: "Estudio gratuito cartera familiar",
          message:
            "Tenemos coche, hogar y vida con el banco y queremos revisar si podemos ahorrar manteniendo coberturas.",
          preferredContact: "TELEFONO",
          status: "NUEVO",
        },
        {
          name: "Transportes Levante S.L.",
          email: "flotas@transporteslevante.es",
          phone: "963 220 415",
          topic: "Flota 8 furgonetas + RC Mercancías",
          message: "Buscamos correduría que unifique vencimientos y gestione siniestros sin call centers.",
          preferredContact: "EMAIL",
          status: "ATENDIDO",
        },
        {
          name: "Álvaro Ruiz Gómez",
          email: "alvaro.ruiz@ejemplo.es",
          phone: "670 319 842",
          topic: "Baja póliza vida vinculada hipoteca",
          message: "Me cumple en 45 días y necesito carta formal de oposición a la prórroga.",
          preferredContact: "WHATSAPP",
          status: "NUEVO",
        },
      ],
    });
  }

  console.log("Seed completado correctamente.");
}

seedDatabase()
  .catch((err) => {
    console.error("Error ejecutando seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
