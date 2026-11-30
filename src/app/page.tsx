import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileCheck2,
  Scale,
  Clock,
  CarFront,
  FileSearch,
  BadgeCheck,
} from "lucide-react";
import { WalletPolicyShowcase } from "@/components/WalletPolicyShowcase";
import { HomeCatalogSection } from "@/components/HomeCatalogSection";
import { ProClaimsShowcase } from "@/components/ProClaimsShowcase";
import { SavingsEstimator } from "@/components/SavingsEstimator";
import { HomeContactForm } from "@/components/HomeContactForm";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
} from "@/components/AppleMotion";

const INSURERS = [
  "Allianz",
  "AXA",
  "Mapfre",
  "Zurich",
  "Generali",
  "Sanitas",
  "Adeslas",
  "Hiscox",
  "Reale",
  "Caser",
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* HERO SECTION APPLE PRO TITANIUM */}
      <section className="relative overflow-hidden apple-hero-glow pt-14 pb-20 sm:pt-20 sm:pb-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Reveal delay={0.02} y={14}>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] border border-black/[0.07] px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#0071E3] animate-pulse" />
                Nexo Seguros · Correduría Independiente & Gestoría Digital en España
              </div>
            </Reveal>

            <Reveal delay={0.08} y={20}>
              <h1 className="apple-display apple-titanium-text text-[42px] sm:text-[60px] lg:text-[66px] font-semibold">
                Tus seguros y gestiones, con la claridad que mereces.
              </h1>
            </Reveal>

            <Reveal delay={0.14} y={20}>
              <p className="text-[18px] sm:text-[21px] leading-relaxed text-[#6E6E73] max-w-2xl font-normal">
                Comparamos de forma objetiva entre más de 25 aseguradoras líderes, defendemos tus
                siniestros ante la compañía y resolvemos tus trámites DGT en un único espacio
                digital.
              </p>
            </Reveal>

            <Reveal delay={0.2} y={16}>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/tarificador" className="apple-btn-primary px-7 py-3.5 text-[15px]">
                  Calcular mi seguro ahora
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/acceso"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] border border-black/[0.06] text-[#1D1D1F] px-6 py-3.5 text-[15px] font-medium transition-colors"
                >
                  Probar Área Cliente y Panel Gestor
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.26} y={14}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/[0.06] max-w-xl">
                <div>
                  <p className="text-[24px] sm:text-[30px] font-semibold tracking-tight text-[#1D1D1F]">
                    <AnimatedCounter target={25} prefix="+" />
                  </p>
                  <p className="text-[12px] text-[#6E6E73]">Aseguradoras analizadas</p>
                </div>
                <div>
                  <p className="text-[24px] sm:text-[30px] font-semibold tracking-tight text-[#1D1D1F]">
                    <AnimatedCounter target={4.9} decimals={1} suffix=" / 5" />
                  </p>
                  <p className="text-[12px] text-[#6E6E73]">Valoración en siniestros</p>
                </div>
                <div>
                  <p className="text-[24px] sm:text-[30px] font-semibold tracking-tight text-[#1D1D1F]">
                    <AnimatedCounter target={98.4} decimals={1} suffix="%" />
                  </p>
                  <p className="text-[12px] text-[#6E6E73]">Siniestros resueltos</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14} y={26} className="lg:col-span-5">
            <WalletPolicyShowcase />
          </Reveal>
        </div>
      </section>

      {/* MARQUESINA CONTINUA DE ASEGURADORAS */}
      <section className="bg-[#F5F5F7] border-y border-black/[0.05] py-7 px-5 sm:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73] shrink-0">
            Análisis objetivo RDL 3/2020 con
          </p>
          <div className="w-full overflow-hidden marquee-container marquee-mask">
            <div className="marquee-track gap-12 items-center">
              {[...INSURERS, ...INSURERS].map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="text-[17px] sm:text-[19px] font-semibold tracking-tight text-[#1D1D1F]/50 hover:text-[#1D1D1F] transition-colors whitespace-nowrap"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO BENTO INTERACTIVO */}
      <Reveal>
        <HomeCatalogSection />
      </Reveal>

      {/* SECCIÓN OSCURA OBSIDIAN PRO: SINIESTROS INTERACTIVOS */}
      <ProClaimsShowcase />

      {/* SIMULADOR INTERACTIVO DE AHORRO */}
      <Reveal>
        <SavingsEstimator />
      </Reveal>

      {/* GESTORÍA INTEGRAL */}
      <section className="py-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0071E3] mb-2">
              Ventaja Gestoría + Correduría
            </p>
            <h2 className="apple-headline apple-titanium-text text-[34px] sm:text-[46px] font-semibold mb-4">
              Mucho más que vender una póliza.
            </h2>
            <p className="text-[17px] text-[#6E6E73]">
              Resolvemos la burocracia por ti: cambios de titularidad ante la DGT, bajas legales sin
              penalizaciones y auditoría de contratos bancarios.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              <StaggerItem key={card.title}>
                <div className="apple-card apple-card-hover bg-[#F5F5F7]/75 hover:bg-white p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-black/[0.06] flex items-center justify-center text-[#0071E3] mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-[20px] font-semibold text-[#1D1D1F] mb-2">{card.title}</h3>
                    <p className="text-[15px] leading-relaxed text-[#6E6E73] mb-5">{card.desc}</p>
                  </div>
                  <Link
                    href="/gestoria"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0071E3] hover:underline"
                  >
                    Solicitar trámite
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      {/* POR QUÉ CORREDURÍA INDEPENDIENTE + CONTACTO */}
      <section id="contacto" className="bg-[#F5F5F7] py-24 px-5 sm:px-8 border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#0071E3]">
              Asesoramiento Personalizado
            </p>
            <h2 className="apple-headline text-[34px] sm:text-[42px] font-semibold text-[#1D1D1F]">
              ¿Quieres que revisemos tus seguros sin compromiso?
            </h2>
            <p className="text-[16px] leading-relaxed text-[#6E6E73]">
              Déjanos tus datos y un mediador titulado de Nexo Seguros analizará tus coberturas
              actuales frente a más de 25 compañías. Todas las solicitudes quedan registradas en
              nuestra base de datos para seguimiento inmediato.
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
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <HomeContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
