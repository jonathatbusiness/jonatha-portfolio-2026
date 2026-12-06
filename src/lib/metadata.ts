import type { Metadata } from "next";
import type { Locale } from "./content";

export const siteUrl = "https://jonatha-teixeira-portfolio.vercel.app";

const routeMetadata: Record<Locale, Record<string, { title: string; description: string }>> = {
  en: {
    "/": {
      title: "Jonatha Teixeira — Business Analyst & Digital Transformation",
      description: "Business Analyst focused on digital transformation, change enablement, enterprise systems adoption and process improvement. Explore my experience and projects.",
    },
    "/about": {
      title: "About Jonatha Teixeira — Business Analyst",
      description: "Professional background in business analysis, SAP-related change enablement, stakeholder alignment, delivery coordination and process improvement.",
    },
    "/work": {
      title: "Portfolio & Case Studies — Jonatha Teixeira",
      description: "Explore case studies in digital products, corporate learning, technology adoption and visual communication by Jonatha Teixeira.",
    },
    "/contact": {
      title: "Contact Jonatha Teixeira — Business Analyst",
      description: "Get in touch about professional opportunities in business analysis, digital transformation, enterprise systems adoption and process improvement.",
    },
  },
  "pt-br": {
    "/": {
      title: "Jonatha Teixeira — Analista de Negócios e Transformação Digital",
      description: "Analista de Negócios com atuação em transformação digital, gestão de mudanças, adoção de sistemas corporativos e melhoria de processos.",
    },
    "/about": {
      title: "Sobre Jonatha Teixeira — Analista de Negócios",
      description: "Trajetória em análise de negócios, capacitação para sistemas SAP, alinhamento de stakeholders, coordenação de entregas e melhoria de processos.",
    },
    "/work": {
      title: "Portfólio e Estudos de Caso — Jonatha Teixeira",
      description: "Explore estudos de caso de produtos digitais, aprendizagem corporativa, adoção de tecnologia e comunicação visual de Jonatha Teixeira.",
    },
    "/contact": {
      title: "Contato — Jonatha Teixeira, Analista de Negócios",
      description: "Entre em contato sobre oportunidades em análise de negócios, transformação digital, adoção de sistemas corporativos e melhoria de processos.",
    },
  },
};

export function getRouteMetadata(locale: Locale, path: string): Metadata {
  const localizedPath = locale === "pt-br" ? `/pt-br${path === "/" ? "" : path}` : path;
  const alternatePath = locale === "pt-br" ? path : `/pt-br${path === "/" ? "" : path}`;
  const copy = routeMetadata[locale][path];
  const imageAlt = locale === "pt-br" ? "Jonatha Teixeira — Analista de Negócios" : "Jonatha Teixeira — Business Analyst";

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: localizedPath,
      languages: { en: locale === "en" ? localizedPath : alternatePath, "pt-BR": locale === "pt-br" ? localizedPath : alternatePath, "x-default": locale === "en" ? localizedPath : alternatePath },
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: localizedPath,
      siteName: "Jonatha Teixeira Portfolio",
      locale: locale === "pt-br" ? "pt_BR" : "en_GB",
      alternateLocale: [locale === "pt-br" ? "en_GB" : "pt_BR"],
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description, images: ["/og-image.png"] },
  };
}

export function getProjectMetadata(locale: Locale, slug: string, title: string, description: string, image: string): Metadata {
  const path = `/work/${slug}`;
  const localizedPath = locale === "pt-br" ? `/pt-br${path}` : path;
  const alternatePath = locale === "pt-br" ? path : `/pt-br${path}`;
  return {
    title,
    description,
    alternates: { canonical: localizedPath, languages: { en: locale === "en" ? localizedPath : alternatePath, "pt-BR": locale === "pt-br" ? localizedPath : alternatePath, "x-default": locale === "en" ? localizedPath : alternatePath } },
    openGraph: { title, description, url: localizedPath, siteName: "Jonatha Teixeira Portfolio", locale: locale === "pt-br" ? "pt_BR" : "en_GB", alternateLocale: [locale === "pt-br" ? "en_GB" : "pt_BR"], type: "article", images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
