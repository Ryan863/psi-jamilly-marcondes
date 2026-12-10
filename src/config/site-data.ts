export interface NavLink {
  label: string;
  href: string;
}

export interface HeroPillar {
  label: string;
  detail: string;
  hasStar?: boolean;
}

export type ModalityFilter =
  | "all"
  | "adultos"
  | "infantil"
  | "online"
  | "presencial";

export interface ModalityItem {
  id: string;
  index: string;
  title: string;
  audience: string;
  format: string;
  categories: ModalityFilter[];
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface CredentialItem {
  label: string;
  detail: string;
}

export interface ClinicalPillar {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: "message" | "calendar" | "heart" | "compass";
}

export interface ReviewHighlight {
  id: string;
  tag: string;
  quote: string;
  authorLabel: string;
}

const WHATSAPP_NUMBER = "5548999857283";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_CONFIG = {
  professionalName: "Jamilly Marcondes Emiliano",
  role: "Psicóloga Clínica",
  crp: "CRP 12/27720",
  title:
    "Jamilly Marcondes Emiliano | Psicóloga Clínica em Tubarão - SC & On-line (TCC)",
  description:
    "Psicoterapia baseada em evidências (TCC e PBE) com acolhimento humano em Tubarão - SC e on-line. Atendimento para adultos, idosos, adolescentes e crianças. CRP 12/27720.",
  whatsappNumber: WHATSAPP_NUMBER,
  phoneDisplay: "(48) 99985-7283",
  phoneInternational: "+55-48-99985-7283",
  whatsappUrl:
    "https://wa.me/5548999857283?text=Ol%C3%A1%2C+Jamilly%21+Vim+pelo+seu+site+e+gostaria+de+saber+mais+sobre+o+agendamento+de+sess%C3%B5es.",
  instagramHandle: "@psi_jamilly_marcondes_emiliano",
  instagramUrl: "https://www.instagram.com/psi_jamilly_marcondes_emiliano/",
  linkedinName: "Jamilly Marcondes Emiliano",
  linkedinUrl:
    "https://www.linkedin.com/search/results/people/?keywords=Jamilly%20Marcondes%20Emiliano",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Vanessa+Berti+Regi%C3%A3o+Central+Tubar%C3%A3o+SC",
  googleReviewsUrl:
    "https://www.google.com/search?q=Jamilly+Marcondes+Emiliano+Psic%C3%B3loga+Tubar%C3%A3o+SC",
  address: {
    clinic: "Clínica Vanessa Berti",
    region: "Região Central",
    city: "Tubarão",
    state: "SC",
    full: "Clínica Vanessa Berti – Região Central, Tubarão – SC",
  },
  hours: "Turnos da manhã e à noite (Presencial em Tubarão - SC e On-line)",
  googleRating: "5.0",
  googleReviewCount: 17,
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "ATENDIMENTOS", href: "#atendimentos" },
  { label: "ABORDAGEM", href: "#abordagem" },
  { label: "SOBRE", href: "#sobre" },
  { label: "AVALIAÇÕES", href: "#avaliacoes" },
  { label: "CONTATO", href: "#contato" },
];

export const HERO_PILLARS: HeroPillar[] = [
  {
    label: "CRP 12/27720",
    detail: "Terapia Cognitivo-Comportamental (TCC) & PBE",
  },
  {
    label: "Nota 5.0 ★ no Google",
    detail: "17 avaliações verificadas de pacientes",
    hasStar: true,
  },
  {
    label: "Presencial & On-line",
    detail: "Tubarão - SC (todas as idades) e On-line global",
  },
  {
    label: "Horários Flexíveis",
    detail: "Sessões disponíveis pela manhã e à noite",
  },
];

export const MODALITY_FILTERS: { id: ModalityFilter; label: string }[] = [
  { id: "all", label: "Todos os Atendimentos" },
  { id: "adultos", label: "Adultos & Idosos" },
  { id: "infantil", label: "Infantil & Adolescente" },
  { id: "online", label: "On-line Global" },
  { id: "presencial", label: "Presencial Tubarão - SC" },
];

