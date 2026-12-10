import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { HERO_PILLARS, SITE_CONFIG } from "@/config/site-data";

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative min-h-[92vh] w-full flex flex-col justify-between overflow-hidden bg-[#111916]"
    >
      {/* Full-Bleed Desktop Editorial Image */}
      <div className="hidden sm:block absolute inset-0">
        <Image
          src="/images/hero-desktop.jpg"
          alt="Consultório contemporâneo e acolhedor de psicologia clínica em Tubarão - SC"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Full-Bleed Mobile Editorial Image */}
      <div className="sm:hidden absolute inset-0">
        <Image
          src="/images/hero-mobile.jpg"
          alt="Ambiente sereno do consultório da psicóloga Jamilly Marcondes Emiliano"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Deep Cinematic Gradient Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111916] via-[#111916]/85 to-[#111916]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111916] via-[#111916]/35 to-[#111916]/40"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-24 pb-8 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl">
          <p className="hero-stagger inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#D8B68E] font-medium mb-5">
            <span className="w-7 h-px bg-[#C49A6C] shrink-0" aria-hidden="true" />
            <span>PSICOLOGIA CLÍNICA • CRP 12/27720 • TUBARÃO - SC &amp; ON-LINE</span>
          </p>

          <h1 className="hero-stagger font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal tracking-tight leading-[1.06] text-[#F5F2EB] text-balance mb-6">
            Saúde mental para uma{" "}
            <em className="italic text-[#D8B68E] font-normal">
              vida que vale ser vivida.
            </em>
          </h1>

          <p className="hero-stagger text-base sm:text-lg text-[#C5CCC8] leading-relaxed text-pretty max-w-xl mb-8">
            Psicoterapia fundamentada na Terapia Cognitivo-Comportamental (TCC) e Práticas
            Baseadas em Evidências, unindo rigor científico e acolhimento humano para adultos,
            idosos, adolescentes e crianças.
          </p>

          <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-md bg-[#C49A6C] hover:bg-[#D2AB7E] text-[#111916] font-semibold text-xs tracking-[0.18em] uppercase px-6 py-3 transition-colors"
            >
              <span>AGENDAR PELO WHATSAPP</span>
              <ArrowRight className="w-4 h-4 stroke-[1.75] shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#atendimentos"
              className="min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-md border border-white/30 bg-white/[0.03] hover:bg-white/[0.08] text-[#F5F2EB] font-medium text-xs tracking-[0.18em] uppercase px-6 py-3 transition-colors"
            >
              <span>CONHECER ATENDIMENTOS</span>
              <ArrowRight className="w-4 h-4 stroke-[1.6] text-[#D8B68E] shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* 4 Translucent Pillar Cards at Hero Base */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {HERO_PILLARS.map((pillar, index) => (
            <div
              key={pillar.label}
              className="hero-stagger bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-md p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D8B68E] tabular-nums flex items-center gap-1.5">
                  {pillar.hasStar && (
                    <Star
                      className="w-3.5 h-3.5 fill-[#C49A6C] text-[#C49A6C] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{pillar.label}</span>
                </span>
                <span className="text-[10px] tracking-[0.2em] text-white/40 tabular-nums">
                  0{index + 1}
                </span>
              </div>
              <p className="text-sm text-[#F5F2EB]/90 leading-snug">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
