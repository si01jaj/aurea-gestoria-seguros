"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, User, Briefcase, Loader2, ArrowRight, Sparkles } from "lucide-react";

export default function AccesoPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [dniNie, setDniNie] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function doLogin(targetEmail: string, targetPassword: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, password: targetPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo iniciar sesión.");
      } else {
        if (data.user.role === "BROKER") {
          router.push("/panel-gestor");
        } else {
          router.push("/area-cliente");
        }
        router.refresh();
      }
    } catch {
      setError("Error de conexión con el servidor.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "login") {
      await doLogin(email, password);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          name,
          dniNie,
          phone,
          companyName: companyName || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo crear la cuenta.");
      } else {
        router.push("/area-cliente");
        router.refresh();
      }
    } catch {
      setError("Error de conexión al registrar la cuenta.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7]/70 py-14 px-5 sm:px-8 flex items-center justify-center">
      <div className="max-w-lg w-full space-y-6">
        {/* Caja Demo 1-Clic */}
        <div className="apple-card bg-[#1D1D1F] text-white p-6 sm:p-7 shadow-xl">
          <div className="flex items-center gap-2 text-[#64D2FF] text-[12px] font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Acceso Rápido para Presentación a Clientes
          </div>
          <p className="text-[14px] text-white/80 mb-4">
            Explora el prototipo con datos reales precargados en SQLite con un solo clic:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={() => doLogin("carlos.mendoza@ejemplo.es", "Demo2026!")}
              className="flex items-center justify-center gap-2 rounded-2xl bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] py-3 px-4 text-[13px] font-semibold transition-colors"
            >
              <User className="w-4 h-4 text-[#0071E3]" />
              Entrar como Cliente Demo
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => doLogin("admin@aureaseguros.es", "Admin2026!")}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#0071E3] text-white hover:bg-[#0077ED] py-3 px-4 text-[13px] font-semibold transition-colors"
            >
              <Briefcase className="w-4 h-4" />
              Entrar como Gestor / CRM
            </button>
          </div>
        </div>

        {/* Tarjeta Apple ID Login / Registro */}
        <div className="apple-card bg-white p-7 sm:p-10">
          <div className="text-center mb-6">
            <span className="w-12 h-12 rounded-full bg-[#1D1D1F] text-white inline-flex items-center justify-center mb-3">
              <ShieldCheck className="w-6 h-6" />
            </span>
            <h1 className="text-[26px] font-semibold tracking-tight text-[#1D1D1F]">
              {mode === "login" ? "Inicia sesión en Áurea" : "Crea tu cuenta de cliente"}
            </h1>
            <p className="text-[14px] text-[#6E6E73] mt-1">
              Accede a tus pólizas, certificados y siniestros en tiempo real.
            </p>
          </div>

          <div className="grid grid-cols-2 p-1 rounded-full bg-[#F5F5F7] mb-6">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError(null);
              }}
              className={`py-2 rounded-full text-[13px] font-medium transition-all ${
                mode === "login" ? "bg-white text-[#1D1D1F] shadow-sm" : "text-[#6E6E73]"
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError(null);
              }}
              className={`py-2 rounded-full text-[13px] font-medium transition-all ${
                mode === "register" ? "bg-white text-[#1D1D1F] shadow-sm" : "text-[#6E6E73]"
              }`}
            >
              Crear cuenta
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <div>
                  <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Ana López García"
                    className="apple-input"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1">
                      DNI / NIE
                    </label>
                    <input
                      type="text"
                      value={dniNie}
                      onChange={(e) => setDniNie(e.target.value)}
                      placeholder="12345678Z"
                      className="apple-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="600 123 456"
                      className="apple-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1">
                    Empresa (opcional)
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Razón social si eres autónomo o pyme"
                    className="apple-input"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1">
                Correo electrónico
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@correo.es"
                className="apple-input"
              />
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="apple-input"
              />
            </div>

            {error && (
              <p className="text-[13px] text-[#D70015] bg-[#FF3B30]/10 px-4 py-2.5 rounded-2xl">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="apple-btn-primary w-full py-3.5 text-[15px] mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Procesando...
                </>
              ) : (
                <>
                  {mode === "login" ? "Acceder a mi espacio" : "Registrarme ahora"}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
