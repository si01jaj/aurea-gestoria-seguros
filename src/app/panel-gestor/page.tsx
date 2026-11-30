"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  FileSpreadsheet,
  ShieldAlert,
  CarFront,
  MessageSquare,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Layers,
} from "lucide-react";

interface QuoteRow {
  id: string;
  reference: string;
  category: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  postalCode: string;
  selectedInsurer: string;
  selectedPlan: string;
  annualPrice: number;
  monthlyPrice: number;
  status: string;
  notes: string | null;
  createdAt: string;
}

interface ClaimRow {
  id: string;
  claimNumber: string;
  policyNumberRef: string;
  reporterName: string;
  incidentType: string;
  location: string;
  status: string;
  assignedAgent: string;
}

interface GestoriaRow {
  id: string;
  reference: string;
  clientName: string;
  clientPhone: string;
  serviceType: string;
  details: string;
  status: string;
}

interface LeadRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  preferredContact: string;
  status: string;
}

interface PolicyRow {
  id: string;
  policyNumber: string;
  category: string;
  insurer: string;
  productName: string;
  annualPremium: number;
  status: string;
  assetLabel: string;
  user?: { name: string; email: string };
}

export default function PanelGestorPage() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "quotes" | "claims" | "gestoria" | "policies" | "leads"
  >("quotes");

  const [quotes, setQuotes] = useState<QuoteRow[]>([]);
  const [claims, setClaims] = useState<ClaimRow[]>([]);
  const [requests, setRequests] = useState<GestoriaRow[]>([]);
  const [policies, setPolicies] = useState<PolicyRow[]>([]);
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [claimNote, setClaimNote] = useState<Record<string, string>>({});

  const loadAll = useCallback(async () => {
    try {
      const meRes = await fetch("/api/auth/me", { cache: "no-store" });
      const meData = await meRes.json();
      if (!meData?.user || meData.user.role !== "BROKER") {
        setAuthorized(false);
        setLoading(false);
        return;
      }
      setAuthorized(true);

      const [qRes, cRes, gRes, pRes, lRes] = await Promise.all([
        fetch("/api/quotes", { cache: "no-store" }),
        fetch("/api/claims", { cache: "no-store" }),
        fetch("/api/gestoria", { cache: "no-store" }),
        fetch("/api/policies", { cache: "no-store" }),
        fetch("/api/leads", { cache: "no-store" }),
      ]);

      const [qData, cData, gData, pData, lData] = await Promise.all([
        qRes.json(),
        cRes.json(),
        gRes.json(),
        pRes.json(),
        lRes.json(),
      ]);

      setQuotes(qData.quotes || []);
      setClaims(cData.claims || []);
      setRequests(gData.requests || []);
      setPolicies(pData.policies || []);
      setLeads(lData.leads || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  function notify(msg: string) {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 4000);
  }

  async function updateQuoteStatus(id: string, status: string, emitPolicy = false) {
    const res = await fetch(`/api/quotes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, emitPolicy }),
    });
    const data = await res.json();
    if (res.ok) {
      await loadAll();
      notify(
        data.emittedPolicy
          ? `Presupuesto emitido y nueva póliza ${data.emittedPolicy.policyNumber} creada en cartera.`
          : `Estado del presupuesto actualizado a ${status}.`
      );
    }
  }

  async function updateClaimStatus(id: string, status: string) {
    const res = await fetch(`/api/claims/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status,
        note: claimNote[id] || `Actualización desde CRM Áurea a ${status}.`,
      }),
    });
    if (res.ok) {
      setClaimNote((prev) => ({ ...prev, [id]: "" }));
      await loadAll();
      notify(`Siniestro actualizado a ${status} con evento en línea de tiempo.`);
    }
  }

  async function updateGestoriaStatus(id: string, status: string) {
    const res = await fetch(`/api/gestoria/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await loadAll();
      notify(`Trámite de gestoría marcado como ${status}.`);
    }
  }

  async function updateLeadStatus(id: string, status: string) {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await loadAll();
      notify(`Consulta marcada como ${status}.`);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F7]/60 text-[#6E6E73] gap-2">
        <Loader2 className="w-5 h-5 animate-spin" />
        Cargando CRM de Correduría...
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#F5F5F7]/60 py-20 px-5 sm:px-8 flex items-center justify-center">
        <div className="apple-card bg-white p-9 max-w-md w-full text-center space-y-5">
          <span className="w-12 h-12 rounded-full bg-[#1D1D1F] text-white inline-flex items-center justify-center">
            <Briefcase className="w-6 h-6" />
          </span>
          <h1 className="text-[24px] font-semibold text-[#1D1D1F]">
            Panel Privado del Gestor (CRM)
          </h1>
          <p className="text-[15px] text-[#6E6E73]">
            Esta consola es exclusiva del corredor. Inicia sesión como{" "}
            <strong className="text-[#1D1D1F]">Gestor Demo (Elena Navarro)</strong> para gestionar
            presupuestos, emitir pólizas y actualizar siniestros en la base de datos.
          </p>
          <Link href="/acceso" className="apple-btn-primary w-full py-3 text-[14px]">
            Acceder como Gestor Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const totalVolume = policies.reduce((acc, p) => acc + p.annualPremium, 0);

  return (
    <div className="min-h-screen bg-[#F5F5F7]/70 py-12 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0071E3]">
              Backoffice CRM · SQLite + Prisma ORM
            </p>
            <h1 className="apple-headline text-[32px] sm:text-[40px] font-semibold text-[#1D1D1F]">
              Panel de Gestión de Correduría
            </h1>
            <p className="text-[14px] text-[#6E6E73]">
              Todos los presupuestos, siniestros, trámites DGT y consultas captadas desde la web.
            </p>
          </div>
          {feedback && (
            <div className="inline-flex items-center gap-2 rounded-full bg-[#34C759]/15 text-[#1F7A36] px-4 py-2 text-[13px] font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              {feedback}
            </div>
          )}
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="apple-card bg-white p-5">
            <p className="text-[12px] text-[#6E6E73]">Presupuestos</p>
            <p className="text-[28px] font-semibold text-[#1D1D1F]">{quotes.length}</p>
          </div>
          <div className="apple-card bg-white p-5">
            <p className="text-[12px] text-[#6E6E73]">Siniestros</p>
            <p className="text-[28px] font-semibold text-[#1D1D1F]">{claims.length}</p>
          </div>
          <div className="apple-card bg-white p-5">
            <p className="text-[12px] text-[#6E6E73]">Trámites Gestoría</p>
            <p className="text-[28px] font-semibold text-[#1D1D1F]">{requests.length}</p>
          </div>
          <div className="apple-card bg-white p-5">
            <p className="text-[12px] text-[#6E6E73]">Consultas / Leads</p>
            <p className="text-[28px] font-semibold text-[#1D1D1F]">{leads.length}</p>
          </div>
          <div className="apple-card bg-[#1D1D1F] text-white p-5 col-span-2 lg:col-span-1">
            <p className="text-[12px] text-white/70">Primas en cartera</p>
            <p className="text-[24px] font-semibold">
              {totalVolume.toFixed(0)} €
            </p>
          </div>
        </div>

        {/* Pestañas */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "quotes", label: `Presupuestos (${quotes.length})`, icon: FileSpreadsheet },
            { id: "claims", label: `Siniestros (${claims.length})`, icon: ShieldAlert },
            { id: "gestoria", label: `Gestoría (${requests.length})`, icon: CarFront },
            { id: "policies", label: `Cartera Pólizas (${policies.length})`, icon: Layers },
            { id: "leads", label: `Consultas (${leads.length})`, icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium transition-all ${
                  active
                    ? "bg-[#1D1D1F] text-white shadow-sm"
                    : "bg-white text-[#6E6E73] hover:text-[#1D1D1F] border border-black/[0.06]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Contenido Pestañas */}
        <div className="space-y-4">
          {activeTab === "quotes" &&
            quotes.map((q) => (
              <div
                key={q.id}
                className="apple-card bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12px] font-bold text-[#0071E3]">{q.reference}</span>
                    <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D1D1F]">
                      {q.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        q.status === "EMITIDA"
                          ? "bg-[#34C759]/15 text-[#1F7A36]"
                          : q.status === "NUEVA"
                            ? "bg-[#0071E3]/15 text-[#0071E3]"
                            : "bg-[#FF9500]/15 text-[#A85600]"
                      }`}
                    >
                      {q.status}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#1D1D1F]">
                    {q.clientName} · {q.selectedInsurer} ({q.selectedPlan})
                  </h3>
                  <p className="text-[13px] text-[#6E6E73]">
                    {q.clientEmail} · {q.clientPhone} · CP {q.postalCode} ·{" "}
                    <strong className="text-[#1D1D1F]">
                      {q.annualPrice.toFixed(2).replace(".", ",")} €/año
                    </strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={q.status}
                    onChange={(e) => updateQuoteStatus(q.id, e.target.value, false)}
                    className="rounded-full border border-black/15 bg-[#F5F5F7] px-3.5 py-2 text-[12px] font-medium"
                  >
                    <option value="NUEVA">NUEVA</option>
                    <option value="CONTACTADA">CONTACTADA</option>
                    <option value="EMITIDA">EMITIDA</option>
                    <option value="DESCARTADA">DESCARTADA</option>
                  </select>
                  {q.status !== "EMITIDA" && (
                    <button
                      type="button"
                      onClick={() => updateQuoteStatus(q.id, "EMITIDA", true)}
                      className="apple-btn-primary px-4 py-2 text-[12px]"
                    >
                      Emitir póliza en cartera
                    </button>
                  )}
                </div>
              </div>
            ))}

          {activeTab === "claims" &&
            claims.map((c) => (
              <div
                key={c.id}
                className="apple-card bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold text-[#0071E3]">{c.claimNumber}</span>
                    <span className="text-[12px] text-[#6E6E73]">Póliza {c.policyNumberRef}</span>
                    <span className="rounded-full bg-[#FF9500]/15 text-[#A85600] px-2.5 py-0.5 text-[11px] font-semibold">
                      {c.status}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#1D1D1F]">
                    {c.reporterName} — {c.incidentType}
                  </h3>
                  <p className="text-[13px] text-[#6E6E73]">
                    {c.location} · Tramitadora: {c.assignedAgent}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    placeholder="Nota para el timeline..."
                    value={claimNote[c.id] || ""}
                    onChange={(e) =>
                      setClaimNote((prev) => ({ ...prev, [c.id]: e.target.value }))
                    }
                    className="rounded-full border border-black/15 px-3.5 py-2 text-[12px] w-52"
                  />
                  <select
                    value={c.status}
                    onChange={(e) => updateClaimStatus(c.id, e.target.value)}
                    className="rounded-full border border-black/15 bg-[#F5F5F7] px-3.5 py-2 text-[12px] font-medium"
                  >
                    <option value="RECIBIDO">RECIBIDO</option>
                    <option value="EN_TRAMITACION">EN_TRAMITACION</option>
                    <option value="PERITAJE">PERITAJE</option>
                    <option value="RESUELTO">RESUELTO</option>
                  </select>
                </div>
              </div>
            ))}

          {activeTab === "gestoria" &&
            requests.map((r) => (
              <div
                key={r.id}
                className="apple-card bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold text-[#0071E3]">{r.reference}</span>
                    <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-semibold">
                      {r.serviceType.replace(/_/g, " ")}
                    </span>
                    <span className="rounded-full bg-[#34C759]/15 text-[#1F7A36] px-2.5 py-0.5 text-[11px] font-semibold">
                      {r.status}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#1D1D1F]">
                    {r.clientName} · {r.clientPhone}
                  </h3>
                  <p className="text-[13px] text-[#6E6E73]">{r.details}</p>
                </div>

                <select
                  value={r.status}
                  onChange={(e) => updateGestoriaStatus(r.id, e.target.value)}
                  className="rounded-full border border-black/15 bg-[#F5F5F7] px-4 py-2 text-[12px] font-medium self-start lg:self-center"
                >
                  <option value="PENDIENTE">PENDIENTE</option>
                  <option value="EN_PROCESO">EN_PROCESO</option>
                  <option value="COMPLETADA">COMPLETADA</option>
                </select>
              </div>
            ))}

          {activeTab === "policies" &&
            policies.map((p) => (
              <div
                key={p.id}
                className="apple-card bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold text-[#0071E3]">{p.policyNumber}</span>
                    <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-semibold">
                      {p.insurer} · {p.category}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#1D1D1F] mt-1">
                    {p.productName}
                  </h3>
                  <p className="text-[13px] text-[#6E6E73]">
                    Tomador: {p.user?.name || "—"} · {p.assetLabel}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[18px] font-semibold text-[#1D1D1F]">
                    {p.annualPremium.toFixed(2).replace(".", ",")} €/año
                  </p>
                  <span className="text-[12px] font-semibold text-[#1F7A36]">{p.status}</span>
                </div>
              </div>
            ))}

          {activeTab === "leads" &&
            leads.map((l) => (
              <div
                key={l.id}
                className="apple-card bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#0071E3]">
                      {l.preferredContact}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        l.status === "ATENDIDO"
                          ? "bg-[#34C759]/15 text-[#1F7A36]"
                          : "bg-[#FF9500]/15 text-[#A85600]"
                      }`}
                    >
                      {l.status}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#1D1D1F]">
                    {l.name} — {l.topic}
                  </h3>
                  <p className="text-[13px] text-[#6E6E73]">
                    {l.email} · {l.phone}
                  </p>
                  <p className="text-[14px] text-[#1D1D1F]/85 pt-1">{l.message}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    updateLeadStatus(l.id, l.status === "NUEVO" ? "ATENDIDO" : "NUEVO")
                  }
                  className={`px-4 py-2 rounded-full text-[12px] font-semibold self-start lg:self-center ${
                    l.status === "NUEVO"
                      ? "apple-btn-primary"
                      : "bg-[#F5F5F7] text-[#1D1D1F]"
                  }`}
                >
                  {l.status === "NUEVO" ? "Marcar como atendido" : "Reabrir consulta"}
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
