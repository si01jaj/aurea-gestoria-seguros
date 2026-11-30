"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Check } from "lucide-react";

const POLICY_TYPES = [
  { id: "AUTO", label: "Coche / Moto", avgSavingPct: 0.21 },
  { id: "HOGAR", label: "Hogar", avgSavingPct: 0.24 },
  { id: "VIDA", label: "Vida Hipoteca", avgSavingPct: 0.38 },
  { id: "PYME_RC", label: "Autónomo / Pyme", avgSavingPct: 0.22 },
];

export function SavingsEstimator() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["AUTO", "HOGAR", "VIDA"]);
  const [annualSpend, setAnnualSpend] = useState(1450);

  function toggleType(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  }

  const avgRate =
    selectedIds.reduce((sum, id) => {
      const found = POLICY_TYPES.find((p) => p.id === id);
      return sum + (found ? found.avgSavingPct : 0.2);
    }, 0) / selectedIds.length;

  const estimatedAnnualSaving = Math.round(annualSpend * avgRate);
  const fiveYearSaving = estimatedAnnualSaving * 5;
  const primaryRamo = selectedIds[0] || "AUTO";

  return (
    <section className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="apple-card bg-gradient-to-br from-[#F5F5F7] via-[#FFFFFF] to-[#F5F5F7] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/10 px-3.5 py-1 text-[12px] font-semibold text-[#0071E3]">
            <Sparkles className="w-3.5 h-3.5" />
            Simulador de Optimización de Cartera
          </span>
          <h2 className="apple-headline text-[30px] sm:text-[40px] font-semibold text-[#1D1D1F]">
            Descubre cuánto puedes ahorrar agrupando tus pólizas.
          </h2>
          <p className="text-[15px] text-[#6E6E73] max-w-xl">
            Muchos clientes pagan entre un 20% y un 40% de sobrecoste en seguros vinculados de
            banca o renovaciones automáticas sin revisar.
          </p>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#6E6E73] mb-2.5">
              1. Selecciona qué seguros tienes actualmente
            </p>
            <div className="flex flex-wrap gap-2.5">
              {POLICY_TYPES.map((p) => {
                const active = selectedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggleType(p.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium border transition-all ${
                      active
                        ? "bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm"
                        : "bg-white text-[#1D1D1F] border-black/10 hover:border-black/25"
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5 text-[#30D158]" />}
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                2. Gasto anual aproximado entre todos
              </p>
              <span className="text-[18px] font-semibold text-[#1D1D1F]">
                {annualSpend.toLocaleString("es-ES")} €/año
              </span>
            </div>
            <input
              type="range"
              min={400}
              max={6000}
              step={50}
              value={annualSpend}
              onChange={(e) => setAnnualSpend(Number(e.target.value))}
              aria-label="Gasto anual aproximado en seguros"
              className="w-full accent-[#0071E3] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#6E6E73] mt-1">
              <span>400 €</span>
              <span>3.000 €</span>
              <span>6.000 €</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[26px] bg-[#1D1D1F] text-white p-7 sm:p-8 shadow-2xl space-y-5">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#64D2FF]">
              Ahorro estimado con Nexo Seguros
            </p>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-[46px] sm:text-[52px] font-semibold tracking-tight leading-none">
                  {estimatedAnnualSaving.toLocaleString("es-ES")} €
                </span>
                <span className="text-[15px] text-white/70">/año</span>
              </div>
              <p className="text-[14px] text-white/75 mt-2">
                Equivalente a{" "}
                <strong className="text-[#30D158]">
                  {fiveYearSaving.toLocaleString("es-ES")} €
                </strong>{" "}
                ahorrados en 5 años manteniendo o mejorando coberturas.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-2 text-[13px] text-white/80">
              <p>• Estudio gratuito entre +25 aseguradoras</p>
              <p>• Carta legal de baja sin coste incluida</p>
            </div>

            <Link
              href={`/tarificador?ramo=${primaryRamo}`}
              className="apple-btn-primary w-full py-3.5 text-[14px]"
            >
              Comprobar precio exacto ahora
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
