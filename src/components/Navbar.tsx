"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/config/site-data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#131C19]/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <a
            href="#topo"
            className="flex flex-col min-w-0 group"
            aria-label="Jamilly Marcondes Emiliano — Início"
          >
            <span className="font-display text-lg sm:text-xl font-medium tracking-[0.03em] text-[#F5F2EB] group-hover:text-[#D8B68E] transition-colors truncate">
              Jamilly Marcondes Emiliano
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#D8B68E] font-medium tabular-nums truncate">
              {SITE_CONFIG.crp} • {SITE_CONFIG.role}
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 text-[11px] tracking-[0.2em] uppercase text-[#F5F2EB]/80 hover:text-[#D8B68E] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-1 after:w-0 after:h-px after:bg-[#C49A6C] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] rounded-md bg-[#C49A6C] hover:bg-[#D2AB7E] text-[#111916] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors"
            >
              <span>AGENDAR SESSÃO</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/20 bg-white/[0.04] text-[#F5F2EB] hover:bg-white/10 transition-colors"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
          className="fixed inset-0 z-50 bg-[#111916] text-[#F5F2EB] flex flex-col justify-between px-6 py-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex flex-col min-w-0">
              <span className="font-display text-lg font-medium tracking-[0.03em] text-[#F5F2EB] truncate">
                {SITE_CONFIG.professionalName}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#D8B68E] tabular-nums">
                {SITE_CONFIG.crp} • Tubarão - SC &amp; On-line
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/20 text-[#F5F2EB] hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="flex flex-col my-auto py-6">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[54px] flex items-center justify-between border-b border-white/10 py-3 font-display text-3xl text-[#F5F2EB] hover:text-[#D8B68E] transition-colors"
              >
                <span>{item.label.charAt(0) + item.label.slice(1).toLowerCase()}</span>
                <span className="font-sans text-xs tracking-[0.2em] text-[#C49A6C] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#C49A6C] hover:bg-[#D2AB7E] text-[#111916] font-semibold text-xs tracking-[0.18em] uppercase px-6 py-3.5 transition-colors"
            >
              <span>AGENDAR PELO WHATSAPP</span>
              <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </a>
            <p className="text-center text-xs text-[#C5CCC8]">
              {SITE_CONFIG.address.full}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
