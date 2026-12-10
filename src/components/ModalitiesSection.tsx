"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import {
  MODALITIES,
  MODALITY_FILTERS,
  ModalityFilter,
  buildWhatsAppUrl,
} from "@/config/site-data";

export function ModalitiesSection() {
  const [activeFilter, setActiveFilter] = useState<ModalityFilter>("all");

  const filteredModalities =
    activeFilter === "all"
      ? MODALITIES
      : MODALITIES.filter((item) => item.categories.includes(activeFilter));

  return (
    <section
      id="atendimentos"
      className="bg-[#F7F5F0] text-[#182420] border-t border-[#182420]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#8C643B] font-semibold mb-4">
              <span className="w-6 h-px bg-[#8C643B]" aria-hidden="true" />
              <span>MODALIDADES DE ATENDIMENTO</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-[1.08] text-[#182420] text-balance">
              Um espaço clínico adaptado à{" "}
              <em className="italic text-[#8C643B] font-normal">
                sua fase de vida
              </em>{" "}
              e rotina.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A5852] leading-relaxed max-w-md">
            Selecione o formato mais adequado para você ou sua família e inicie o
            agendamento diretamente pelo WhatsApp.
          </p>
        </div>

        {/* Interactive Demand Selector */}
        <div
          role="group"
          aria-label="Filtrar modalidades de atendimento"
          className="reveal-section flex flex-wrap items-center gap-2.5 mb-10"
        >
          {MODALITY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-[44px] rounded-md px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase font-semibold transition-colors border ${
                  isActive
                    ? "bg-[#182420] text-[#F5F2EB] border-[#182420]"
                    : "bg-[#FCFBF8] text-[#182420]/80 border-[#182420]/15 hover:border-[#182420]/40 hover:text-[#182420]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Editorial Grid */}
        <div className="reveal-grid grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredModalities.map((item) => (
            <article
              key={item.id}
              className="reveal-card group rounded-lg overflow-hidden bg-[#FCFBF8] border border-[#182420]/10 flex flex-col justify-between transition-colors hover:border-[#182420]/25"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE8DF]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-[#111916]/85 backdrop-blur-sm border border-white/15 px-3 py-1.5">
                    <span className="text-[11px] tracking-[0.18em] text-[#D8B68E] font-medium tabular-nums">
                      {item.index}
                    </span>
                    <span className="w-px h-3 bg-white/25" aria-hidden="true" />
                    <span className="text-[10px] tracking-[0.16em] uppercase text-[#F5F2EB]">
                      {item.audience}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#8C643B] font-semibold mb-2">
                    {item.format}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium leading-tight text-[#182420] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5852] leading-relaxed mb-5">
                    {item.description}
                  </p>

                  <ul className="space-y-2 border-t border-[#182420]/10 pt-4">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#182420]/90"
                      >
                        <Check
                          className="w-4 h-4 text-[#8C643B] shrink-0 mt-0.5 stroke-[2]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                <a
                  href={buildWhatsAppUrl(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-md border border-[#182420]/30 hover:bg-[#182420] hover:text-[#F5F2EB] text-[#182420] font-semibold text-xs tracking-[0.18em] uppercase px-6 py-3 transition-colors"
                >
                  <span>AGENDAR ESTA MODALIDADE</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
