import { ArrowRight, Calendar, Compass, HeartHandshake, MessageCircle } from "lucide-react";
import { PROCESS_STEPS, ProcessStep, SITE_CONFIG } from "@/config/site-data";

function StepIcon({ name }: { name: ProcessStep["iconName"] }) {
  const iconClass = "w-5 h-5 stroke-[1.6] text-[#8C643B]";
  switch (name) {
    case "message":
      return <MessageCircle className={iconClass} aria-hidden="true" />;
    case "calendar":
      return <Calendar className={iconClass} aria-hidden="true" />;
    case "heart":
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case "compass":
      return <Compass className={iconClass} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  return (
    <section
      id="processo"
      className="bg-[#ECE8DF] text-[#182420] border-t border-[#182420]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section max-w-2xl mb-14">
          <p className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#8C643B] font-semibold mb-4">
            <span className="w-6 h-px bg-[#8C643B]" aria-hidden="true" />
            <span>COMO INICIAR A TERAPIA</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-[1.08] text-[#182420] text-balance">
            Do primeiro contato ao{" "}
            <em className="italic text-[#8C643B] font-normal">
              plano terapêutico
            </em>{" "}
            em quatro passos.
          </h2>
        </div>

        <div className="reveal-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="reveal-card rounded-lg bg-[#F7F5F0] border border-[#182420]/10 border-t-2 border-t-[#C49A6C] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="font-display text-4xl text-[#8C643B] tabular-nums leading-none">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-md bg-[#ECE8DF] border border-[#182420]/10 flex items-center justify-center">
                    <StepIcon name={step.iconName} />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-medium text-[#182420] leading-snug mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4A5852] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Horizontal Schedule & Action Strip */}
        <div className="reveal-section mt-10 rounded-lg bg-[#FCFBF8] border border-[#182420]/10 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#8C643B] font-semibold mb-1">
              DISPONIBILIDADE FLEXÍVEL
            </p>
            <p className="font-display text-xl sm:text-2xl text-[#182420]">
              Sessões agendadas nos turnos da manhã e à noite — presencial em Tubarão - SC ou on-line.
            </p>
          </div>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] shrink-0 w-full md:w-auto inline-flex items-center justify-center gap-2.5 rounded-md bg-[#182420] hover:bg-[#111916] text-[#F5F2EB] font-semibold text-xs tracking-[0.18em] uppercase px-6 py-3 transition-colors"
          >
            <span>VERIFICAR HORÁRIOS</span>
            <ArrowRight className="w-4 h-4 stroke-[1.75] text-[#C49A6C]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