export const MODALITIES: ModalityItem[] = [
  {
    id: "psicoterapia-individual",
    index: "01",
    title: "Psicoterapia Individual (Adultos & Idosos)",
    audience: "Adultos e Idosos",
    format: "Presencial em Tubarão - SC ou On-line",
    categories: ["all", "adultos", "online", "presencial"],
    image: "/images/psi-individual.jpg",
    imageAlt:
      "Consultório acolhedor com duas poltronas em linho natural e luz suave para psicoterapia individual",
    description:
      "Acompanhamento clínico estruturado na Terapia Cognitivo-Comportamental (TCC) e Práticas Baseadas em Evidências (PBE) para lidar com ansiedade, estresse, sobrecarga e transições de vida, construindo uma rotina alinhada aos seus valores.",
    highlights: [
      "Estratégias práticas sustentadas por evidências científicas",
      "Escuta ética e respeitosa ao seu ritmo e contexto",
    ],
    whatsappMessage:
      "Olá, Jamilly! Vim pelo seu site e gostaria de saber mais sobre a Psicoterapia Individual para adultos/idosos.",
  },
  {
    id: "terapia-infantil-adolescente",
    index: "02",
    title: "Terapia Infantil & Adolescente",
    audience: "Crianças e Adolescentes",
    format: "Presencial • Clínica Vanessa Berti (Tubarão - SC)",
    categories: ["all", "infantil", "presencial"],
    image: "/images/psi-infantil.jpg",
    imageAlt:
      "Sala de terapia infantil serena com brinquedos educativos de madeira natural e tapete em algodão",
    description:
      "Atendimento especializado que integra Psicologia Clínica e Formação Complementar em Pedagogia para observar o desenvolvimento emocional, social e escolar de crianças e adolescentes de forma ampla, lúdica e acolhedora.",
    highlights: [
      "Visão integrada entre Psicologia e Pedagogia",
      "Orientação próxima e clara para pais e responsáveis",
    ],
    whatsappMessage:
      "Olá, Jamilly! Vim pelo seu site e gostaria de informações sobre Terapia Infantil e Adolescente presencial em Tubarão.",
  },
  {
    id: "atendimento-online",
    index: "03",
    title: "Atendimento On-line (Brasil & Exterior)",
    audience: "Adultos e Idosos",
    format: "Videoconsulta • Brasil e Exterior",
    categories: ["all", "adultos", "online"],
    image: "/images/psi-online.jpg",
    imageAlt:
      "Mesa em madeira natural iluminada pela manhã preparada para sessão de psicoterapia on-line com sigilo",
    description:
      "Sessões individuais realizadas por videochamada segura, mantendo o mesmo rigor técnico da TCC, vínculo terapêutico e sigilo ético para brasileiros em qualquer cidade ou país, com comodidade nos turnos da manhã e da noite.",
    highlights: [
      "Flexibilidade de horários pela manhã e à noite",
      "Continuidade terapêutica onde quer que você esteja",
    ],
    whatsappMessage:
      "Olá, Jamilly! Vim pelo seu site e gostaria de agendar uma sessão de Psicoterapia On-line.",
  },
  {
    id: "atendimento-presencial-tubarao",
    index: "04",
    title: "Atendimento Presencial em Tubarão - SC",
    audience: "Crianças, Adolescentes, Adultos e Idosos",
    format: "Clínica Vanessa Berti • Região Central",
    categories: ["all", "adultos", "infantil", "presencial"],
    image: "/images/psi-consultorio.jpg",
    imageAlt:
      "Consultório de psicologia na Clínica Vanessa Berti na Região Central de Tubarão - SC",
    description:
      "Consultório tranquilo e reservado na Região Central de Tubarão - SC, pensado para oferecer um ambiente seguro, confortável e acolhedor para todas as fases da vida — da infância à terceira idade.",
    highlights: [
      "Localização central de fácil acesso em Tubarão - SC",
      "Ambiente silencioso preparado para acolhimento integral",
    ],
    whatsappMessage:
      "Olá, Jamilly! Vim pelo seu site e gostaria de agendar um atendimento presencial na Clínica Vanessa Berti em Tubarão.",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    label: "Graduação em Psicologia",
    detail: "Atuação clínica registrada • CRP 12/27720",
  },
  {
    label: "Formação Complementar em Pedagogia",
    detail: "Olhar ampliado para o desenvolvimento infantil e escolar",
  },
  {
    label: "Formação em Terapia Cognitivo-Comportamental (TCC)",
    detail: "Intervenções estruturadas com foco em autonomia emocional",
  },
  {
    label: "Especialização em TCCs e Neuropsicologia",
    detail: "Compreensão integrada entre cognição, emoção e comportamento",
  },
];

