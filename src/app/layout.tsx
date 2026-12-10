import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site-data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://psi-jamilly-marcondes.vercel.app"),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  keywords: [
    "Jamilly Marcondes Emiliano",
    "Psicóloga Clínica Tubarão SC",
    "Terapia Cognitivo-Comportamental Tubarão",
    "TCC Tubarão SC",
    "Psicóloga CRP 12/27720",
    "Terapia Infantil Tubarão SC",
    "Psicoterapia On-line",
    "Neuropsicologia Tubarão",
    "Clínica Vanessa Berti Tubarão",
  ],
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "pt_BR",
    siteName: `${SITE_CONFIG.professionalName} • ${SITE_CONFIG.role}`,
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1200,
        height: 630,
        alt: "Consultório de Psicologia Clínica de Jamilly Marcondes Emiliano em Tubarão - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Physician", "MedicalBusiness", "LocalBusiness"],
  name: `${SITE_CONFIG.professionalName} — ${SITE_CONFIG.role}`,
  description: SITE_CONFIG.description,
  image: "/images/hero-desktop.jpg",
  telephone: SITE_CONFIG.phoneInternational,
  medicalSpecialty: [
    "Cognitive Behavioral Therapy",
    "Clinical Psychology",
    "Neuropsychology",
    "Child and Adolescent Psychology",
  ],
  identifier: SITE_CONFIG.crp,
  sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.linkedinUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE_CONFIG.address.clinic} – ${SITE_CONFIG.address.region}`,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.state,
    addressCountry: "BR",
  },
  areaServed: [
    {
      "@type": "City",
      name: "Tubarão - SC",
    },
    {
      "@type": "Country",
      name: "Brasil (Atendimento On-line)",
    },
    {
      "@type": "Place",
      name: "Exterior (Atendimento On-line)",
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "18:00",
      closes: "22:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE_CONFIG.googleRating,
    reviewCount: String(SITE_CONFIG.googleReviewCount),
    bestRating: "5",
    worstRating: "1",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="bg-[#111916] text-[#182420] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
