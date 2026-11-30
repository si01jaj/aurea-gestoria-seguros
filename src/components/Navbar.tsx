"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ShieldCheck,
  UserCheck,
  Briefcase,
  LogOut,
  ArrowRight,
} from "lucide-react";

interface NavUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

const NAV_LINKS = [
  { href: "/#seguros", label: "Seguros" },
  { href: "/tarificador", label: "Tarificador" },
  { href: "/gestoria", label: "Gestoría" },
  { href: "/siniestros", label: "Siniestros" },
  { href: "/area-cliente", label: "Área Cliente" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<NavUser | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.user) {
          setUser(data.user);
        } else if (active) {
          setUser(null);
        }
      })
      .catch(() => {
        if (active) setUser(null);
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 bg-white/80 backdrop-blur-xl border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#1D1D1F] hover:opacity-80 transition-opacity"
        >
          <span className="w-8 h-8 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center shadow-sm">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <span className="font-semibold tracking-tight text-[15px]">
            Áurea <span className="font-normal text-[#6E6E73]">Seguros</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href !== "/#seguros" && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#0071E3]"
                    : "text-[#1D1D1F]/80 hover:text-[#1D1D1F]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {user?.role === "BROKER" && (
            <Link
              href="/panel-gestor"
              className={`text-[13px] font-medium whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1 rounded-full border transition-colors ${
                pathname.startsWith("/panel-gestor")
                  ? "bg-[#1D1D1F] text-white border-[#1D1D1F]"
                  : "bg-[#F5F5F7] text-[#1D1D1F] border-black/10 hover:bg-black/5"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Panel Gestor
            </Link>
          )}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href={user.role === "BROKER" ? "/panel-gestor" : "/area-cliente"}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5 text-[#0071E3]" />
                {user.name.split(" ")[0]}
              </Link>
              <button
                onClick={handleLogout}
                title="Cerrar sesión"
                className="p-2 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/acceso"
              className="text-[13px] font-medium whitespace-nowrap text-[#1D1D1F]/80 hover:text-[#1D1D1F] px-3 py-1.5 transition-colors"
            >
              Acceso
            </Link>
          )}

          <Link
            href="/tarificador"
            className="apple-btn-primary whitespace-nowrap text-[13px] px-4 py-2"
          >
            Calcular precio
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Abrir menú"
          className="lg:hidden p-2 rounded-full hover:bg-[#F5F5F7] text-[#1D1D1F]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-black/[0.08] px-5 py-5 space-y-3 shadow-xl">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-[15px] font-medium text-[#1D1D1F] border-b border-black/[0.05]"
            >
              {item.label}
            </Link>
          ))}
          {user?.role === "BROKER" && (
            <Link
              href="/panel-gestor"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-[15px] font-semibold text-[#0071E3] border-b border-black/[0.05]"
            >
              Panel Gestor (CRM)
            </Link>
          )}
          <div className="pt-2 flex flex-col gap-2.5">
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full py-2.5 rounded-full bg-[#F5F5F7] text-[14px] font-medium text-[#1D1D1F]"
              >
                Cerrar sesión ({user.name.split(" ")[0]})
              </button>
            ) : (
              <Link
                href="/acceso"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center py-2.5 rounded-full bg-[#F5F5F7] text-[14px] font-medium text-[#1D1D1F]"
              >
                Acceso Clientes / Demo
              </Link>
            )}
            <Link
              href="/tarificador"
              onClick={() => setMobileOpen(false)}
              className="apple-btn-primary w-full py-2.5 text-[14px]"
            >
              Calcular precio ahora
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
