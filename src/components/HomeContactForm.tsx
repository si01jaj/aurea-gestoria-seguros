"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

export function HomeContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Estudio gratuito de mis seguros actuales");
  const [preferredContact, setPreferredContact] = useState<"TELEFONO" | "WHATSAPP" | "EMAIL">(
    "TELEFONO"
  );
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          topic,
          preferredContact,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo enviar la solicitud.");
      } else {
        setSubmitted(true);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError("Error de conexión al enviar tu solicitud.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="apple-card bg-[#F5F5F7] p-8 sm:p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-[#34C759]/15 text-[#1F7A36] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-[24px] font-semibold text-[#1D1D1F] mb-2">
          Solicitud guardada en nuestra base de datos
        </h3>
        <p className="text-[15px] text-[#6E6E73] max-w-md mx-auto mb-6">
          Un corredor especialista de Nexo Seguros revisará tu caso y te responderá por{" "}
          <span className="font-medium text-[#1D1D1F]">{preferredContact.toLowerCase()}</span> en
          menos de 2 horas laborables. También puedes ver esta consulta en el Panel Gestor.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="apple-btn-primary px-6 py-2.5 text-[14px]"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="apple-card bg-white p-7 sm:p-10 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
            Nombre completo
          </label>
          <input
            type="text"
            required
            placeholder="Ej. Laura Martínez"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="apple-input"
          />
        </div>
        <div>
          <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
            Teléfono móvil
          </label>
          <input
            type="tel"
            required
            placeholder="612 345 678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="apple-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
            Correo electrónico
          </label>
          <input
            type="email"
            required
            placeholder="laura@empresa.es"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="apple-input"
          />
        </div>
        <div>
          <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
            ¿Qué necesitas revisar?
          </label>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="apple-input"
          >
            <option>Estudio gratuito de mis seguros actuales</option>
            <option>Mejorar seguro de vida vinculado a hipoteca</option>
            <option>Seguros y RC para Pyme o Autónomo</option>
            <option>Transferencia de vehículo + seguro DGT</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
          ¿Cómo prefieres que te contactemos?
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(["TELEFONO", "WHATSAPP", "EMAIL"] as const).map((channel) => (
            <button
              key={channel}
              type="button"
              onClick={() => setPreferredContact(channel)}
              className={`py-2.5 rounded-2xl text-[13px] font-medium border transition-all ${
                preferredContact === channel
                  ? "bg-[#1D1D1F] text-white border-[#1D1D1F]"
                  : "bg-[#F5F5F7] text-[#1D1D1F] border-transparent hover:bg-[#E8E8ED]"
              }`}
            >
              {channel === "TELEFONO"
                ? "Teléfono"
                : channel === "WHATSAPP"
                  ? "WhatsApp"
                  : "Email"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-[12px] font-semibold text-[#6E6E73] mb-1.5">
          Cuéntanos brevemente tu situación
        </label>
        <textarea
          rows={3}
          required
          placeholder="Ej. Quiero comparar mis pólizas de coche y hogar antes de la renovación de enero..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="apple-input resize-none"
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
        className="apple-btn-primary w-full py-3.5 text-[15px]"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Guardando solicitud...
          </>
        ) : (
          <>
            Solicitar estudio independiente gratuito
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
      <p className="text-[11px] text-[#6E6E73] text-center">
        Cumplimos con el RGPD y LOPDGDD. Sin spam ni cesión comercial a terceros.
      </p>
    </form>
  );
}
