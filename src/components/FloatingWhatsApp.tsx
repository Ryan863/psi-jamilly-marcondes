"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site-data";

export function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Atendimento direto por WhatsApp"
      className="fixed bottom-5 right-5 z-40"
    >
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar sessão pelo WhatsApp com Jamilly Marcondes Emiliano"
        className="group relative inline-flex items-center justify-center min-w-[48px] h-12 px-3.5 sm:px-5 rounded-md bg-[#182420]/95 backdrop-blur-md border border-[#C49A6C]/50 text-[#F5F2EB] hover:bg-[#C49A6C] hover:text-[#111916] shadow-[0_12px_30px_-10px_rgba(17,25,22,0.7)] transition-colors duration-300"
      >
        <span
          aria-hidden="true"
          className="absolute -top-1 -right-1 flex h-3 w-3"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C49A6C] opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C49A6C]" />
        </span>
        <MessageCircle className="w-5 h-5 sm:mr-2 stroke-[1.75] shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-[11px] font-semibold tracking-[0.18em] uppercase">
          Agendar
        </span>
      </a>
    </aside>
  );
}