export const CLINICAL_PILLARS: ClinicalPillar[] = [
  {
    number: "01",
    title: "Psicologia + Pedagogia",
    description:
      "A união entre Psicologia Clínica e Pedagogia permite compreender o desenvolvimento humano com profundidade técnica e sensibilidade em todas as fases da vida.",
  },
  {
    number: "02",
    title: "Rigor Científico & Acolhimento",
    description:
      "Práticas Baseadas em Evidências (PBE) e Terapia Cognitivo-Comportamental (TCC) caminhando junto com uma escuta empática, ética e livre de julgamentos.",
  },
  {
    number: "03",
    title: "Respeito à Sua História e Tempo",
    description:
      "Cada processo terapêutico é singular: respeitamos sua trajetória, seu contexto familiar e profissional e o ritmo necessário para mudanças consistentes.",
  },
  {
    number: "04",
    title: "Vida Alinhada aos Valores",
    description:
      "Mais do que aliviar sintomas, trabalhamos juntos para ampliar repertório emocional e construir uma rotina com sentido, mesmo diante de emoções difíceis.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Primeiro Contato via WhatsApp",
    description:
      "Você envia uma mensagem contando brevemente quem busca o atendimento e tira suas dúvidas iniciais de forma acolhedora e sem burocracia.",
    iconName: "message",
  },
  {
    number: "02",
    title: "Escolha do Formato e Turno",
    description:
      "Definimos juntos o atendimento presencial em Tubarão - SC ou on-line (adultos e idosos), escolhendo o melhor horário nos turnos da manhã ou da noite.",
    iconName: "calendar",
  },
  {
    number: "03",
    title: "Sessão Inicial de Acolhimento",
    description:
      "Um encontro seguro para ouvir sua história, compreender o momento atual e alinhar expectativas sobre o processo psicoterapêutico.",
    iconName: "heart",
  },
  {
    number: "04",
    title: "Plano Baseado em Evidências",
    description:
      "Seguimos com acompanhamento contínuo fundamentado em TCC e PBE, com metas claras e respeito constante ao seu tempo e aos seus valores.",
    iconName: "compass",
  },
];

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    id: "rev-01",
    tag: "Acolhimento & Escuta",
    quote:
      "Desde a primeira sessão me senti verdadeiramente ouvida, sem julgamentos, com uma condução serena que traz segurança para falar sobre momentos difíceis.",
    authorLabel: "Avaliação verificada • Google 5.0 ★",
  },
  {
    id: "rev-02",
    tag: "Clareza Clínica",
    quote:
      "A forma como ela explica os padrões de pensamento e propõe reflexões práticas na TCC faz muita diferença no dia a dia. Profissional extremamente preparada.",
    authorLabel: "Avaliação verificada • Google 5.0 ★",
  },
  {
    id: "rev-03",
    tag: "Profissionalismo & Ética",
    quote:
      "Pontualidade, cuidado com cada detalhe e embasamento técnico visível. O atendimento on-line mantém a mesma proximidade e seriedade do consultório.",
    authorLabel: "Avaliação verificada • Google 5.0 ★",
  },
  {
    id: "rev-04",
    tag: "Segurança no Processo",
    quote:
      "Encontrei um espaço ético e humano onde respeito meu próprio ritmo enquanto construo mudanças reais na minha rotina e nas minhas relações.",
    authorLabel: "Avaliação verificada • Google 5.0 ★",
  },
];
