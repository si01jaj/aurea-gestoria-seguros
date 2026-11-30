export type InsuranceCategory =
  | "AUTO"
  | "HOGAR"
  | "SALUD"
  | "VIDA"
  | "PYME_RC"
  | "COMERCIO";

export interface QuoteOption {
  insurer: string;
  planName: string;
  recommended: boolean;
  annualPrice: number;
  monthlyPrice: number;
  deductible: string;
  rating: string;
  highlights: string[];
  badgeColor: string;
}

export interface PricingInput {
  category: InsuranceCategory;
  postalCode?: string;
  // Auto
  vehicleBrand?: string;
  vehicleYear?: number;
  driverAge?: number;
  coverageLevel?: "terceros" | "terceros_ampliado" | "todo_riesgo";
  // Hogar
  homeSqm?: number;
  homeType?: "piso" | "chalet" | "atico";
  homeRole?: "propietario" | "inquilino";
  // Salud
  insuredCount?: number;
  ageBracket?: "18_35" | "36_50" | "51_65";
  copayment?: "sin_copago" | "copago_bajo";
  // Vida
  capitalAmount?: number;
  personAge?: number;
  // Pyme RC
  sector?: "tecnologia" | "construccion" | "consultoria" | "sanitario";
  turnover?: number;
  // Comercio
  businessSqm?: number;
  activity?: "oficina" | "tienda" | "hosteleria";
}

export const CATEGORY_META: Record<
  InsuranceCategory,
  {
    label: string;
    shortLabel: string;
    tagline: string;
    segment: "particulares" | "empresas";
  }
> = {
  AUTO: {
    label: "Seguro de Coche",
    shortLabel: "Auto",
    tagline: "Asistencia en carretera km 0 y libre elección de taller.",
    segment: "particulares",
  },
  HOGAR: {
    label: "Seguro de Hogar",
    shortLabel: "Hogar",
    tagline: "Protección integral para propietarios e inquilinos sin sorpresas.",
    segment: "particulares",
  },
  SALUD: {
    label: "Seguro de Salud",
    shortLabel: "Salud",
    tagline: "Cuadro médico nacional con videoconsulta 24/7 y reembolso.",
    segment: "particulares",
  },
  VIDA: {
    label: "Seguro de Vida",
    shortLabel: "Vida",
    tagline: "Tranquilidad familiar e hipotecaria hasta un 40% más económica.",
    segment: "particulares",
  },
  PYME_RC: {
    label: "Responsabilidad Civil Pyme",
    shortLabel: "RC Profesional",
    tagline: "Cobertura frente a reclamaciones para autónomos y sociedades.",
    segment: "empresas",
  },
  COMERCIO: {
    label: "Multirriesgo Comercio y Oficina",
    shortLabel: "Comercio",
    tagline: "Local, mercancía, pérdida de beneficios y ciberprotección.",
    segment: "empresas",
  },
};

function roundPrice(value: number): number {
  return Math.round(value * 100) / 100;
}

function zoneMultiplier(postalCode?: string): number {
  if (!postalCode) return 1.0;
  const prefix = postalCode.slice(0, 2);
  if (["28", "08"].includes(prefix)) return 1.09; // Madrid / Barcelona
  if (["46", "41", "29", "48"].includes(prefix)) return 1.04;
  return 0.96;
}

