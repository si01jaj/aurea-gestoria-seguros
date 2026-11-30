"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Car, Home, HeartPulse, Building2, CheckCircle2, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const WALLET_CARDS = [
  {
    id: "AUTO",
    insurer: "Allianz",
    title: "Seguro de Coche",
    subtitle: "Todo Riesgo · Sin sorpresas",
    price: "29,90 €",
    period: "/mes",
    badge: "Asistencia km 0",
    bg: "from-[#1D1D1F] to-[#2C2C2E]",
    textColor: "text-white",
    subColor: "text-white/70",
    icon: Car,
    policyRef: "POL-ALZ-982341",
    perks: ["Libre elección de taller", "Lunas a domicilio 24h"],
  },
  {
    id: "HOGAR",
    insurer: "Mapfre",
    title: "Seguro de Hogar",
    subtitle: "Propietarios e Inquilinos",
    price: "18,40 €",
    period: "/mes",
    badge: "Daños por agua",
    bg: "from-[#0071E3] to-[#005BB5]",
    textColor: "text-white",
    subColor: "text-white/80",
    icon: Home,
    policyRef: "POL-MAP-551902",
    perks: ["Servicio manitas incluido", "RC familiar 600.000 €"],
  },
  {
    id: "SALUD",
    insurer: "Sanitas",
    title: "Seguro de Salud",
    subtitle: "Sin listas de espera",
    price: "49,50 €",
    period: "/mes",
    badge: "Videoconsulta 24h",
    bg: "from-[#F5F5F7] to-[#E8E8ED]",
    textColor: "text-[#1D1D1F]",
    subColor: "text-[#6E6E73]",
    icon: HeartPulse,
    policyRef: "POL-SAN-331840",
    perks: ["+51.000 especialistas", "Dental básico incluido"],
  },
  {
    id: "PYME_RC",
    insurer: "AXA / Hiscox",
    title: "RC Autónomos y Pymes",
    subtitle: "Cobertura + Gestoría DGT",
    price: "36,80 €",
    period: "/mes",
    badge: "Certificado al instante",
    bg: "from-[#112A46] to-[#0A192F]",
    textColor: "text-white",
    subColor: "text-white/75",
    icon: Building2,
    policyRef: "POL-AXA-774120",
    perks: ["Hasta 600.000 € RC", "Asesoría legal mercantil"],
  },
];

export function WalletPolicyShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCard = WALLET_CARDS[activeIdx];
  const Icon = activeCard.icon;

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-[34px] bg-[#F5F5F7] p-5 sm:p-6 border border-black/[0.07] shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
        <div className="flex items-center justify-between mb-4 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
              Cartera Unificada Áurea
            </p>
            <p className="text-[15px] font-semibold text-[#1D1D1F]">
              Todas tus pólizas en un solo lugar
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#34C759]/15 px-2.5 py-1 text-[11px] font-semibold text-[#1F7A36]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34C759]" />
            4 Activas
          </span>
        </div>

        {/* Tarjeta Principal Estilo Apple Wallet */}
        <motion.div
          key={activeCard.id}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className={`rounded-[26px] bg-gradient-to-br ${activeCard.bg} ${activeCard.textColor} p-6 shadow-xl relative overflow-hidden`}
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/15">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <span className={`text-[11px] font-medium uppercase tracking-wider ${activeCard.subColor}`}>
                  {activeCard.insurer}
                </span>
                <h3 className="text-[18px] font-semibold leading-tight">
                  {activeCard.title}
                </h3>
              </div>
            </div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
              {activeCard.badge}
            </span>
          </div>

          <div className="mb-5">
            <p className={`text-[13px] mb-1 ${activeCard.subColor}`}>{activeCard.subtitle}</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[32px] font-semibold tracking-tight">
                {activeCard.price}
              </span>
              <span className={`text-[13px] ${activeCard.subColor}`}>{activeCard.period}</span>
            </div>
          </div>

          <div className="space-y-1.5 mb-5">
            {activeCard.perks.map((perk) => (
              <div key={perk} className="flex items-center gap-2 text-[13px]">
                <CheckCircle2 className="w-4 h-4 opacity-85 shrink-0" />
                <span>{perk}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-current/15 flex items-center justify-between text-[12px]">
            <span className={activeCard.subColor}>{activeCard.policyRef}</span>
            <Link
              href={`/tarificador?ramo=${activeCard.id}`}
              className="inline-flex items-center gap-1 font-semibold hover:underline"
            >
              Cotizar este ramo
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Selector Segmentado de Tarjetas */}
        <div className="mt-4 grid grid-cols-4 gap-2">
          {WALLET_CARDS.map((card, index) => {
            const TabIcon = card.icon;
            const selected = index === activeIdx;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveIdx(index)}
                className={`flex flex-col items-center gap-1 py-2.5 px-2 rounded-2xl text-[11px] font-medium transition-all ${
                  selected
                    ? "bg-white text-[#1D1D1F] shadow-sm ring-1 ring-black/[0.08]"
                    : "text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-white/60"
                }`}
              >
                <TabIcon className={`w-4 h-4 ${selected ? "text-[#0071E3]" : ""}`} />
                <span className="truncate w-full text-center">
                  {card.id === "PYME_RC" ? "Pyme" : card.id.charAt(0) + card.id.slice(1).toLowerCase()}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
