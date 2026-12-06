import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { ProjectView } from "@/components/site/views";
import { getProjectMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return content.en.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ slug: string }> }>): Promise<Metadata> {
  const { slug } = await params;
  const project = content.en.projects.find((item) => item.slug === slug);

  if (!project) return {};

  const title = project.seo?.title ?? project.title;
  const description = project.seo?.description ?? project.summary;
  const image = project.coverImage ?? "/og-image.png";

  return getProjectMetadata("en", slug, title, description, image);
}

export default async function ProjectPage({ params }: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const project = content.en.projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return <ProjectView locale="en" slug={slug} />;
}
