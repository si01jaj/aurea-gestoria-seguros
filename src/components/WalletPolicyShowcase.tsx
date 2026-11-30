"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Home,
  HeartPulse,
  Building2,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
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
    bg: "from-[#1D1D1F] via-[#262629] to-[#111113]",
    textColor: "text-white",
    subColor: "text-white/70",
    icon: Car,
    policyRef: "POL-ALZ-982341",
    perks: ["Libre elección de taller", "Lunas a domicilio 24h"],
    peekBg: "bg-[#2C2C2E]",
  },
  {
    id: "HOGAR",
    insurer: "Mapfre",
    title: "Seguro de Hogar",
    subtitle: "Propietarios e Inquilinos",
    price: "18,40 €",
    period: "/mes",
    badge: "Daños por agua",
    bg: "from-[#0071E3] via-[#0066CC] to-[#004E9E]",
    textColor: "text-white",
    subColor: "text-white/80",
    icon: Home,
    policyRef: "POL-MAP-551902",
    perks: ["Servicio manitas incluido", "RC familiar 600.000 €"],
    peekBg: "bg-[#005BB5]",
  },
  {
    id: "SALUD",
    insurer: "Sanitas",
    title: "Seguro de Salud",
    subtitle: "Sin listas de espera",
    price: "49,50 €",
    period: "/mes",
    badge: "Videoconsulta 24h",
    bg: "from-[#FFFFFF] via-[#F5F5F7] to-[#E5E5EA]",
    textColor: "text-[#1D1D1F]",
    subColor: "text-[#6E6E73]",
    icon: HeartPulse,
    policyRef: "POL-SAN-331840",
    perks: ["+51.000 especialistas", "Dental básico incluido"],
    peekBg: "bg-[#D1D1D6]",
  },
  {
    id: "PYME_RC",
    insurer: "AXA / Hiscox",
    title: "RC Autónomos y Pymes",
    subtitle: "Cobertura + Gestoría DGT",
    price: "36,80 €",
    period: "/mes",
    badge: "Certificado al instante",
    bg: "from-[#14243B] via-[#0F1B2D] to-[#09121F]",
    textColor: "text-white",
    subColor: "text-white/75",
    icon: Building2,
    policyRef: "POL-AXA-774120",
    perks: ["Hasta 600.000 € RC", "Asesoría legal mercantil"],
    peekBg: "bg-[#1C2F4A]",
  },
];

