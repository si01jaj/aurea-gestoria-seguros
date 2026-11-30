"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StaggerGrid, StaggerItem, Reveal } from "@/components/AppleMotion";
import {
  CarFront,
  FileSearch,
  FileCheck2,
  FileX2,
  Briefcase,
  CheckCircle2,
  Loader2,
  ArrowRight,
} from "lucide-react";

const SERVICES = [
  {
    id: "TRANSFERENCIA_VEHICULO",
    title: "Transferencia DGT + Cambio de Póliza",
    desc: "Cambio de titularidad de coche o moto ante la DGT en 24h junto con la baja del seguro antiguo o nueva emisión.",
    time: "24h hábiles",
    icon: CarFront,
  },
  {
    id: "REVISION_POLIZAS",
    title: "Auditoría de Pólizas y Ahorro",
    desc: "Analizamos tus seguros de hogar, vida, coche o empresa (incluidos los del banco) para eliminar duplicidades.",
    time: "Gratis · 48h",
    icon: FileSearch,
  },
  {
    id: "CERTIFICADO_COBERTURA",
    title: "Certificados Oficiales de Cobertura",
    desc: "Certificados de RC, al corriente de pago o exigidos en licitaciones públicas, alquileres o comunidades.",
    time: "Inmediato",
    icon: FileCheck2,
  },
  {
    id: "BAJA_POLIZA",
    title: "Gestión Legal de Bajas (30 días)",
    desc: "Redactamos y presentamos formalmente tu carta de no renovación dentro del plazo legal para evitar prórrogas.",
    time: "En el día",
    icon: FileX2,
  },
  {
    id: "ASESORIA_PYME",
    title: "Convenios Colectivos y Flotas",
    desc: "Cumplimiento obligatorio de seguros de convenio laboral, accidentes colectivos y unificación de vencimientos.",
    time: "Estudio 48h",
    icon: Briefcase,
  },
];

export default function GestoriaPage() {
  const [serviceType, setServiceType] = useState("TRANSFERENCIA_VEHICULO");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/gestoria", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceType,
          clientName,
          clientEmail,
          clientPhone,
          details,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo registrar la solicitud.");
      } else {
        setReference(data.request.reference);
        setDetails("");
      }
    } catch {
      setError("Error de conexión al enviar tu trámite.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7]/60 py-14 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0071E3] mb-2">
              Gestoría Administrativa & Aseguradora · Nexo Seguros
            </p>
            <h1 className="apple-headline apple-titanium-text text-[36px] sm:text-[50px] font-semibold">
              Tus trámites resueltos sin desplazamientos.
            </h1>
            <p className="text-[17px] text-[#6E6E73] mt-3">
              Integramos la agilidad de una gestoría administrativa con la independencia técnica de
              una correduría regulada en España.
            </p>
          </div>
        </Reveal>

        {/* Bento de servicios */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((srv) => {
            const Icon = srv.icon;
            const active = serviceType === srv.id;
            return (
              <StaggerItem key={srv.id}>
                <button
                  type="button"
                  onClick={() => {
                    setServiceType(srv.id);
                    setReference(null);
                  }}
                  className={`w-full h-full text-left apple-card apple-card-hover p-7 transition-all ${
                    active
                      ? "bg-white ring-2 ring-[#0071E3] shadow-lg"
                      : "bg-white/85 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-11 h-11 rounded-2xl bg-[#F5F5F7] text-[#0071E3] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[11px] font-semibold text-[#1D1D1F]">
                      {srv.time}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#1D1D1F] mb-2">{srv.title}</h3>
                  <p className="text-[14px] text-[#6E6E73] leading-relaxed">{srv.desc}</p>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Formulario de solicitud */}
        {reference ? (
          <div className="apple-card bg-white p-9 text-center max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#34C759]/15 text-[#1F7A36] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
              Trámite registrado correctamente
            </p>
            <h2 className="text-[28px] font-semibold text-[#1D1D1F] mb-2">
              Referencia {reference}
            </h2>
            <p className="text-[15px] text-[#6E6E73] mb-6">
              Tu solicitud ya está asignada en nuestra base de datos. Un gestor revisará la
              documentación y se pondrá en contacto contigo.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setReference(null)}
                className="rounded-full bg-[#F5F5F7] px-5 py-2.5 text-[14px] font-medium text-[#1D1D1F]"
              >
                Solicitar otro trámite
              </button>
              <Link href="/panel-gestor" className="apple-btn-primary px-6 py-2.5 text-[14px]">
                Gestionar en Panel Gestor
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="apple-card bg-white p-7 sm:p-10">
            <h2 className="text-[22px] font-semibold text-[#1D1D1F] mb-1">
              Solicitar trámite online
            </h2>
            <p className="text-[14px] text-[#6E6E73] mb-6">
              Servicio seleccionado:{" "}
              <strong className="text-[#0071E3]">
                {SERVICES.find((s) => s.id === serviceType)?.title}
              </strong>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                  Nombre o Razón Social
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ej. Javier Torres"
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
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="javier@ejemplo.es"
                  className="apple-input"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                  Teléfono
                </label>
                <input
                  type="tel"
                  required
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="644 123 456"
                  className="apple-input"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
                Detalles del trámite (matrícula, número de póliza, NIF o consulta)
              </label>
              <textarea
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Ej. Transferencia vehículo matrícula 1234 ABC entre particulares en Madrid + presupuesto seguro todo riesgo..."
                className="apple-input resize-none"
              />
            </div>

            {error && (
              <p className="text-[13px] text-[#D70015] bg-[#FF3B30]/10 px-4 py-2.5 rounded-2xl mb-4">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="apple-btn-primary px-7 py-3 text-[15px]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Registrando trámite...
                </>
              ) : (
                <>
                  Enviar solicitud de gestoría
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
