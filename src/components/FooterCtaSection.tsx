import Image from "next/image";
import { ArrowRight, Instagram, Linkedin, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site-data";

export function FooterCtaSection() {
  return (
    <footer className="bg-[#0E1512] text-[#F5F2EB] border-t border-white/10">
      {/* Cinematic Closing CTA */}
      <div className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
        <Image
          src="/images/psi-footer.jpg"
          alt="Consultório sereno iluminado por luz suave ao entardecer"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#111916]/82"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E1512] via-transparent to-[#111916]/70"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal-section">
          <p className="inline-flex items-center justify-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#D8B68E] font-medium mb-5">
            <span className="w-6 h-px bg-[#C49A6C]" aria-hidden="true" />
            <span>{SITE_CONFIG.crp} • TUBARÃO - SC &amp; ON-LINE</span>
            <span className="w-6 h-px bg-[#C49A6C]" aria-hidden="true" />
          </p>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-normal tracking-tight leading-[1.08] text-[#F5F2EB] text-balance mb-6">
            Dê o primeiro passo para cuidar da sua saúde mental com{" "}
            <em className="italic text-[#D8B68E] font-normal">
              acolhimento e ciência.
            </em>
          </h2>

          <p className="text-sm sm:text-base text-[#C5CCC8] leading-relaxed max-w-xl mx-auto mb-9">
            Agende sua sessão nos turnos da manhã ou da noite — presencialmente na
            Clínica Vanessa Berti (Tubarão - SC) ou on-line.
          </p>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-md bg-[#C49A6C] hover:bg-[#D2AB7E] text-[#111916] font-semibold text-xs tracking-[0.18em] uppercase px-7 py-3.5 transition-colors"
          >
            <span>AGENDAR SESSÃO PELO WHATSAPP</span>
            <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Institutional Footer */}
      <div className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-5 text-xs text-[#C5CCC8]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span className="font-display text-base text-[#F5F2EB]">
              {SITE_CONFIG.professionalName}
            </span>
            <span className="hidden sm:inline text-[#C49A6C]" aria-hidden="true">
              •
            </span>
            <span>
              {SITE_CONFIG.role} •{" "}
              <strong className="font-medium text-[#D8B68E] tabular-nums">
                {SITE_CONFIG.crp}
              </strong>
            </span>
            <span className="hidden sm:inline text-white/25" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C49A6C] shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.address.full}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D8B68E] transition-colors tabular-nums py-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D8B68E] transition-colors py-1"
            >
              <Instagram className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
              <span>{SITE_CONFIG.instagramHandle}</span>
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D8B68E] transition-colors py-1"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#C49A6C]" aria-hidden="true" />
              <span>{SITE_CONFIG.linkedinName}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
