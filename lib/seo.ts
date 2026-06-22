import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";
import { specialties } from "@/lib/data";

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Clínica Vitalis — Saúde Integrada em São Paulo",
    template: "%s | Clínica Vitalis"
  },
  description:
    "Agende sua consulta na Clínica Vitalis. Atendimento médico humanizado, especialidades integradas, estrutura moderna e localização de fácil acesso em São Paulo.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Clínica Vitalis — Saúde Integrada",
    description:
      "Atendimento médico claro, humano e especializado. Agendamento por WhatsApp, telefone ou formulário.",
    url: siteConfig.url,
    siteName: siteConfig.fullName,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Equipe médica em ambiente moderno e acolhedor"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Clínica Vitalis — Saúde Integrada",
    description:
      "Especialistas, estrutura moderna e atendimento humanizado para cuidar da sua saúde com clareza."
  },
  robots: {
    index: true,
    follow: true
  },
  keywords: [
    "clínica médica em São Paulo",
    "clínica de saúde integrada",
    "agendar consulta médica",
    "especialidades médicas",
    "clínica com atendimento humanizado"
  ]
};

export function medicalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: siteConfig.fullName,
    url: siteConfig.url,
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "$$",
    description: siteConfig.description,
    medicalSpecialty: specialties.map((specialty) => specialty.title),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. das Acácias, 1240",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR"
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "19:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "13:00"
      }
    ],
    areaServed: "São Paulo",
    hasMap: siteConfig.googleMapsHref
  };
}