export function calculateQuotes(input: PricingInput): QuoteOption[] {
  const zone = zoneMultiplier(input.postalCode);

  switch (input.category) {
    case "AUTO": {
      const level = input.coverageLevel || "terceros_ampliado";
      const age = Number(input.driverAge) || 35;
      const year = Number(input.vehicleYear) || 2021;
      const baseByLevel =
        level === "terceros" ? 265 : level === "terceros_ampliado" ? 348 : 610;
      const ageFactor = age < 26 ? 1.32 : age > 65 ? 1.12 : 0.96;
      const yearFactor = year >= 2023 ? 1.08 : year <= 2015 ? 0.92 : 1.0;
      const base = baseByLevel * ageFactor * yearFactor * zone;

      return buildThreePlans(
        [
          {
            insurer: "Allianz",
            planName:
              level === "todo_riesgo"
                ? "Auto Óptimo Todo Riesgo"
                : level === "terceros_ampliado"
                  ? "Auto Plus Lunas y Robo"
                  : "Auto Esencial Terceros",
            factor: 1.0,
            recommended: true,
            deductible: level === "todo_riesgo" ? "Franquicia 200 €" : "Sin franquicia",
            rating: "4.9 ★ Servicio grúa",
            highlights: [
              "Asistencia en carretera desde el km 0",
              "Vehículo de sustitución hasta 7 días",
              "Defensa jurídica y gestión directa de multas",
            ],
            badgeColor: "#0071E3",
          },
          {
            insurer: "AXA",
            planName:
              level === "todo_riesgo"
                ? "Motor Vip Sin Franquicia"
                : "Motor Confort Ampliado",
            factor: 1.09,
            recommended: false,
            deductible: "Sin franquicia",
            rating: "4.8 ★ Peritación rápida",
            highlights: [
              "Libre elección de taller en toda España",
              "Valor a nuevo los 2 primeros años",
              "Reparación de lunas a domicilio en 24h",
            ],
            badgeColor: "#1D1D1F",
          },
          {
            insurer: "Zurich",
            planName: "Zurich Klinc Auto Digital",
            factor: 0.92,
            recommended: false,
            deductible: level === "todo_riesgo" ? "Franquicia 300 €" : "Sin franquicia",
            rating: "4.7 ★ Digital",
            highlights: [
              "Gestión de parte 100% desde el móvil",
              "Cobertura de colisión con animales cinegéticos",
              "Asistencia sanitaria ilimitada en centros concertados",
            ],
            badgeColor: "#34C759",
          },
        ],
        base
      );
    }

    case "HOGAR": {
      const sqm = Math.max(35, Math.min(450, Number(input.homeSqm) || 95));
      const roleFactor = input.homeRole === "inquilino" ? 0.62 : 1.0;
      const typeFactor = input.homeType === "chalet" ? 1.24 : input.homeType === "atico" ? 1.08 : 1.0;
      const base = (135 + sqm * 1.45) * roleFactor * typeFactor * zone;

      return buildThreePlans(
        [
          {
            insurer: "Mapfre",
            planName:
              input.homeRole === "inquilino" ? "Hogar Inquilino Total" : "Hogar Familiar Plus",
            factor: 1.02,
            recommended: true,
            deductible: "Sin franquicia",
            rating: "4.9 ★ Asistencia 24h",
            highlights: [
              "Daños por agua, rotura de cristales y estética",
              "Servicio manitas a domicilio (2 al año)",
              "Responsabilidad civil familiar de 600.000 €",
            ],
            badgeColor: "#0071E3",
          },
          {
            insurer: "Generali",
            planName: "Hogar Express Protegido",
            factor: 0.93,
            recommended: false,
            deductible: "Sin franquicia",
            rating: "4.7 ★ Precio competitivo",
            highlights: [
              "Robo y hurto dentro y fuera de la vivienda",
              "Protección jurídica y ocupación ilegal",
              "Reposición de electrodomésticos por subida de tensión",
            ],
            badgeColor: "#34C759",
          },
          {
            insurer: "Allianz",
            planName: "Hogar Premier Áurea",
            factor: 1.14,
            recommended: false,
            deductible: "Sin franquicia",
            rating: "4.8 ★ Todo Riesgo Accidental",
            highlights: [
              "Todo riesgo accidental para continente y contenido",
              "Asistencia informática y recuperación de datos",
              "Rehabilitación estética completa sin límites",
            ],
            badgeColor: "#1D1D1F",
          },
        ],
        base
      );
    }

    case "SALUD": {
      const count = Math.max(1, Math.min(8, Number(input.insuredCount) || 1));
      const ageFactor =
        input.ageBracket === "51_65" ? 1.48 : input.ageBracket === "36_50" ? 1.16 : 0.94;
      const copayFactor = input.copayment === "sin_copago" ? 1.18 : 0.88;
      const discount = count >= 3 ? 0.9 : count === 2 ? 0.95 : 1.0;
      const base = 580 * count * ageFactor * copayFactor * discount * zone;

      return buildThreePlans(
        [
          {
            insurer: "Sanitas",
            planName:
              input.copayment === "sin_copago" ? "Más Salud Sin Copagos" : "Más Salud Óptima",
            factor: 1.02,
            recommended: true,
            deductible: input.copayment === "sin_copago" ? "0 € copago" : "Copago reducido",
            rating: "4.9 ★ +51.000 especialistas",
            highlights: [
              "Hospitalización y cirugía sin listas de espera",
              "Videoconsulta 24h y analíticas a domicilio",
              "Cobertura dental básica incluida",
            ],
            badgeColor: "#0071E3",
          },
          {
            insurer: "Adeslas",
            planName: "Adeslas Plena Vital",
            factor: 0.97,
            recommended: false,
            deductible: input.copayment === "sin_copago" ? "0 € copago" : "Copago máx. 16 €",
            rating: "4.8 ★ Mayor cuadro médico",
            highlights: [
              "Acceso directo a todas las especialidades",
              "Pruebas diagnósticas de alta tecnología",
              "Asistencia médica internacional en viajes",
            ],
            badgeColor: "#34C759",
          },
          {
            insurer: "AXA",
            planName: "Óptima Plus Reembolso",
            factor: 1.16,
            recommended: false,
            deductible: "Reembolso 80%",
            rating: "4.8 ★ Libre elección",
            highlights: [
              "Reembolso de gastos fuera de cuadro médico",
              "Segunda opinión médica internacional",
              "Psicología y fisioterapia ampliadas",
            ],
            badgeColor: "#1D1D1F",
          },
        ],
        base
      );
    }

    case "VIDA": {
      const capital = Math.max(30000, Math.min(600000, Number(input.capitalAmount) || 150000));
      const age = Math.max(18, Math.min(68, Number(input.personAge) || 38));
      const ageRate = age < 35 ? 1.15 : age < 45 ? 1.75 : age < 55 ? 2.95 : 4.8;
      const base = (capital / 1000) * ageRate;

      return buildThreePlans(
        [
          {
            insurer: "Zurich",
            planName: "Vida Esencial + Invalidez IPA",
            factor: 0.96,
            recommended: true,
            deductible: "Sin carencias accidente",
            rating: "4.9 ★ Ahorro vs banco 42%",
            highlights: [
              "Fallecimiento + Invalidez Permanente Absoluta",
              "Anticipo de capital para gastos de sepelio",
              "Testamento online gratuito incluido",
            ],
            badgeColor: "#0071E3",
          },
          {
            insurer: "Mapfre",
            planName: "Vida Tranquilidad Hipoteca",
            factor: 1.05,
            recommended: false,
            deductible: "Doble capital accidente",
            rating: "4.8 ★ Cobertura completa",
            highlights: [
              "Doble indemnización en accidente de circulación",
              "Anticipo por diagnóstico de enfermedad grave",
              "Gestión integral de impuesto de sucesiones",
            ],
            badgeColor: "#1D1D1F",
          },
          {
            insurer: "Generali",
            planName: "Vida Protección Familiar",
            factor: 0.9,
            recommended: false,
            deductible: "Pago mensual flexible",
            rating: "4.7 ★ Contratación ágil",
            highlights: [
              "Sin reconocimiento médico hasta 200.000 €",
              "Orientación médica telefónica 24/7",
              "Vinculación flexible para revisión hipotecaria",
            ],
            badgeColor: "#34C759",
          },
        ],
        base
      );
    }

    case "PYME_RC": {
      const turnover = Math.max(20000, Math.min(5000000, Number(input.turnover) || 120000));
      const sectorFactor =
        input.sector === "construccion"
          ? 1.65
          : input.sector === "sanitario"
            ? 1.35
            : input.sector === "tecnologia"
              ? 1.05
              : 0.95;
      const base = (220 + (turnover / 10000) * 14) * sectorFactor * zone;

      return buildThreePlans(
        [
          {
            insurer: "AXA",
            planName: "RC Profesional & Explotación 600K",
            factor: 1.0,
            recommended: true,
            deductible: "Franquicia 300 €",
            rating: "4.9 ★ Especialistas Pyme",
            highlights: [
              "Límite de indemnización 600.000 € por siniestro",
              "RC Explotación, Patronal y Defensa Jurídica",
              "Certificado de cobertura inmediato en PDF",
            ],
            badgeColor: "#0071E3",
          },
          {
            insurer: "Hiscox",
            planName: "RC Tech & Consultoría Ágil",
            factor: 1.12,
            recommended: false,
            deductible: "Franquicia 250 €",
            rating: "4.9 ★ Cobertura ciber incluida",
            highlights: [
              "Errores profesionales y pérdida de documentos",
              "Extensión de ciberataques y brecha RGPD",
              "Ámbito geográfico Unión Europea y EE. UU.",
            ],
            badgeColor: "#1D1D1F",
          },
          {
            insurer: "Allianz",
            planName: "RC Negocio Esencial 300K",
            factor: 0.89,
            recommended: false,
            deductible: "Franquicia 400 €",
            rating: "4.7 ★ Ideal autónomos",
            highlights: [
              "Cobertura de 300.000 € adaptada a pliegos",
              "Fianzas judiciales y defensa penal",
              "Asesoría legal mercantil telefónica",
            ],
            badgeColor: "#34C759",
          },
        ],
        base
      );
    }

    case "COMERCIO": {
      const sqm = Math.max(25, Math.min(1000, Number(input.businessSqm) || 110));
      const actFactor =
        input.activity === "hosteleria" ? 1.38 : input.activity === "tienda" ? 1.12 : 0.92;
      const base = (240 + sqm * 2.2) * actFactor * zone;

      return buildThreePlans(
        [
          {
            insurer: "Allianz",
            planName: "Comercio Total + Pérdida Beneficios",
            factor: 1.02,
            recommended: true,
            deductible: "Sin franquicia",
            rating: "4.9 ★ Más elegido por pymes",
            highlights: [
              "Continente, mobiliario y existencias al 100%",
              "Indemnización diaria por cierre temporal",
              "Avería de maquinaria y bienes refrigerados",
            ],
            badgeColor: "#0071E3",
          },
          {
            insurer: "Mapfre",
            planName: "Multirriesgo Empresas Protegidas",
            factor: 1.08,
            recommended: false,
            deductible: "Sin franquicia en lunas",
            rating: "4.8 ★ Asistencia urgente 3h",
            highlights: [
              "Reposición urgente de escaparates y cerraduras",
              "RC Explotación y Patronal hasta 600.000 €",
              "Transporte de fondos y robo con violencia",
            ],
            badgeColor: "#1D1D1F",
          },
          {
            insurer: "Generali",
            planName: "Negocio Esencial Digital",
            factor: 0.91,
            recommended: false,
            deductible: "Franquicia 150 €",
            rating: "4.7 ★ Ahorro anual",
            highlights: [
              "Incendio, daños por agua y fenómenos atmosféricos",
              "Daños eléctricos en equipos TPV e informáticos",
              "Asistencia técnica informática en remoto",
            ],
            badgeColor: "#34C759",
          },
        ],
        base
      );
    }
  }
}

function buildThreePlans(
  templates: Array<{
    insurer: string;
    planName: string;
    factor: number;
    recommended: boolean;
    deductible: string;
    rating: string;
    highlights: string[];
    badgeColor: string;
  }>,
  base: number
): QuoteOption[] {
  return templates.map((t) => {
    const annualPrice = roundPrice(base * t.factor);
    const monthlyPrice = roundPrice((annualPrice * 1.03) / 12);
    return {
      insurer: t.insurer,
      planName: t.planName,
      recommended: t.recommended,
      annualPrice,
      monthlyPrice,
      deductible: t.deductible,
      rating: t.rating,
      highlights: t.highlights,
      badgeColor: t.badgeColor,
    };
  });
}
