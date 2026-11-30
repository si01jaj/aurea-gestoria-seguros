"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Calendar,
  CreditCard,
  FileText,
  Printer,
  X,
  ArrowRight,
  AlertCircle,
  CarFront,
  Loader2,
} from "lucide-react";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  dniNie: string;
  phone: string;
  companyName: string | null;
  role: string;
}

interface PolicyItem {
  id: string;
  policyNumber: string;
  category: string;
  insurer: string;
  productName: string;
  status: string;
  annualPremium: number;
  paymentFrequency: string;
  startDate: string;
  renewalDate: string;
  coverageSummary: string;
  assetLabel: string;
}

interface ClaimItem {
  id: string;
  claimNumber: string;
  policyNumberRef: string;
  incidentType: string;
  status: string;
  assignedAgent: string;
  createdAt: string;
}

interface GestoriaItem {
  id: string;
  reference: string;
  serviceType: string;
  details: string;
  status: string;
  createdAt: string;
}

export default function AreaClientePage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [policies, setPolicies] = useState<PolicyItem[]>([]);
  const [claims, setClaims] = useState<ClaimItem[]>([]);
  const [requests, setRequests] = useState<GestoriaItem[]>([]);
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyItem | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const meRes = await fetch("/api/auth/me", { cache: "no-store" });
        const meData = await meRes.json();
        if (!meData?.user) {
          setUser(null);
          setLoading(false);
          return;
        }
        setUser(meData.user);

        const [polRes, clmRes, gesRes] = await Promise.all([
          fetch("/api/policies", { cache: "no-store" }),
          fetch("/api/claims", { cache: "no-store" }),
          fetch("/api/gestoria", { cache: "no-store" }),
        ]);

        const [polData, clmData, gesData] = await Promise.all([
          polRes.json(),
          clmRes.json(),
          gesRes.json(),
        ]);

        setPolicies(polData.policies || []);
        setClaims(clmData.claims || []);
        setRequests(gesData.requests || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F7]/60 text-[#6E6E73] gap-2">
        <Loader2 className="w-5 h-5 animate-spin" />
        Cargando tu Área Privada...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F5F5F7]/60 py-20 px-5 sm:px-8 flex items-center justify-center">
        <div className="apple-card bg-white p-9 max-w-md w-full text-center space-y-5">
          <span className="w-12 h-12 rounded-full bg-[#0071E3]/10 text-[#0071E3] inline-flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </span>
          <h1 className="text-[24px] font-semibold text-[#1D1D1F]">Área Privada de Clientes</h1>
          <p className="text-[15px] text-[#6E6E73]">
            Inicia sesión con tu cuenta o entra en 1 clic con el perfil de{" "}
            <strong className="text-[#1D1D1F]">Cliente Demo (Carlos Mendoza)</strong> para ver sus 4
            pólizas, certificados y siniestros.
          </p>
          <Link href="/acceso" className="apple-btn-primary w-full py-3 text-[14px]">
            Ir a Acceso / Demo 1-Clic
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const totalAnnual = policies.reduce((acc, p) => acc + p.annualPremium, 0);
  const nextRenewal = policies[0]?.renewalDate
    ? new Date(policies[0].renewalDate).toLocaleDateString("es-ES")
    : "—";

  return (
    <div className="min-h-screen bg-[#F5F5F7]/70 py-12 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Cabecera Usuario */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0071E3]">
              Área Privada · {user.companyName || "Cliente Particular"}
            </p>
            <h1 className="apple-headline text-[32px] sm:text-[40px] font-semibold text-[#1D1D1F]">
              Hola, {user.name}
            </h1>
            <p className="text-[14px] text-[#6E6E73]">
              {user.email} · DNI/NIE: {user.dniNie || "No indicado"} · Tel: {user.phone || "—"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 no-print">
            <Link
              href="/siniestros"
              className="rounded-full bg-white border border-black/[0.08] px-5 py-2.5 text-[13px] font-medium text-[#1D1D1F] hover:bg-[#E8E8ED]"
            >
              Declarar siniestro
            </Link>
            <Link href="/tarificador" className="apple-btn-primary px-5 py-2.5 text-[13px]">
              Añadir nueva póliza
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="apple-card bg-white p-6">
            <p className="text-[12px] font-semibold text-[#6E6E73] mb-1">Pólizas en cartera</p>
            <p className="text-[30px] font-semibold text-[#1D1D1F]">{policies.length}</p>
            <p className="text-[12px] text-[#34C759] font-medium mt-1">Centralizadas en Áurea</p>
          </div>
          <div className="apple-card bg-white p-6">
            <p className="text-[12px] font-semibold text-[#6E6E73] mb-1">Prima anual conjunta</p>
            <p className="text-[30px] font-semibold text-[#1D1D1F]">
              {totalAnnual.toFixed(2).replace(".", ",")} €
            </p>
            <p className="text-[12px] text-[#6E6E73] mt-1">Optimizada multicompañía</p>
          </div>
          <div className="apple-card bg-white p-6">
            <p className="text-[12px] font-semibold text-[#6E6E73] mb-1">Próximo vencimiento</p>
            <p className="text-[30px] font-semibold text-[#1D1D1F]">{nextRenewal}</p>
            <p className="text-[12px] text-[#0071E3] font-medium mt-1">Aviso automático 45 días</p>
          </div>
          <div className="apple-card bg-white p-6">
            <p className="text-[12px] font-semibold text-[#6E6E73] mb-1">Siniestros / Trámites</p>
            <p className="text-[30px] font-semibold text-[#1D1D1F]">
              {claims.length} / {requests.length}
            </p>
            <p className="text-[12px] text-[#6E6E73] mt-1">Expedientes registrados</p>
          </div>
        </div>

        {/* Cartera de Pólizas */}
        <section className="space-y-4">
          <h2 className="text-[22px] font-semibold text-[#1D1D1F]">Mis pólizas vigentes</h2>
          {policies.length === 0 ? (
            <div className="apple-card bg-white p-8 text-center text-[#6E6E73]">
              Aún no tienes pólizas emitidas en esta cuenta. Calcula un presupuesto en el
              tarificador o accede como Cliente Demo.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {policies.map((pol) => (
                <div key={pol.id} className="apple-card bg-white p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <span className="text-[12px] font-bold uppercase tracking-wider text-[#0071E3]">
                          {pol.insurer} · {pol.category}
                        </span>
                        <h3 className="text-[19px] font-semibold text-[#1D1D1F]">
                          {pol.productName}
                        </h3>
                        <p className="text-[13px] text-[#6E6E73]">{pol.assetLabel}</p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold shrink-0 ${
                          pol.status === "ACTIVA"
                            ? "bg-[#34C759]/15 text-[#1F7A36]"
                            : "bg-[#FF9500]/15 text-[#A85600]"
                        }`}
                      >
                        {pol.status === "ACTIVA" ? "Activa" : "Renovación próxima"}
                      </span>
                    </div>

                    <p className="text-[14px] text-[#1D1D1F]/80 bg-[#F5F5F7] rounded-2xl p-3.5 mb-4">
                      {pol.coverageSummary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4 text-[13px] text-[#6E6E73]">
                      <span className="inline-flex items-center gap-1.5 text-[#1D1D1F] font-semibold">
                        <CreditCard className="w-4 h-4 text-[#0071E3]" />
                        {pol.annualPremium.toFixed(2).replace(".", ",")} €/año ({pol.paymentFrequency})
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        Renueva {new Date(pol.renewalDate).toLocaleDateString("es-ES")}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedPolicy(pol)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] px-4 py-1.5 text-[12px] font-semibold text-[#1D1D1F]"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#0071E3]" />
                      Certificado / Detalle
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Siniestros y Gestoría */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="apple-card bg-white p-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[19px] font-semibold text-[#1D1D1F] flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#0071E3]" />
                Mis Siniestros
              </h3>
              <Link href="/siniestros" className="text-[13px] font-medium text-[#0071E3] hover:underline">
                Nuevo parte →
              </Link>
            </div>
            {claims.length === 0 ? (
              <p className="text-[14px] text-[#6E6E73]">No tienes siniestros declarados.</p>
            ) : (
              <div className="space-y-3">
                {claims.map((c) => (
                  <Link
                    key={c.id}
                    href={`/siniestros?codigo=${c.claimNumber}`}
                    className="block p-4 rounded-2xl bg-[#F5F5F7]/70 hover:bg-[#F5F5F7] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[14px] font-semibold text-[#1D1D1F]">
                        {c.claimNumber} · {c.incidentType}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0071E3] border border-black/[0.06]">
                        {c.status}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#6E6E73]">
                      Póliza {c.policyNumberRef} · Tramitadora: {c.assignedAgent}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="apple-card bg-white p-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[19px] font-semibold text-[#1D1D1F] flex items-center gap-2">
                <CarFront className="w-5 h-5 text-[#0071E3]" />
                Mis Trámites de Gestoría
              </h3>
              <Link href="/gestoria" className="text-[13px] font-medium text-[#0071E3] hover:underline">
                Solicitar trámite →
              </Link>
            </div>
            {requests.length === 0 ? (
              <p className="text-[14px] text-[#6E6E73]">No tienes trámites de gestoría abiertos.</p>
            ) : (
              <div className="space-y-3">
                {requests.map((r) => (
                  <div key={r.id} className="p-4 rounded-2xl bg-[#F5F5F7]/70">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[14px] font-semibold text-[#1D1D1F]">
                        {r.reference} · {r.serviceType.replace(/_/g, " ")}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1F7A36] border border-black/[0.06]">
                        {r.status}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#6E6E73]">{r.details}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal Certificado de Cobertura */}
      {selectedPolicy && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPolicy(null)}
        >
          <div
            className="bg-white rounded-[28px] max-w-xl w-full p-8 shadow-2xl border border-black/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/[0.08]">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0071E3]">
                  Certificado de Cobertura · Áurea Seguros
                </p>
                <h3 className="text-[22px] font-semibold text-[#1D1D1F]">
                  Póliza {selectedPolicy.policyNumber}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPolicy(null)}
                className="p-2 rounded-full hover:bg-[#F5F5F7] text-[#6E6E73] no-print"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-3 text-[14px]">
              <div className="grid grid-cols-2 gap-3 bg-[#F5F5F7] p-4 rounded-2xl">
                <div>
                  <p className="text-[11px] text-[#6E6E73]">Tomador</p>
                  <p className="font-semibold text-[#1D1D1F]">{user.name}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6E6E73]">DNI / NIF</p>
                  <p className="font-semibold text-[#1D1D1F]">{user.dniNie || "—"}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6E6E73]">Aseguradora</p>
                  <p className="font-semibold text-[#1D1D1F]">{selectedPolicy.insurer}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6E6E73]">Vigencia hasta</p>
                  <p className="font-semibold text-[#1D1D1F]">
                    {new Date(selectedPolicy.renewalDate).toLocaleDateString("es-ES")}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[12px] font-semibold text-[#6E6E73] mb-1">Riesgo asegurado</p>
                <p className="text-[#1D1D1F] font-medium">{selectedPolicy.assetLabel}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-[#6E6E73] mb-1">Garantías incluidas</p>
                <p className="text-[#1D1D1F]/85 leading-relaxed">
                  {selectedPolicy.coverageSummary}
                </p>
              </div>
              <p className="text-[11px] text-[#6E6E73] pt-2">
                Certificado emitido por Áurea Correduría y Gestoría de Seguros, S.L. (Clave DGSFP
                demo J-4829) acreditando vigencia y situación al corriente de pago.
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-black/[0.06] no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="apple-btn-primary px-5 py-2.5 text-[13px]"
              >
                <Printer className="w-4 h-4" />
                Imprimir / Guardar PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
