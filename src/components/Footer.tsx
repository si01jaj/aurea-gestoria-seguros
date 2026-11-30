"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, X, Scale, Lock, FileText, PhoneCall } from "lucide-react";

type LegalModalType = "aviso" | "privacidad" | "cookies" | "dac" | "etico" | null;

const LEGAL_CONTENT: Record<
  Exclude<LegalModalType, null>,
  { title: string; subtitle: string; body: string[] }
> = {
  aviso: {
    title: "Aviso Legal e Información Regulada (DGSFP)",
    subtitle: "Cumplimiento Real Decreto-ley 3/2020 de Distribución de Seguros",
    body: [
      "Denominación de demostración: Áurea Correduría y Gestoría de Seguros, S.L. (prototipo comercial para presentación a clientes).",
      "Inscripción administrativa (demo): Registro Especial de Mediadores de Seguros de la Dirección General de Seguros y Fondos de Pensiones (DGSFP) con clave ficticia J-4829.",
      "Análisis objetivo (Art. 155 RDL 3/2020): Esta correduría opera de forma independiente y no mantiene vínculo de exclusividad con ninguna entidad aseguradora, emitiendo recomendaciones basadas en un análisis objetivo y profesional de pólizas de más de 25 compañías en España.",
      "Seguro de Responsabilidad Civil Profesional y Capacidad Financiera suscritos conforme a la normativa vigente de mediación en España.",
    ],
  },
  privacidad: {
    title: "Política de Privacidad (RGPD y LOPDGDD)",
    subtitle: "Tratamiento transparente de datos personales",
    body: [
      "Responsable del tratamiento: Áurea Correduría y Gestoría de Seguros, S.L. — Contacto Delegado de Protección de Datos: privacidad@aureaseguros.es.",
      "Finalidad: Gestión de solicitudes de tarificación multicompañía, emisión y administración de pólizas, tramitación de siniestros y gestión administrativa ante la DGT o aseguradoras.",
      "Legitimación: Ejecución de medidas precontractuales solicitadas por el interesado (Art. 6.1.b RGPD), cumplimiento de obligaciones legales (RDL 3/2020) y consentimiento expreso cuando proceda.",
      "Derechos: Puede ejercer acceso, rectificación, supresión, oposición, portabilidad y limitación escribiendo a privacidad@aureaseguros.es.",
    ],
  },
  cookies: {
    title: "Política de Cookies",
    subtitle: "Uso estricto de cookies técnicas de sesión",
    body: [
      "Este prototipo utiliza únicamente una cookie técnica de sesión HttpOnly firmada (aurea_session) estrictamente necesaria para mantener la autenticación segura en el Área de Cliente y Panel del Gestor.",
      "No se cargan rastreadores publicitarios de terceros ni perfiles comportamentales sin consentimiento previo conforme a las directrices de la AEPD.",
    ],
  },
  dac: {
    title: "Departamento de Atención al Cliente (DAC)",
    subtitle: "Orden ECO/734/2004 sobre defensa del cliente de servicios financieros",
    body: [
      "Para cualquier queja o reclamación relacionada con nuestros servicios de mediación o gestoría, puede dirigirse al Departamento de Atención al Cliente en: atencioncliente@aureaseguros.es.",
      "Plazo máximo de resolución: 1 mes desde la presentación de la reclamación (o 15 días hábiles según normativa aplicable). En caso de disconformidad, el cliente podrá acudir al Servicio de Reclamaciones de la DGSFP (Paseo de la Castellana 44, Madrid).",
    ],
  },
  etico: {
    title: "Canal Ético y de Denuncias",
    subtitle: "Artículo 199 del Real Decreto-ley 3/2020 y Ley 2/2023",
    body: [
      "Canal interno habilitado para empleados, colaboradores y terceros con el fin de comunicar de forma confidencial o anónima cualquier posible incumplimiento normativo o de buenas prácticas en materia de distribución de seguros.",
      "Acceso de canal (demo): canaletico@aureaseguros.es · Garantía estricta de confidencialidad y prohibición de represalias.",
    ],
  },
};

