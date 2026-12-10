import Image from "next/image";
import {
  ArrowRight,
  Clock,
  Globe,
  Instagram,
  Linkedin,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { REVIEW_HIGHLIGHTS, SITE_CONFIG } from "@/config/site-data";

export function ReviewsAndLocationSection() {
  return (
    <section className="bg-[#F7F5F0] text-[#182420] border-t border-[#182420]/10 py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-24">
        {/* Google Reviews & Social Proof */}
        <div id="avaliacoes">
          <div className="reveal-section flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#8C643B] font-semibold mb-4">
                <span className="w-6 h-px bg-[#8C643B]" aria-hidden="true" />
                <span>PROVA SOCIAL VERIFICADA</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-[1.08] text-[#182420] text-balance">
                Acolhimento e seriedade percebidos em{" "}
                <em className="italic text-[#8C643B] font-normal">
                  cada encontro.
                </em>
              </h2>
            </div>

            {/* Google 5.0 Badge */}
            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 rounded-lg bg-[#FCFBF8] border border-[#182420]/15 px-5 py-4 hover:border-[#8C643B] transition-colors self-start lg:self-auto"
            >
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#C49A6C] text-[#C49A6C]"
                  />
                ))}
              </div>
              <div className="border-l border-[#182420]/15 pl-4">
                <p className="text-sm font-semibold text-[#182420] tabular-nums">
                  Nota {SITE_CONFIG.googleRating} no Google
                </p>
                <p className="text-xs text-[#4A5852] tabular-nums">
                  {SITE_CONFIG.googleReviewCount} avaliações verificadas
                </p>
              </div>
            </a>
          </div>

          <div className="reveal-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEW_HIGHLIGHTS.map((review) => (
              <blockquote
                key={review.id}
                className="reveal-card rounded-lg bg-[#FCFBF8] border border-[#182420]/10 p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[11px] tracking-[0.18em] uppercase text-[#8C643B] font-semibold">
                      {review.tag}
                    </span>
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#C49A6C] text-[#C49A6C]"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-display text-xl sm:text-2xl text-[#182420] leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="text-xs text-[#4A5852] border-t border-[#182420]/10 pt-4">
                  {review.authorLabel}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Architectural Split Card: Location, Schedule & Contacts */}
        <div
          id="contato"
          className="reveal-section rounded-lg overflow-hidden bg-[#182420] text-[#F5F2EB] border border-white/10 grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div>
              <p className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#D8B68E] font-medium mb-4">
                <span className="w-6 h-px bg-[#C49A6C]" aria-hidden="true" />
                <span>LOCALIZAÇÃO, HORÁRIOS &amp; CONTATO</span>
              </p>

              <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight leading-[1.1] text-[#F5F2EB] mb-6">
                Atendimento presencial em{" "}
                <em className="italic text-[#D8B68E] font-normal">
                  Tubarão - SC
                </em>{" "}
                e on-line para o mundo.
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#C49A6C] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#D8B68E] font-semibold">
                      Presencial (Todas as idades)
                    </p>
                    <p className="text-sm text-[#F5F2EB] mt-1">
                      {SITE_CONFIG.address.clinic}
                    </p>
                    <p className="text-xs text-[#C5CCC8] mt-0.5">
                      {SITE_CONFIG.address.region}, {SITE_CONFIG.address.city} –{" "}
                      {SITE_CONFIG.address.state}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe
                    className="w-5 h-5 text-[#C49A6C] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#D8B68E] font-semibold">
                      On-line (Adultos &amp; Idosos)
                    </p>
                    <p className="text-sm text-[#F5F2EB] mt-1">
                      Brasil e Exterior
                    </p>
                    <p className="text-xs text-[#C5CCC8] mt-0.5">
                      Videoconsulta segura com sigilo ético
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#C49A6C] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#D8B68E] font-semibold">
                      Turnos de Atendimento
                    </p>
                    <p className="text-sm text-[#F5F2EB] mt-1">
                      Manhã e Noite
                    </p>
                    <p className="text-xs text-[#C5CCC8] mt-0.5">
                      Sessões com horário previamente agendado
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#C49A6C] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#D8B68E] font-semibold">
                      WhatsApp Oficial
                    </p>
                    <p className="text-sm text-[#F5F2EB] mt-1 tabular-nums">
                      {SITE_CONFIG.phoneDisplay}
                    </p>
                    <p className="text-xs text-[#C5CCC8] mt-0.5">
                      {SITE_CONFIG.crp}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5 border-t border-white/10 pt-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-md bg-[#C49A6C] hover:bg-[#D2AB7E] text-[#111916] font-semibold text-xs tracking-[0.18em] uppercase px-6 py-3 transition-colors"
                >
                  <span>AGENDAR PELO WHATSAPP</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-md border border-white/30 hover:bg-white/[0.08] text-[#F5F2EB] font-medium text-xs tracking-[0.18em] uppercase px-6 py-3 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 stroke-[1.75] text-[#D8B68E]" aria-hidden="true" />
                  <span>VER LOCALIZAÇÃO NO MAPS</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs text-[#C5CCC8]">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#D8B68E] transition-colors py-1"
                >
                  <Instagram className="w-4 h-4 text-[#C49A6C] stroke-[1.6]" aria-hidden="true" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                </a>

                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#D8B68E] transition-colors py-1"
                >
                  <Linkedin className="w-4 h-4 text-[#C49A6C] stroke-[1.6]" aria-hidden="true" />
                  <span>LinkedIn: {SITE_CONFIG.linkedinName}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full bg-[#111916]">
            <Image
              src="/images/psi-consultorio.jpg"
              alt="Interior da Clínica Vanessa Berti na Região Central de Tubarão - SC"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111916]/90 via-[#111916]/45 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-md bg-[#111916]/80 backdrop-blur-md border border-white/10 px-4 py-3">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#D8B68E]">
                CONSULTÓRIO PRESENCIAL
              </p>
              <p className="text-sm text-[#F5F2EB] mt-0.5">
                {SITE_CONFIG.address.full}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
