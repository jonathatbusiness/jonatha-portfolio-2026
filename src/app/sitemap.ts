import type { MetadataRoute } from "next";
import { content } from "@/lib/content";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about", "/work", "/contact"];
  const pages = [
    ...routes.flatMap((path) => [
      { path, locale: "en" as const, alternate: `/pt-br${path === "/" ? "" : path}` },
      { path: `/pt-br${path === "/" ? "" : path}`, locale: "pt-br" as const, alternate: path },
    ]),
    { path: "/es/work", locale: "es" as const, alternate: "/work" },
    ...content.en.projects.flatMap((project) => [
      { path: `/work/${project.slug}`, locale: "en" as const, alternate: `/pt-br/work/${project.slug}` },
      { path: `/pt-br/work/${project.slug}`, locale: "pt-br" as const, alternate: `/work/${project.slug}` },
      { path: `/es/work/${project.slug}`, locale: "es" as const, alternate: `/work/${project.slug}` },
    ]),
  ];

  return pages.map(({ path, locale, alternate }) => ({
    url: `${siteUrl}${path}`,
    alternates: { languages: { en: `${siteUrl}${locale === "en" ? path : alternate}`, "pt-BR": `${siteUrl}${locale === "pt-br" ? path : alternate}` } },
  }));
}
