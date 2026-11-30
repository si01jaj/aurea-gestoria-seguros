"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Clock, Sparkles, ArrowRight } from "lucide-react";

const CLAIM_STEPS = [
  {
    code: "01",
    label: "Parte online",
    time: "18 nov · 11:15",
    statusBadge: "Recibido en 2 min",
    badgeCls: "bg-[#0071E3]/20 text-[#64D2FF]",
    title: "Fotografías verificadas y parte registrado",
    detail:
      "El asegurado envía fotos desde el móvil sin llamadas en espera. Nexo valida coberturas al instante.",
  },
  {
    code: "02",
    label: "Tramitación",
    time: "18 nov · 16:40",
    statusBadge: "En Tramitación",
    badgeCls: "bg-[#5856D6]/25 text-[#BF5AF2]",
    title: "Defensa directa frente a la aseguradora",
    detail:
      "Tu tramitadora personal coordina cita preferente en taller concertado y vehículo de sustitución.",
  },
  {
    code: "03",
    label: "Peritaje",
    time: "20 nov · 09:20",
    statusBadge: "Peritación Aprobada",
    badgeCls: "bg-[#FF9F0A]/20 text-[#FFD60A]",
    title: "Sustitución de luna autorizada sin franquicia",
    detail:
      "Nexo defiende la aplicación correcta de póliza: reparación al 100% sin pérdida de bonificación.",
  },
  {
    code: "04",
    label: "Resolución",
    time: "21 nov · 13:05",
    statusBadge: "Cerrado 100%",
    badgeCls: "bg-[#30D158]/20 text-[#30D158]",
    title: "Vehículo entregado e indemnización liquidada",
    detail:
      "Cierre del expediente con encuesta de satisfacción 5/5 y seguimiento post-reparación.",
  },
];

export function ProClaimsShowcase() {
  const [activeStep, setActiveStep] = useState(2);
  const current = CLAIM_STEPS[activeStep];

  return (
    <section className="bg-black text-white py-24 sm:py-32 px-5 sm:px-8 relative overflow-hidden">
      {/* Glow ambiental Obsidian Pro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#0071E3]/[0.12] blur-[120px]"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative">
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-3.5 py-1 text-[12px] font-medium text-[#64D2FF]">
            <Sparkles className="w-3.5 h-3.5" />
            Nexo Pro · Defensa Activa de Siniestros
          </span>
          <h2 className="apple-headline apple-titanium-text-dark text-[36px] sm:text-[52px] font-semibold">
            Cuando ocurre un imprevisto, estamos de tu lado.
          </h2>
          <p className="text-[17px] leading-relaxed text-[#A1A1A6]">
            A diferencia de un comparador anónimo o un banco, en{" "}
            <strong className="text-white font-medium">Nexo Seguros</strong> defendemos tus
            intereses frente a la aseguradora. Declara tu parte en 2 minutos y sigue cada hito en
            tiempo real.
          </p>

          <div className="space-y-4 pt-2">
            {[
              {
                title: "Seguimiento en vivo con expediente único",
                desc: "Consulta en todo momento si tu parte está recibido, en peritación o resuelto.",
              },
              {
                title: "Certificados y recibos en un clic",
                desc: "Descarga certificados de cobertura para licitaciones, alquileres o DGT al instante.",
              },
            ].map((feature) => (
              <div key={feature.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#30D158] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[15px] font-semibold text-white">{feature.title}</h3>
                  <p className="text-[14px] text-[#A1A1A6]">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/siniestros"
              className="apple-btn-primary px-6 py-3 text-[14px]"
            >
              Probar seguimiento de siniestros
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/area-cliente"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-white px-6 py-3 text-[14px] font-medium transition-colors"
            >
              Abrir Área Cliente
            </Link>
          </div>
        </div>

        {/* Tarjeta Interactiva Obsidian Pro */}
        <div className="lg:col-span-6">
          <div className="apple-obsidian-card p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="text-[12px] text-[#A1A1A6]">Expediente interactivo</p>
                <p className="text-[18px] font-semibold text-white">
                  SIN-2026-104 · Allianz Auto
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${current.badgeCls}`}>
                {current.statusBadge}
              </span>
            </div>

            {/* Selector interactivo de 4 fases */}
            <div className="grid grid-cols-4 gap-2 my-6">
              {CLAIM_STEPS.map((st, idx) => {
                const selected = idx === activeStep;
                const completed = idx <= activeStep;
                return (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left p-3 rounded-2xl border transition-all ${
                      selected
                        ? "bg-white/10 border-[#64D2FF]/50"
                        : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.07]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`text-[11px] font-semibold ${
                          selected ? "text-[#64D2FF]" : "text-[#A1A1A6]"
                        }`}
                      >
                        {st.code}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          completed ? "bg-[#30D158]" : "bg-white/20"
                        }`}
                      />
                    </div>
                    <p className="text-[12px] font-medium text-white truncate">{st.label}</p>
                  </button>
                );
              })}
            </div>

            {/* Barra de progreso */}
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-6">
              <motion.div
                animate={{ width: `${((activeStep + 1) / CLAIM_STEPS.length) * 100}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="h-full rounded-full bg-gradient-to-r from-[#0071E3] via-[#64D2FF] to-[#30D158]"
              />
            </div>

            {/* Detalle del hito seleccionado */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 min-h-[124px]"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="text-[15px] font-semibold text-white">{current.title}</p>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[#A1A1A6] shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    {current.time}
                  </span>
                </div>
                <p className="text-[14px] leading-relaxed text-[#A1A1A6]">{current.detail}</p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-[13px]">
              <span className="text-[#A1A1A6]">Tramitadora asignada: Elena Navarro</span>
              <Link
                href="/siniestros?codigo=SIN-2026-104"
                className="text-[#64D2FF] font-medium hover:underline"
              >
                Ver expediente real →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
