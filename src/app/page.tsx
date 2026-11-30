import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Scale,
  Clock,
  CheckCircle2,
  CarFront,
  Sparkles,
  FileSearch,
  BadgeCheck,
} from "lucide-react";
import { WalletPolicyShowcase } from "@/components/WalletPolicyShowcase";
import { HomeCatalogSection } from "@/components/HomeCatalogSection";
import { HomeContactForm } from "@/components/HomeContactForm";

const INSURERS = [
  "Allianz",
  "AXA",
  "Mapfre",
  "Zurich",
  "Generali",
  "Sanitas",
  "Adeslas",
  "Hiscox",
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] border border-black/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F]">
              <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
              Correduría Independiente & Gestoría Integral en España
            </div>

            <h1 className="apple-display text-[42px] sm:text-[60px] lg:text-[66px] font-semibold text-[#1D1D1F]">
              Tus seguros y gestiones, con la claridad que mereces.
            </h1>

            <p className="text-[18px] sm:text-[21px] leading-relaxed text-[#6E6E73] max-w-2xl font-normal">
              Comparamos de forma objetiva entre más de 25 aseguradoras líderes, defendemos tus
              siniestros ante la compañía y resolvemos tus trámites DGT en un único espacio
              digital.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href="/tarificador" className="apple-btn-primary px-7 py-3.5 text-[15px]">
                Calcular mi seguro ahora
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/acceso"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] px-6 py-3.5 text-[15px] font-medium transition-colors"
              >
                Probar Área Cliente y Panel Gestor
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/[0.06] max-w-xl">
              <div>
                <p className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F]">
                  +25
                </p>
                <p className="text-[12px] text-[#6E6E73]">Aseguradoras analizadas</p>
              </div>
              <div>
                <p className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F]">
                  4,9 / 5
                </p>
                <p className="text-[12px] text-[#6E6E73]">Valoración en siniestros</p>
              </div>
              <div>
                <p className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F]">
                  0 €
                </p>
                <p className="text-[12px] text-[#6E6E73]">Coste de asesoramiento</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <WalletPolicyShowcase />
          </div>
        </div>
      </section>

      {/* FRANJA DE ASEGURADORAS */}
      <section className="bg-[#F5F5F7] border-y border-black/[0.05] py-8 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#6E6E73] shrink-0">
            Análisis objetivo RDL 3/2020 con
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {INSURERS.map((brand) => (
              <span
                key={brand}
                className="text-[16px] sm:text-[18px] font-semibold tracking-tight text-[#1D1D1F]/55 hover:text-[#1D1D1F] transition-colors"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CATÁLOGO BENTO INTERACTIVO */}
      <HomeCatalogSection />

      {/* SECCIÓN OSCURA APPLE PRO: ÁREA CLIENTE & SINIESTROS */}
      <section className="bg-black text-white py-24 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[12px] font-medium text-[#64D2FF]">
              <Sparkles className="w-3.5 h-3.5" />
              Área Cliente & Centro de Siniestros
            </span>
            <h2 className="apple-headline text-[36px] sm:text-[50px] font-semibold">
              Cuando ocurre un imprevisto, estamos de tu lado.
            </h2>
            <p className="text-[17px] leading-relaxed text-[#A1A1A6]">
              A diferencia de un comparador anónimo o un banco, en Áurea defendemos tus intereses
              frente a la aseguradora. Declara tu parte en 2 minutos y sigue cada paso del peritaje
              en tiempo real.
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
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white px-6 py-3 text-[14px] font-medium transition-colors"
              >
                Probar seguimiento de siniestros
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/area-cliente"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 text-white px-6 py-3 text-[14px] font-medium transition-colors"
              >
                Abrir Área Cliente
              </Link>
            </div>
          </div>

          {/* Tarjeta UI Demostrativa Estilo Dark Pro */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] bg-[#161617] border border-white/10 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div>
                  <p className="text-[12px] text-[#A1A1A6]">Expediente activo</p>
                  <p className="text-[18px] font-semibold text-white">SIN-2026-104 · Allianz Auto</p>
                </div>
                <span className="rounded-full bg-[#FF9F0A]/20 text-[#FFD60A] px-3 py-1 text-[12px] font-semibold">
                  En Peritaje
                </span>
              </div>

              <div className="py-6 space-y-5">
                {[
                  {
                    step: "Parte recibido online",
                    time: "18 nov · 11:15",
                    detail: "Fotografías verificadas y parte registrado por Áurea.",
                    done: true,
                  },
                  {
                    step: "Tramitación con compañía",
                    time: "18 nov · 16:40",
                    detail: "Cita preferente en taller concertado sin cargo al asegurado.",
                    done: true,
                  },
                  {
                    step: "Peritación autorizada",
                    time: "20 nov · 09:20",
                    detail: "Sustitución de luna aprobada sin pérdida de bonificación.",
                    done: true,
                  },
                  {
                    step: "Cierre e indemnización",
                    time: "En curso",
                    detail: "Confirmación final de entrega del vehículo.",
                    done: false,
                  },
                ].map((ev) => (
                  <div key={ev.step} className="flex items-start gap-4">
                    <div
                      className={`w-3 h-3 rounded-full mt-1.5 shrink-0 ${
                        ev.done ? "bg-[#30D158] ring-4 ring-[#30D158]/20" : "bg-white/25"
                      }`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[14px] font-semibold text-white">{ev.step}</p>
                        <span className="text-[12px] text-[#A1A1A6]">{ev.time}</span>
                      </div>
                      <p className="text-[13px] text-[#A1A1A6] mt-0.5">{ev.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[13px]">
                <span className="text-[#A1A1A6]">Tramitadora asignada: Elena Navarro</span>
                <Link href="/siniestros?codigo=SIN-2026-104" className="text-[#64D2FF] font-medium hover:underline">
                  Ver en vivo →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GESTORÍA INTEGRAL */}
      <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0071E3] mb-2">
            Ventaja Gestoría + Correduría
          </p>
          <h2 className="apple-headline text-[34px] sm:text-[46px] font-semibold text-[#1D1D1F] mb-4">
            Mucho más que vender una póliza.
          </h2>
          <p className="text-[17px] text-[#6E6E73]">
            Resolvemos la burocracia por ti: cambios de titularidad ante la DGT, bajas legales sin
            penalizaciones y auditoría de contratos bancarios.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: CarFront,
              title: "Transferencias DGT + Seguro",
              desc: "Compraste o vendiste coche: tramitamos el cambio de nombre en Tráfico y ajustamos tu póliza el mismo día.",
            },
            {
              icon: FileSearch,
              title: "Auditoría gratuita de pólizas",
              desc: "Revisamos tus seguros de banco o empresa para detectar coberturas duplicadas y reducir tu prima anual.",
            },
            {
              icon: FileCheck2,
              title: "Bajas y certificados oficiales",
              desc: "Redactamos cartas de no renovación (plazo legal 30 días) y emitimos certificados de RC al momento.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="apple-card bg-[#F5F5F7]/75 p-8">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-black/[0.06] flex items-center justify-center text-[#0071E3] mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-[20px] font-semibold text-[#1D1D1F] mb-2">{card.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#6E6E73] mb-5">{card.desc}</p>
                <Link
                  href="/gestoria"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0071E3] hover:underline"
                >
                  Solicitar trámite
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* POR QUÉ CORREDURÍA INDEPENDIENTE + CONTACTO */}
      <section id="contacto" className="bg-[#F5F5F7] py-24 px-5 sm:px-8 border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0071E3]">
              Asesoramiento Personalizado
            </p>
            <h2 className="apple-headline text-[34px] sm:text-[42px] font-semibold text-[#1D1D1F]">
              ¿Quieres que revisemos tus seguros sin compromiso?
            </h2>
            <p className="text-[16px] leading-relaxed text-[#6E6E73]">
              Déjanos tus datos y un mediador titulado analizará tus coberturas actuales frente a
              más de 25 compañías. Todas las solicitudes quedan registradas en nuestra base de
              datos para seguimiento inmediato.
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  icon: Scale,
                  title: "Independencia legal (DGSFP)",
                  desc: "Sin obligación de colocación con ningún banco o grupo concreto.",
                },
                {
                  icon: BadgeCheck,
                  title: "Misma prima, mejor defensa",
                  desc: "Nuestros precios son idénticos o inferiores a contratación directa, pero con gestor propio.",
                },
                {
                  icon: Clock,
                  title: "Respuesta en menos de 2 horas",
                  desc: "Atención directa por teléfono, WhatsApp o correo electrónico.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-white border border-black/[0.06] flex items-center justify-center text-[#0071E3] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[15px] font-semibold text-[#1D1D1F]">{item.title}</h4>
                      <p className="text-[14px] text-[#6E6E73]">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <HomeContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
