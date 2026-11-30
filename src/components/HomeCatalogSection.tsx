"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Car,
  Home,
  HeartPulse,
  Shield,
  Building2,
  Store,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const PARTICULARES_ITEMS = [
  {
    ramo: "AUTO",
    title: "Seguro de Coche y Moto",
    desc: "Comparamos Allianz, AXA y Zurich con libre elección de taller, asistencia km 0 y gestión de multas.",
    priceFrom: "Desde 22 €/mes",
    icon: Car,
    accent: "bg-[#0071E3]/10 text-[#0071E3]",
    span: "md:col-span-2",
  },
  {
    ramo: "HOGAR",
    title: "Seguro de Hogar",
    desc: "Para propietarios e inquilinos: daños por agua, robo, RC familiar y servicio manitas 24h.",
    priceFrom: "Desde 11 €/mes",
    icon: Home,
    accent: "bg-[#34C759]/15 text-[#1F7A36]",
    span: "",
  },
  {
    ramo: "SALUD",
    title: "Seguro de Salud",
    desc: "Cuadro médico nacional sin listas de espera, urgencias 24h y videoconsulta inmediata.",
    priceFrom: "Desde 42 €/mes",
    icon: HeartPulse,
    accent: "bg-[#FF3B30]/10 text-[#D70015]",
    span: "",
  },
  {
    ramo: "VIDA",
    title: "Seguro de Vida e Hipoteca",
    desc: "Ahorra hasta un 40% respecto al seguro vinculado de tu banco sin perder coberturas.",
    priceFrom: "Desde 9 €/mes",
    icon: Shield,
    accent: "bg-[#5856D6]/10 text-[#4240B8]",
    span: "md:col-span-2",
  },
];

const EMPRESAS_ITEMS = [
  {
    ramo: "PYME_RC",
    title: "Responsabilidad Civil Profesional",
    desc: "Cobertura a medida para autónomos, despachos técnicos, consultoras y empresas ante reclamaciones de terceros.",
    priceFrom: "Desde 19 €/mes",
    icon: Building2,
    accent: "bg-[#0071E3]/10 text-[#0071E3]",
    span: "md:col-span-2",
  },
  {
    ramo: "COMERCIO",
    title: "Multirriesgo Comercio y Oficina",
    desc: "Protege local, maquinaria, existencias, pérdida de beneficios y equipos informáticos.",
    priceFrom: "Desde 24 €/mes",
    icon: Store,
    accent: "bg-[#FF9500]/15 text-[#B25E00]",
    span: "",
  },
  {
    ramo: "PYME_RC",
    title: "Ciberriesgos y RGPD",
    desc: "Respuesta ante ransomware, suplantación de identidad y sanciones de protección de datos.",
    priceFrom: "Desde 29 €/mes",
    icon: Sparkles,
    accent: "bg-[#1D1D1F]/10 text-[#1D1D1F]",
    span: "",
  },
  {
    ramo: "SALUD",
    title: "Salud Colectivo y Convenio",
    desc: "Retribución flexible y seguros obligatorios de convenio colectivo para tu plantilla.",
    priceFrom: "Estudio a medida",
    icon: HeartPulse,
    accent: "bg-[#34C759]/15 text-[#1F7A36]",
    span: "md:col-span-2",
  },
];

export function HomeCatalogSection() {
  const [segment, setSegment] = useState<"particulares" | "empresas">("particulares");
  const items = segment === "particulares" ? PARTICULARES_ITEMS : EMPRESAS_ITEMS;

  return (
    <section id="seguros" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0071E3] mb-2">
            Catálogo Multicompañía
          </p>
          <h2 className="apple-headline text-[34px] sm:text-[46px] font-semibold text-[#1D1D1F]">
            Una póliza exacta para cada etapa.
          </h2>
        </div>

        {/* Selector Segmentado Apple */}
        <div className="inline-flex p-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.06] self-start">
          <button
            type="button"
            onClick={() => setSegment("particulares")}
            className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all ${
              segment === "particulares"
                ? "bg-white text-[#1D1D1F] shadow-sm"
                : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            Particulares
          </button>
          <button
            type="button"
            onClick={() => setSegment("empresas")}
            className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all ${
              segment === "empresas"
                ? "bg-white text-[#1D1D1F] shadow-sm"
                : "text-[#6E6E73] hover:text-[#1D1D1F]"
            }`}
          >
            Empresas y Autónomos
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={`/tarificador?ramo=${item.ramo}`}
              className={`apple-card apple-card-hover bg-[#F5F5F7]/75 hover:bg-white p-8 flex flex-col justify-between min-h-[240px] ${item.span}`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.accent}`}
                  >
                    <Icon className="w-6 h-6" />
                  </span>
                  <span className="text-[12px] font-semibold text-[#1D1D1F] bg-white px-3 py-1 rounded-full border border-black/[0.06]">
                    {item.priceFrom}
                  </span>
                </div>
                <h3 className="text-[22px] font-semibold tracking-tight text-[#1D1D1F] mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#6E6E73] max-w-xl">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0071E3]">
                Calcular precio en 60 segundos
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
