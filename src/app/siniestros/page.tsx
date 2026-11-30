"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  Search,
  CheckCircle2,
  Loader2,
  Clock,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

interface TimelineItem {
  date: string;
  status: string;
  note: string;
}

interface ClaimRecord {
  id: string;
  claimNumber: string;
  policyNumberRef: string;
  reporterName: string;
  reporterEmail: string;
  incidentDate: string;
  incidentType: string;
  location: string;
  description: string;
  estimatedAmount: number | null;
  status: string;
  assignedAgent: string;
  timelineJson: string;
}

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  RECIBIDO: { label: "Recibido", cls: "bg-[#0071E3]/15 text-[#0071E3]" },
  EN_TRAMITACION: { label: "En Tramitación", cls: "bg-[#5856D6]/15 text-[#4240B8]" },
  PERITAJE: { label: "En Peritaje", cls: "bg-[#FF9500]/20 text-[#A85600]" },
  RESUELTO: { label: "Resuelto", cls: "bg-[#34C759]/20 text-[#1F7A36]" },
};

function SiniestrosContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("codigo") || "";

  const [tab, setTab] = useState<"declarar" | "seguir">(initialCode ? "seguir" : "declarar");

  // Formulario declaración
  const [policyNumberRef, setPolicyNumberRef] = useState("POL-ALZ-982341");
  const [reporterName, setReporterName] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [incidentDate, setIncidentDate] = useState(new Date().toISOString().slice(0, 10));
  const [incidentType, setIncidentType] = useState("Daños materiales / Colisión");
  const [location, setLocation] = useState("");
  const [estimatedAmount, setEstimatedAmount] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [createdClaim, setCreatedClaim] = useState<ClaimRecord | null>(null);

  // Seguimiento
  const [searchCode, setSearchCode] = useState(initialCode || "SIN-2026-104");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [foundClaim, setFoundClaim] = useState<ClaimRecord | null>(null);

  async function lookupClaim(codeToFind: string) {
    if (!codeToFind.trim()) return;
    setSearching(true);
    setSearchError(null);
    try {
      const res = await fetch(
        `/api/claims?claimNumber=${encodeURIComponent(codeToFind.trim())}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      if (!res.ok) {
        setFoundClaim(null);
        setSearchError(data.error || "No se encontró el expediente.");
      } else {
        setFoundClaim(data.claim);
      }
    } catch {
      setSearchError("Error de conexión al consultar el siniestro.");
    } finally {
      setSearching(false);
    }
  }

  useEffect(() => {
    if (initialCode) {
      setTab("seguir");
      lookupClaim(initialCode);
    }
  }, [initialCode]);

  async function handleDeclare(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          policyNumberRef,
          reporterName,
          reporterEmail,
          incidentDate,
          incidentType,
          location,
          estimatedAmount: estimatedAmount ? Number(estimatedAmount) : null,
          description,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "No se pudo registrar el parte.");
      } else {
        setCreatedClaim(data.claim);
        setSearchCode(data.claim.claimNumber);
        setDescription("");
      }
    } catch {
      setSubmitError("Error de red al enviar el parte.");
    } finally {
      setSubmitting(false);
    }
  }

  function parseTimeline(json: string): TimelineItem[] {
    try {
      return JSON.parse(json);
    } catch {
      return [];
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7]/60 py-14 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0071E3] mb-2">
              Centro de Siniestros Áurea
            </p>
            <h1 className="apple-headline text-[34px] sm:text-[46px] font-semibold text-[#1D1D1F]">
              Defensa directa de tus partes.
            </h1>
            <p className="text-[16px] text-[#6E6E73] mt-2 max-w-2xl">
              Comunica un siniestro en menos de 2 minutos o consulta en tiempo real el estado de tu
              expediente.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-white border border-black/[0.08] self-start">
            <button
              type="button"
              onClick={() => setTab("declarar")}
              className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all ${
                tab === "declarar"
                  ? "bg-[#1D1D1F] text-white shadow-sm"
                  : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              Declarar siniestro
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("seguir");
                if (!foundClaim) lookupClaim(searchCode);
              }}
              className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all ${
                tab === "seguir"
                  ? "bg-[#1D1D1F] text-white shadow-sm"
                  : "text-[#6E6E73] hover:text-[#1D1D1F]"
              }`}
            >
              Seguir expediente
            </button>
          </div>
        </div>

        {tab === "declarar" && (
          <>
            {createdClaim ? (
              <div className="apple-card bg-white p-9 text-center">
                <div className="w-14 h-14 rounded-full bg-[#34C759]/15 text-[#1F7A36] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0071E3]">
                  Parte de siniestro registrado
                </p>
                <h2 className="text-[28px] font-semibold text-[#1D1D1F] mt-1 mb-2">
                  Expediente {createdClaim.claimNumber}
                </h2>
                <p className="text-[15px] text-[#6E6E73] max-w-lg mx-auto mb-6">
                  Hemos asignado el expediente a{" "}
                  <strong className="text-[#1D1D1F]">{createdClaim.assignedAgent}</strong>. Guarda
                  tu código para seguir cada avance en tiempo real.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setTab("seguir");
                      lookupClaim(createdClaim.claimNumber);
                    }}
                    className="apple-btn-primary px-6 py-2.5 text-[14px]"
                  >
                    Ver timeline del expediente
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreatedClaim(null)}
                    className="rounded-full bg-[#F5F5F7] px-5 py-2.5 text-[14px] font-medium text-[#1D1D1F]"
                  >
                    Declarar otro parte
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDeclare} className="apple-card bg-white p-7 sm:p-10 space-y-5">
                <div className="flex items-center gap-3 pb-4 border-b border-black/[0.06]">
                  <span className="w-10 h-10 rounded-2xl bg-[#FF9500]/15 text-[#B25E00] flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="text-[20px] font-semibold text-[#1D1D1F]">
                      Nuevo parte de siniestro online
                    </h2>
                    <p className="text-[13px] text-[#6E6E73]">
                      Para emergencias urgentes en carretera o vivienda llama al 910 482 910 (24h).
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Nº de Póliza (ej. POL-ALZ-982341)
                    </label>
                    <input
                      type="text"
                      required
                      value={policyNumberRef}
                      onChange={(e) => setPolicyNumberRef(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Nombre del declarante
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Carlos Mendoza"
                      value={reporterName}
                      onChange={(e) => setReporterName(e.target.value)}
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
                      placeholder="carlos@ejemplo.es"
                      value={reporterEmail}
                      onChange={(e) => setReporterEmail(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Fecha del incidente
                    </label>
                    <input
                      type="date"
                      required
                      value={incidentDate}
                      onChange={(e) => setIncidentDate(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Tipología del siniestro
                    </label>
                    <select
                      value={incidentType}
                      onChange={(e) => setIncidentType(e.target.value)}
                      className="apple-input"
                    >
                      <option>Daños materiales / Colisión</option>
                      <option>Rotura de lunas o cristales</option>
                      <option>Daños por agua / Fontanería</option>
                      <option>Robo o hurto</option>
                      <option>Reclamación de Responsabilidad Civil</option>
                      <option>Asistencia médica o reembolso</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Lugar del suceso
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ciudad, calle o carretera"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-3">
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Descripción detallada de lo ocurrido
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Describe cómo se produjo el incidente y si hay terceros implicados..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="apple-input resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                      Importe est. (€, opcional)
                    </label>
                    <input
                      type="number"
                      min={0}
                      placeholder="Ej. 450"
                      value={estimatedAmount}
                      onChange={(e) => setEstimatedAmount(e.target.value)}
                      className="apple-input"
                    />
                  </div>
                </div>

                {submitError && (
                  <p className="text-[13px] text-[#D70015] bg-[#FF3B30]/10 px-4 py-2.5 rounded-2xl">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="apple-btn-primary px-7 py-3 text-[15px]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Registrando parte...
                    </>
                  ) : (
                    <>
                      Enviar parte de siniestro
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </>
        )}

        {tab === "seguir" && (
          <div className="space-y-6">
            <div className="apple-card bg-white p-6 sm:p-8">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  lookupClaim(searchCode);
                }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#6E6E73] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchCode}
                    onChange={(e) => setSearchCode(e.target.value)}
                    placeholder="Introduce tu código de expediente (ej. SIN-2026-104)"
                    className="apple-input pl-11"
                  />
                </div>
                <button
                  type="submit"
                  disabled={searching}
                  className="apple-btn-primary px-7 py-3 text-[14px] shrink-0"
                >
                  {searching ? "Buscando..." : "Consultar estado"}
                </button>
              </form>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-[#6E6E73]">
                <span>Expedientes demo disponibles:</span>
                {["SIN-2026-104", "SIN-2026-089"].map((demo) => (
                  <button
                    key={demo}
                    type="button"
                    onClick={() => {
                      setSearchCode(demo);
                      lookupClaim(demo);
                    }}
                    className="rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] px-3 py-1 font-medium text-[#1D1D1F]"
                  >
                    {demo}
                  </button>
                ))}
              </div>
            </div>

            {searchError && (
              <div className="apple-card bg-white p-6 flex items-center gap-3 text-[#D70015]">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <p className="text-[14px]">{searchError}</p>
              </div>
            )}

            {foundClaim && (
              <div className="apple-card bg-white p-7 sm:p-9 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-black/[0.06]">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                      Póliza {foundClaim.policyNumberRef} · Tramitadora: {foundClaim.assignedAgent}
                    </p>
                    <h2 className="text-[24px] font-semibold text-[#1D1D1F]">
                      {foundClaim.claimNumber} — {foundClaim.incidentType}
                    </h2>
                    <p className="text-[14px] text-[#6E6E73] mt-1">
                      {foundClaim.location} · Declarado por {foundClaim.reporterName}
                    </p>
                  </div>
                  <span
                    className={`self-start rounded-full px-4 py-1.5 text-[13px] font-semibold ${
                      STATUS_BADGE[foundClaim.status]?.cls || "bg-[#F5F5F7] text-[#1D1D1F]"
                    }`}
                  >
                    {STATUS_BADGE[foundClaim.status]?.label || foundClaim.status}
                  </span>
                </div>

                <p className="text-[15px] text-[#1D1D1F]/85 bg-[#F5F5F7] rounded-2xl p-4">
                  {foundClaim.description}
                </p>

                <div>
                  <h3 className="text-[15px] font-semibold text-[#1D1D1F] mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#0071E3]" />
                    Línea de tiempo del expediente
                  </h3>
                  <div className="space-y-4">
                    {parseTimeline(foundClaim.timelineJson).map((ev, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-4 p-4 rounded-2xl border border-black/[0.06] bg-[#F5F5F7]/40"
                      >
                        <div className="w-3 h-3 rounded-full bg-[#0071E3] mt-1.5 shrink-0" />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[13px] font-semibold text-[#1D1D1F]">
                              {STATUS_BADGE[ev.status]?.label || ev.status}
                            </span>
                            <span className="text-[12px] text-[#6E6E73]">{ev.date}</span>
                          </div>
                          <p className="text-[14px] text-[#6E6E73] mt-1">{ev.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SiniestrosPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-[#6E6E73]">
          Cargando centro de siniestros...
        </div>
      }
    >
      <SiniestrosContent />
    </Suspense>
  );
}
