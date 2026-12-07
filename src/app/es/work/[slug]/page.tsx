import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { ProjectView } from "@/components/site/views";
import { getProjectMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return content.es.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ slug: string }> }>): Promise<Metadata> {
  const { slug } = await params;
  const project = content.es.projects.find((item) => item.slug === slug);
  if (!project) return {};
  return getProjectMetadata("es", slug, project.seo?.title ?? project.title, project.seo?.description ?? project.summary, project.coverImage ?? "/og-image.png");
}

export default async function ProjectEsPage({ params }: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  if (!content.es.projects.some((project) => project.slug === slug)) notFound();
  return <ProjectView locale="es" slug={slug} />;
}