export function WalletPolicyShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCard = WALLET_CARDS[activeIdx];
  const backCard1 = WALLET_CARDS[(activeIdx + 1) % WALLET_CARDS.length];
  const backCard2 = WALLET_CARDS[(activeIdx + 2) % WALLET_CARDS.length];
  const Icon = activeCard.icon;

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="rounded-[34px] bg-[#F5F5F7]/95 backdrop-blur-xl p-5 sm:p-6 border border-black/[0.08] shadow-[0_28px_70px_rgba(0,0,0,0.09)]">
        <div className="flex items-center justify-between mb-5 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
              Nexo Wallet · Cartera Unificada
            </p>
            <p className="text-[15px] font-semibold text-[#1D1D1F]">
              Todas tus pólizas en un solo lugar
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#34C759]/15 px-2.5 py-1 text-[11px] font-semibold text-[#1F7A36]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34C759] animate-pulse" />
            4 Activas
          </span>
        </div>

        {/* Pila Apple Wallet */}
        <div className="relative pt-6">
          {/* Tarjeta trasera 2 */}
          <motion.div
            key={`back2-${backCard2.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 0.72, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={() => setActiveIdx((activeIdx + 2) % WALLET_CARDS.length)}
            className={`cursor-pointer mx-6 h-10 -mb-6 rounded-t-[22px] ${backCard2.peekBg} border border-white/15 px-4 pt-2 flex items-start justify-between text-[10px] font-semibold uppercase tracking-wider text-white/75`}
          >
            <span>{backCard2.insurer}</span>
            <span>{backCard2.policyRef}</span>
          </motion.div>

          {/* Tarjeta trasera 1 */}
          <motion.div
            key={`back1-${backCard1.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={() => setActiveIdx((activeIdx + 1) % WALLET_CARDS.length)}
            className={`cursor-pointer mx-3 h-11 -mb-6 rounded-t-[24px] ${backCard1.peekBg} border border-white/20 px-4 pt-2 flex items-start justify-between text-[11px] font-semibold ${
              backCard1.id === "SALUD" ? "text-[#1D1D1F]/80" : "text-white/85"
            }`}
          >
            <span>{backCard1.insurer} · {backCard1.title}</span>
            <span>{backCard1.price}</span>
          </motion.div>

          {/* Tarjeta Principal Activa */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard.id}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className={`rounded-[26px] bg-gradient-to-br ${activeCard.bg} ${activeCard.textColor} p-6 shadow-[0_20px_45px_rgba(0,0,0,0.22)] border border-white/20 relative overflow-hidden`}
            >
              {/* Brillo especular metálico diagonal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/[0.12] blur-2xl"
              />

              <div className="relative flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${
                      activeCard.id === "SALUD"
                        ? "bg-black/5 border-black/10"
                        : "bg-white/15 backdrop-blur-md border-white/20"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span
                      className={`text-[11px] font-medium uppercase tracking-wider ${activeCard.subColor}`}
                    >
                      {activeCard.insurer}
                    </span>
                    <h3 className="text-[18px] font-semibold leading-tight">
                      {activeCard.title}
                    </h3>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
                    activeCard.id === "SALUD"
                      ? "bg-[#0071E3]/10 text-[#0071E3]"
                      : "bg-white/15 text-white"
                  }`}
                >
                  {activeCard.badge}
                </span>
              </div>

              <div className="relative mb-5">
                <p className={`text-[13px] mb-1 ${activeCard.subColor}`}>
                  {activeCard.subtitle}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-[34px] font-semibold tracking-tight">
                    {activeCard.price}
                  </span>
                  <span className={`text-[13px] ${activeCard.subColor}`}>
                    {activeCard.period}
                  </span>
                </div>
              </div>

              <div className="relative space-y-1.5 mb-5">
                {activeCard.perks.map((perk) => (
                  <div key={perk} className="flex items-center gap-2 text-[13px]">
                    <CheckCircle2 className="w-4 h-4 opacity-85 shrink-0" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>

              <div className="relative pt-4 border-t border-current/15 flex items-center justify-between text-[12px]">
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
          </AnimatePresence>
        </div>

        {/* Selector Segmentado Animado */}
        <div className="mt-4 grid grid-cols-4 gap-1.5 bg-black/[0.04] p-1 rounded-2xl">
          {WALLET_CARDS.map((card, index) => {
            const TabIcon = card.icon;
            const selected = index === activeIdx;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveIdx(index)}
                className={`relative flex flex-col items-center gap-1 py-2 px-2 rounded-[14px] text-[11px] font-medium transition-colors z-10 ${
                  selected ? "text-[#1D1D1F]" : "text-[#6E6E73] hover:text-[#1D1D1F]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="walletTabPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-[14px] bg-white shadow-sm ring-1 ring-black/[0.06] -z-10"
                  />
                )}
                <TabIcon className={`w-4 h-4 ${selected ? "text-[#0071E3]" : ""}`} />
                <span className="truncate w-full text-center">
                  {card.id === "PYME_RC"
                    ? "Pyme"
                    : card.id.charAt(0) + card.id.slice(1).toLowerCase()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Indicador de ahorro */}
        <div className="mt-4 pt-3 border-t border-black/[0.06] flex items-center justify-between text-[12px] px-1">
          <span className="inline-flex items-center gap-1.5 text-[#6E6E73]">
            <Sparkles className="w-3.5 h-3.5 text-[#0071E3]" />
            Ahorro medio anual Nexo
          </span>
          <span className="font-semibold text-[#1F7A36]">342 €/año</span>
        </div>
      </div>
    </div>
  );
}
