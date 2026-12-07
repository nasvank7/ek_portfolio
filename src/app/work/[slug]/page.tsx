import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { showPlaceholders } from "@/content/site";
import { ProjectDetail } from "@/components/sections/ProjectDetail";

const visible = () => projects.filter((p) => showPlaceholders || p.status === "published");

export function generateStaticParams() {
  return visible().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = visible().find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, images: project.video?.poster ? [project.video.poster] : undefined },
    robots: project.status === "placeholder" ? { index: false, follow: true } : undefined,
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const list = visible();
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const next = list[(index + 1) % list.length];
  return <ProjectDetail project={list[index]} next={next} />;
}