export function Footer() {
  const [modal, setModal] = useState<LegalModalType>(null);

  return (
    <footer className="bg-[#F5F5F7] border-t border-black/[0.06] text-[#6E6E73]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="pb-8 border-b border-black/[0.07] text-[12px] leading-relaxed">
          <div className="flex items-center gap-2 text-[#1D1D1F] font-semibold mb-2">
            <ShieldCheck className="w-4 h-4 text-[#0071E3]" />
            <span>Transparencia e Independencia · Correduría Regulada (Entorno Demo)</span>
          </div>
          <p className="max-w-4xl">
            Áurea Correduría y Gestoría de Seguros, S.L. (Clave DGSFP demo{" "}
            <strong className="text-[#1D1D1F] font-medium">J-4829</strong>). Mediación
            independiente basada en un{" "}
            <strong className="text-[#1D1D1F] font-medium">análisis objetivo</strong> conforme al
            Art. 155 del RDL 3/2020 entre +25 aseguradoras autorizadas en España. Sin vinculación
            exclusiva ni conflictos de interés bancarios.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 text-[13px]">
          <div>
            <h4 className="text-[#1D1D1F] font-semibold mb-3">Seguros</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/tarificador?ramo=AUTO" className="hover:text-[#1D1D1F]">
                  Seguro de Coche
                </Link>
              </li>
              <li>
                <Link href="/tarificador?ramo=HOGAR" className="hover:text-[#1D1D1F]">
                  Seguro de Hogar
                </Link>
              </li>
              <li>
                <Link href="/tarificador?ramo=SALUD" className="hover:text-[#1D1D1F]">
                  Seguro de Salud
                </Link>
              </li>
              <li>
                <Link href="/tarificador?ramo=VIDA" className="hover:text-[#1D1D1F]">
                  Seguro de Vida
                </Link>
              </li>
              <li>
                <Link href="/tarificador?ramo=PYME_RC" className="hover:text-[#1D1D1F]">
                  RC Autónomos y Pymes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#1D1D1F] font-semibold mb-3">Gestoría y Servicios</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/gestoria" className="hover:text-[#1D1D1F]">
                  Transferencias DGT
                </Link>
              </li>
              <li>
                <Link href="/gestoria" className="hover:text-[#1D1D1F]">
                  Auditoría de Pólizas
                </Link>
              </li>
              <li>
                <Link href="/gestoria" className="hover:text-[#1D1D1F]">
                  Certificados de Cobertura
                </Link>
              </li>
              <li>
                <Link href="/siniestros" className="hover:text-[#1D1D1F]">
                  Declaración de Siniestros
                </Link>
              </li>
              <li>
                <Link href="/siniestros" className="hover:text-[#1D1D1F]">
                  Seguimiento de Expediente
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#1D1D1F] font-semibold mb-3">Plataforma</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/area-cliente" className="hover:text-[#1D1D1F]">
                  Área Privada Cliente
                </Link>
              </li>
              <li>
                <Link href="/panel-gestor" className="hover:text-[#1D1D1F]">
                  Panel del Corredor (CRM)
                </Link>
              </li>
              <li>
                <Link href="/acceso" className="hover:text-[#1D1D1F]">
                  Acceso Demo 1-Clic
                </Link>
              </li>
              <li>
                <Link href="/#contacto" className="hover:text-[#1D1D1F]">
                  Solicitar Estudio Gratuito
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#1D1D1F] font-semibold mb-3">Normativa España</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setModal("aviso")} className="hover:text-[#1D1D1F]">
                  Aviso Legal y DGSFP
                </button>
              </li>
              <li>
                <button onClick={() => setModal("privacidad")} className="hover:text-[#1D1D1F]">
                  Privacidad (RGPD)
                </button>
              </li>
              <li>
                <button onClick={() => setModal("cookies")} className="hover:text-[#1D1D1F]">
                  Política de Cookies
                </button>
              </li>
              <li>
                <button onClick={() => setModal("dac")} className="hover:text-[#1D1D1F]">
                  Atención al Cliente (DAC)
                </button>
              </li>
              <li>
                <button onClick={() => setModal("etico")} className="hover:text-[#1D1D1F]">
                  Canal Ético (Art. 199)
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-black/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px]">
          <p>
            © {new Date().getFullYear()} Áurea Seguros · Prototipo de presentación para correduría y
            gestoría en España.
          </p>
          <div className="flex items-center gap-4 text-[#1D1D1F]">
            <span className="inline-flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-[#0071E3]" />
              910 482 910 (Asistencia 24h)
            </span>
            <span>Madrid · Barcelona · Valencia · Online</span>
          </div>
        </div>
      </div>

      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-[28px] max-w-xl w-full p-7 shadow-2xl border border-black/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-[#0071E3]">
                  {modal === "privacidad" ? (
                    <Lock className="w-5 h-5" />
                  ) : modal === "dac" || modal === "etico" ? (
                    <Scale className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </span>
                <div>
                  <h3 className="text-[18px] font-semibold text-[#1D1D1F]">
                    {LEGAL_CONTENT[modal].title}
                  </h3>
                  <p className="text-[13px] text-[#6E6E73]">
                    {LEGAL_CONTENT[modal].subtitle}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setModal(null)}
                className="p-2 rounded-full hover:bg-[#F5F5F7] text-[#6E6E73]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-[14px] leading-relaxed text-[#1D1D1F]/85">
              {LEGAL_CONTENT[modal].body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setModal(null)}
                className="apple-btn-primary px-5 py-2 text-[13px]"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
