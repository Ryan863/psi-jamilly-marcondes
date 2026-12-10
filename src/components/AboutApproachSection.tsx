import Image from "next/image";
import { ArrowRight, GraduationCap } from "lucide-react";
import { CLINICAL_PILLARS, CREDENTIALS, SITE_CONFIG } from "@/config/site-data";

export function AboutApproachSection() {
  return (
    <section
      id="sobre"
      className="bg-[#182420] text-[#F5F2EB] py-20 sm:py-24 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Editorial Photo + Academic Credentials */}
          <div className="lg:col-span-5 space-y-6 reveal-section">
            <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden border border-white/10 bg-[#111916]">
              <Image
                src="/images/psi-abordagem.jpg"
                alt="Mesa de estudos clínicos e caderno de anotações representando a prática baseada em evidências"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111916]/90 via-[#111916]/40 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2 text-xs">
                <span className="font-display text-lg text-[#F5F2EB]">
                  {SITE_CONFIG.professionalName}
                </span>
                <span className="text-[11px] tracking-[0.18em] uppercase text-[#D8B68E] tabular-nums">
                  {SITE_CONFIG.crp}
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-[#202F2A]/75 border border-white/10 p-6">
              <div className="flex items-center gap-2.5 text-[11px] tracking-[0.2em] uppercase text-[#D8B68E] font-semibold mb-4">
                <GraduationCap className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Formação &amp; Especializações</span>
              </div>
              <ul className="space-y-3.5">
                {CREDENTIALS.map((cred) => (
                  <li
                    key={cred.label}
                    className="border-b border-white/10 last:border-b-0 pb-3 last:pb-0"
                  >
                    <p className="text-sm font-semibold text-[#F5F2EB]">
                      {cred.label}
                    </p>
                    <p className="text-xs text-[#C5CCC8] mt-0.5">{cred.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Clinical Positioning & Numbered Pillars */}
          <div id="abordagem" className="lg:col-span-7 reveal-section">
            <p className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#D8B68E] font-medium mb-4">
              <span className="w-6 h-px bg-[#C49A6C]" aria-hidden="true" />
              <span>SOBRE JAMILLY MARCONDES &amp; ABORDAGEM CLÍNICA</span>
            </p>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-[1.08] text-[#F5F2EB] text-balance mb-6">
              Ciência que orienta, escuta que{" "}
              <em className="italic text-[#D8B68E] font-normal">
                acolhe sem julgamentos.
              </em>
            </h2>

            <p className="text-base sm:text-lg text-[#C5CCC8] leading-relaxed text-pretty mb-10">
              Meu compromisso clínico é oferecer um espaço ético, claro e humano onde o
              conhecimento da Psicologia, da Pedagogia, das Terapias
              Cognitivo-Comportamentais (TCC) e da Neuropsicologia se transforma em
              cuidado concreto — respeitando quem você é e o que faz sua vida valer a
              pena.
            </p>

            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {CLINICAL_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-2">
                    <span className="font-display text-3xl sm:text-4xl text-[#C49A6C] tabular-nums">
                      {pillar.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-2xl font-medium text-[#F5F2EB] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#C5CCC8] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-md border border-white/30 hover:border-[#C49A6C] hover:bg-[#C49A6C] hover:text-[#111916] text-[#F5F2EB] font-semibold text-xs tracking-[0.18em] uppercase px-6 py-3 transition-colors"
              >
                <span>CONVERSAR SOBRE SEU ACOMPANHAMENTO</span>
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
