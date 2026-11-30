import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ variant = "light", size = "md" }: BrandLogoProps) {
  const iconBox =
    size === "lg" ? "w-11 h-11 rounded-[14px]" : size === "sm" ? "w-7 h-7 rounded-[9px]" : "w-8 h-8 rounded-[10px]";
  const textSize =
    size === "lg" ? "text-[20px]" : size === "sm" ? "text-[14px]" : "text-[15.5px]";

  const isDarkSurface = variant === "dark";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconBox} inline-flex items-center justify-center shadow-sm border ${
          isDarkSurface
            ? "bg-white text-[#1D1D1F] border-white/20"
            : "bg-gradient-to-br from-[#2C2C2E] to-[#111113] text-white border-black/10"
        }`}
      >
        <svg viewBox="0 0 32 32" fill="none" className="w-[62%] h-[62%]">
          <path
            d="M8 23V9.5C8 8.67157 8.67157 8 9.5 8C10.01 8 10.485 8.259 10.762 8.688L21.238 23.312C21.515 23.741 21.99 24 22.5 24C23.3284 24 24 23.3284 24 22.5V9"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="23" r="2.3" fill="#0071E3" />
          <circle cx="24" cy="9" r="2.3" fill="#64D2FF" />
        </svg>
      </span>
      <span
        className={`${textSize} font-semibold tracking-tight ${
          isDarkSurface ? "text-white" : "text-[#1D1D1F]"
        }`}
      >
        Nexo{" "}
        <span
          className={`font-normal ${
            isDarkSurface ? "text-white/65" : "text-[#6E6E73]"
          }`}
        >
          Seguros
        </span>
      </span>
    </span>
  );
}
