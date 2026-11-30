"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Home,
  HeartPulse,
  Shield,
  Building2,
  Store,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Loader2,
  Printer,
} from "lucide-react";
import {
  calculateQuotes,
  CATEGORY_META,
  InsuranceCategory,
  QuoteOption,
} from "@/lib/pricing";

const CATEGORIES: Array<{ id: InsuranceCategory; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "AUTO", icon: Car },
  { id: "HOGAR", icon: Home },
  { id: "SALUD", icon: HeartPulse },
  { id: "VIDA", icon: Shield },
  { id: "PYME_RC", icon: Building2 },
  { id: "COMERCIO", icon: Store },
];

function TarificadorContent() {
  const searchParams = useSearchParams();
  const initialRamo = (searchParams.get("ramo") || "AUTO").toUpperCase() as InsuranceCategory;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [category, setCategory] = useState<InsuranceCategory>(
    CATEGORY_META[initialRamo] ? initialRamo : "AUTO"
  );
  const [postalCode, setPostalCode] = useState("28006");

  // Campos dinámicos
  const [vehicleBrand, setVehicleBrand] = useState("Volkswagen Golf");
  const [vehicleYear, setVehicleYear] = useState(2022);
  const [driverAge, setDriverAge] = useState(36);
  const [coverageLevel, setCoverageLevel] = useState<"terceros" | "terceros_ampliado" | "todo_riesgo">(
    "terceros_ampliado"
  );

  const [homeSqm, setHomeSqm] = useState(95);
  const [homeType, setHomeType] = useState<"piso" | "chalet" | "atico">("piso");
  const [homeRole, setHomeRole] = useState<"propietario" | "inquilino">("propietario");

  const [insuredCount, setInsuredCount] = useState(2);
  const [ageBracket, setAgeBracket] = useState<"18_35" | "36_50" | "51_65">("36_50");
  const [copayment, setCopayment] = useState<"sin_copago" | "copago_bajo">("sin_copago");

  const [capitalAmount, setCapitalAmount] = useState(150000);
  const [personAge, setPersonAge] = useState(38);

  const [sector, setSector] = useState<"tecnologia" | "construccion" | "consultoria" | "sanitario">(
    "consultoria"
  );
  const [turnover, setTurnover] = useState(150000);

  const [businessSqm, setBusinessSqm] = useState(110);
  const [activity, setActivity] = useState<"oficina" | "tienda" | "hosteleria">("oficina");

  // Resultados y guardado
  const [billingMode, setBillingMode] = useState<"MENSUAL" | "ANUAL">("MENSUAL");
  const [selectedPlan, setSelectedPlan] = useState<QuoteOption | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedReference, setSavedReference] = useState<string | null>(null);

  useEffect(() => {
    const qRamo = (searchParams.get("ramo") || "").toUpperCase() as InsuranceCategory;
    if (CATEGORY_META[qRamo]) {
      setCategory(qRamo);
      setStep(2);
    }
  }, [searchParams]);

  const detailsPayload = useMemo(() => {
    switch (category) {
      case "AUTO":
        return { vehicleBrand, vehicleYear, driverAge, coverageLevel };
      case "HOGAR":
        return { homeSqm, homeType, homeRole };
      case "SALUD":
        return { insuredCount, ageBracket, copayment };
      case "VIDA":
        return { capitalAmount, personAge };
      case "PYME_RC":
        return { sector, turnover };
      case "COMERCIO":
        return { businessSqm, activity };
    }
  }, [
    category,
    vehicleBrand,
    vehicleYear,
    driverAge,
    coverageLevel,
    homeSqm,
    homeType,
    homeRole,
    insuredCount,
    ageBracket,
    copayment,
    capitalAmount,
    personAge,
    sector,
    turnover,
    businessSqm,
    activity,
  ]);

  const options = useMemo(() => {
    return calculateQuotes({
      category,
      postalCode,
      ...detailsPayload,
    });
  }, [category, postalCode, detailsPayload]);

  useEffect(() => {
    setSelectedPlan(options.find((o) => o.recommended) || options[0]);
  }, [options]);

  async function handleSaveQuote(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPlan) return;
    setSaving(true);
    setSaveError(null);

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          postalCode,
          details: detailsPayload,
          selectedInsurer: selectedPlan.insurer,
          selectedPlan: selectedPlan.planName,
          clientName,
          clientEmail,
          clientPhone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSaveError(data.error || "No se pudo guardar el presupuesto.");
      } else {
        setSavedReference(data.quote.reference);
      }
    } catch {
      setSaveError("Error de red al guardar el presupuesto.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7]/60 py-14 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.08] px-3.5 py-1 text-[12px] font-medium text-[#0071E3] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Multitarificador Inteligente · Análisis Objetivo RDL 3/2020
          </span>
          <h1 className="apple-headline text-[34px] sm:text-[46px] font-semibold text-[#1D1D1F]">
            Calcula y compara en 3 pasos.
          </h1>
          <p className="text-[16px] text-[#6E6E73] mt-2">
            Precios orientativos reales entre aseguradoras líderes en España, guardados al instante
            en nuestra base de datos.
          </p>
        </div>

        {/* Stepper Apple */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10">
          {[
            { num: 1, label: "1. Ramo" },
            { num: 2, label: "2. Datos" },
            { num: 3, label: "3. Comparativa" },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => {
                if (s.num <= step || savedReference === null) {
                  setStep(s.num as 1 | 2 | 3);
                }
              }}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
                step === s.num
                  ? "bg-[#1D1D1F] text-white shadow-sm"
                  : step > s.num
                    ? "bg-white text-[#0071E3] border border-black/[0.08]"
                    : "bg-white/60 text-[#6E6E73]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* PASO 1 */}
          {step === 1 && (
            <motion.div
              key="tarificador-step-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="apple-card bg-white p-7 sm:p-10"
            >
            <h2 className="text-[22px] font-semibold text-[#1D1D1F] mb-6">
              ¿Qué seguro deseas calcular?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORIES.map(({ id, icon: Icon }) => {
                const meta = CATEGORY_META[id];
                const active = category === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setCategory(id);
                      setSavedReference(null);
                      setStep(2);
                    }}
                    className={`text-left p-6 rounded-[24px] border transition-all ${
                      active
                        ? "bg-[#0071E3]/[0.04] border-[#0071E3] shadow-sm"
                        : "bg-[#F5F5F7]/70 border-black/[0.06] hover:bg-white hover:border-black/15"
                    }`}
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-[#0071E3] mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-[17px] font-semibold text-[#1D1D1F]">{meta.label}</p>
                    <p className="text-[13px] text-[#6E6E73] mt-1">{meta.tagline}</p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* PASO 2 */}
        {step === 2 && (
          <motion.div
            key="tarificador-step-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="apple-card bg-white p-7 sm:p-10"
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0071E3]">
                  {CATEGORY_META[category].label}
                </p>
                <h2 className="text-[24px] font-semibold text-[#1D1D1F]">
                  Personaliza tu riesgo
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                <ArrowLeft className="w-4 h-4" />
                Cambiar ramo
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                  Código Postal (España)
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="apple-input"
                  placeholder="28006"
                />
              </div>

              {category === "AUTO" && (
                <>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Marca y modelo del vehículo
                    </label>
                    <input
                      type="text"
                      value={vehicleBrand}
                      onChange={(e) => setVehicleBrand(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Año de matriculación
                    </label>
                    <input
                      type="number"
                      min={2000}
                      max={2026}
                      value={vehicleYear}
                      onChange={(e) => setVehicleYear(Number(e.target.value))}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Edad del conductor habitual
                    </label>
                    <input
                      type="number"
                      min={18}
                      max={85}
                      value={driverAge}
                      onChange={(e) => setDriverAge(Number(e.target.value))}
                      className="apple-input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Modalidad de cobertura
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        { id: "terceros", label: "Terceros Básico" },
                        { id: "terceros_ampliado", label: "Terceros Ampliado (Lunas + Robo)" },
                        { id: "todo_riesgo", label: "Todo Riesgo" },
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() =>
                            setCoverageLevel(
                              lvl.id as "terceros" | "terceros_ampliado" | "todo_riesgo"
                            )
                          }
                          className={`py-3 px-4 rounded-2xl text-[13px] font-medium border transition-all ${
                            coverageLevel === lvl.id
                              ? "bg-[#1D1D1F] text-white border-[#1D1D1F]"
                              : "bg-[#F5F5F7] text-[#1D1D1F] border-transparent"
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {category === "HOGAR" && (
                <>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Superficie construida (m²)
                    </label>
                    <input
                      type="number"
                      min={30}
                      max={500}
                      value={homeSqm}
                      onChange={(e) => setHomeSqm(Number(e.target.value))}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Tipo de vivienda
                    </label>
                    <select
                      value={homeType}
                      onChange={(e) =>
                        setHomeType(e.target.value as "piso" | "chalet" | "atico")
                      }
                      className="apple-input"
                    >
                      <option value="piso">Piso en edificio</option>
                      <option value="atico">Ático o dúplex</option>
                      <option value="chalet">Chalet / Adosado</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Régimen de uso
                    </label>
                    <select
                      value={homeRole}
                      onChange={(e) =>
                        setHomeRole(e.target.value as "propietario" | "inquilino")
                      }
                      className="apple-input"
                    >
                      <option value="propietario">Propietario (Continente + Contenido)</option>
                      <option value="inquilino">Inquilino (Contenido + RC)</option>
                    </select>
                  </div>
                </>
              )}

              {category === "SALUD" && (
                <>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Número de asegurados
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={8}
                      value={insuredCount}
                      onChange={(e) => setInsuredCount(Number(e.target.value))}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Tramo de edad principal
                    </label>
                    <select
                      value={ageBracket}
                      onChange={(e) =>
                        setAgeBracket(e.target.value as "18_35" | "36_50" | "51_65")
                      }
                      className="apple-input"
                    >
                      <option value="18_35">18 a 35 años</option>
                      <option value="36_50">36 a 50 años</option>
                      <option value="51_65">51 a 65 años</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Modalidad de copago
                    </label>
                    <select
                      value={copayment}
                      onChange={(e) =>
                        setCopayment(e.target.value as "sin_copago" | "copago_bajo")
                      }
                      className="apple-input"
                    >
                      <option value="sin_copago">Sin copagos (Todo incluido)</option>
                      <option value="copago_bajo">Copago reducido</option>
                    </select>
                  </div>
                </>
              )}

              {category === "VIDA" && (
                <>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Capital asegurado (€)
                    </label>
                    <input
                      type="number"
                      step={10000}
                      min={30000}
                      max={600000}
                      value={capitalAmount}
                      onChange={(e) => setCapitalAmount(Number(e.target.value))}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Edad del asegurado
                    </label>
                    <input
                      type="number"
                      min={18}
                      max={68}
                      value={personAge}
                      onChange={(e) => setPersonAge(Number(e.target.value))}
                      className="apple-input"
                    />
                  </div>
                </>
              )}

              {category === "PYME_RC" && (
                <>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Sector de actividad
                    </label>
                    <select
                      value={sector}
                      onChange={(e) =>
                        setSector(
                          e.target.value as
                            | "tecnologia"
                            | "construccion"
                            | "consultoria"
                            | "sanitario"
                        )
                      }
                      className="apple-input"
                    >
                      <option value="consultoria">Consultoría / Despacho / Arquitectura</option>
                      <option value="tecnologia">Tecnología y Software</option>
                      <option value="sanitario">Clínicas y Servicios Sanitarios</option>
                      <option value="construccion">Construcción e Instalaciones</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Facturación anual estimada (€)
                    </label>
                    <input
                      type="number"
                      step={10000}
                      min={20000}
                      value={turnover}
                      onChange={(e) => setTurnover(Number(e.target.value))}
                      className="apple-input"
                    />
                  </div>
                </>
              )}

              {category === "COMERCIO" && (
                <>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Tipo de negocio
                    </label>
                    <select
                      value={activity}
                      onChange={(e) =>
                        setActivity(e.target.value as "oficina" | "tienda" | "hosteleria")
                      }
                      className="apple-input"
                    >
                      <option value="oficina">Oficina o Despacho Profesional</option>
                      <option value="tienda">Comercio Minorista / Tienda</option>
                      <option value="hosteleria">Restauración y Hostelería</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Superficie del local (m²)
                    </label>
                    <input
                      type="number"
                      min={25}
                      max={1000}
                      value={businessSqm}
                      onChange={(e) => setBusinessSqm(Number(e.target.value))}
                      className="apple-input"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="apple-btn-primary px-7 py-3 text-[15px]"
              >
                Ver comparativa en tiempo real
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* PASO 3 */}
        {step === 3 && (
          <motion.div
            key="tarificador-step-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                <ArrowLeft className="w-4 h-4" />
                Ajustar datos del estudio
              </button>

              <div className="inline-flex p-1 rounded-full bg-white border border-black/[0.08] self-start">
                <button
                  type="button"
                  onClick={() => setBillingMode("MENSUAL")}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                    billingMode === "MENSUAL"
                      ? "bg-[#1D1D1F] text-white"
                      : "text-[#6E6E73]"
                  }`}
                >
                  Pago mensual
                </button>
                <button
                  type="button"
                  onClick={() => setBillingMode("ANUAL")}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                    billingMode === "ANUAL"
                      ? "bg-[#1D1D1F] text-white"
                      : "text-[#6E6E73]"
                  }`}
                >
                  Pago anual (Ahorro 3%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {options.map((opt) => {
                const isSelected =
                  selectedPlan?.insurer === opt.insurer &&
                  selectedPlan?.planName === opt.planName;
                const displayPrice =
                  billingMode === "MENSUAL" ? opt.monthlyPrice : opt.annualPrice;

                return (
                  <div
                    key={`${opt.insurer}-${opt.planName}`}
                    onClick={() => setSelectedPlan(opt)}
                    className={`cursor-pointer apple-card bg-white p-7 flex flex-col justify-between transition-all ${
                      isSelected
                        ? "ring-2 ring-[#0071E3] shadow-xl"
                        : "hover:border-black/20"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[13px] font-bold tracking-tight uppercase text-[#1D1D1F]">
                          {opt.insurer}
                        </span>
                        {opt.recommended && (
                          <span className="rounded-full bg-[#0071E3] text-white px-2.5 py-0.5 text-[11px] font-semibold">
                            Recomendado Nexo
                          </span>
                        )}
                      </div>
                      <h3 className="text-[18px] font-semibold text-[#1D1D1F] leading-snug mb-1">
                        {opt.planName}
                      </h3>
                      <p className="text-[12px] text-[#6E6E73] mb-5">
                        {opt.rating} · {opt.deductible}
                      </p>

                      <div className="mb-6 pb-5 border-b border-black/[0.06]">
                        <div className="flex items-baseline gap-1 whitespace-nowrap">
                          <span className="text-[30px] lg:text-[32px] font-semibold tracking-tight text-[#1D1D1F]">
                            {displayPrice.toFixed(2).replace(".", ",")} €
                          </span>
                          <span className="text-[13px] text-[#6E6E73]">
                            {billingMode === "MENSUAL" ? "/mes" : "/año"}
                          </span>
                        </div>
                        <p className="text-[12px] text-[#6E6E73] mt-0.5">
                          {billingMode === "MENSUAL"
                            ? `Total anual equivalente: ${opt.annualPrice.toFixed(2).replace(".", ",")} €`
                            : `Equivalente a ${opt.monthlyPrice.toFixed(2).replace(".", ",")} €/mes`}
                        </p>
                      </div>

                      <ul className="space-y-2.5 mb-6">
                        {opt.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-[13px] text-[#1D1D1F]">
                            <CheckCircle2 className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedPlan(opt)}
                      className={`w-full py-2.5 rounded-full text-[13px] font-semibold transition-all ${
                        isSelected
                          ? "bg-[#0071E3] text-white"
                          : "bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]"
                      }`}
                    >
                      {isSelected ? "Opción seleccionada" : "Seleccionar esta oferta"}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Guardar Presupuesto en BD */}
            {savedReference ? (
              <div className="apple-card bg-white p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-[#34C759]/15 text-[#1F7A36] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
                  Presupuesto guardado en base de datos
                </p>
                <h3 className="text-[26px] font-semibold text-[#1D1D1F] mb-2">
                  Referencia {savedReference}
                </h3>
                <p className="text-[15px] text-[#6E6E73] max-w-lg mx-auto mb-6">
                  Hemos registrado tu comparativa con{" "}
                  <strong className="text-[#1D1D1F]">{selectedPlan?.insurer}</strong> (
                  {selectedPlan?.planName}) por{" "}
                  <strong className="text-[#1D1D1F]">
                    {selectedPlan?.annualPrice.toFixed(2).replace(".", ",")} €/año
                  </strong>
                  . Ya puedes revisarlo o emitir la póliza desde el Panel del Gestor.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] px-5 py-2.5 text-[14px] font-medium text-[#1D1D1F]"
                  >
                    <Printer className="w-4 h-4" />
                    Imprimir / Guardar PDF
                  </button>
                  <Link href="/panel-gestor" className="apple-btn-primary px-6 py-2.5 text-[14px]">
                    Ver en Panel Gestor
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveQuote} className="apple-card bg-white p-7 sm:p-9">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-[20px] font-semibold text-[#1D1D1F]">
                      Guarda este precio y recibe el proyecto oficial
                    </h3>
                    <p className="text-[14px] text-[#6E6E73]">
                      Oferta elegida:{" "}
                      <strong className="text-[#1D1D1F]">
                        {selectedPlan?.insurer} · {selectedPlan?.planName}
                      </strong>{" "}
                      ({selectedPlan?.monthlyPrice.toFixed(2).replace(".", ",")} €/mes)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Nombre completo / Empresa
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Marta Sánchez"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="marta@ejemplo.es"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Teléfono de contacto
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="612 000 111"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                </div>

                {saveError && (
                  <p className="text-[13px] text-[#D70015] bg-[#FF3B30]/10 px-4 py-2.5 rounded-2xl mb-4">
                    {saveError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-[#6E6E73]">
                    Información previa RDL 3/2020: cálculo objetivo sin compromiso de contratación.
                  </p>
                  <button
                    type="submit"
                    disabled={saving}
                    className="apple-btn-primary px-7 py-3 text-[15px] shrink-0"
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Guardando...
                      </>
                    ) : (
                      <>
                        Guardar presupuesto
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function TarificadorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-[#6E6E73]">
          Cargando multitarificador...
        </div>
      }
    >
      <TarificadorContent />
    </Suspense>
  );
}
