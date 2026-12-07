"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/content/types";
import { categoryLabel } from "@/content/projects";
import { toDuration } from "@/lib/timecode";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PreviewVideo } from "@/components/media/PreviewVideo";
import { hasVideo } from "@/components/media/sources";

const kindLabel: Record<Project["kind"], string> = {
  client: "Client project",
  personal: "Personal project",
  training: "Training project",
};

export function ProjectCard({ project, index, feature = false }: { project: Project; index: number; feature?: boolean }) {
  const [active, setActive] = useState(false);
  const placeholder = project.status === "placeholder";
  const preview = project.preview ?? project.video;
  const vertical = project.aspect === "9/16" || project.aspect === "4/5";

  return (
    <article
      className="group relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
      onPointerLeave={() => setActive(false)}
    >
      <Link
        href={`/work/${project.slug}`}
        className="block focus-visible:outline-offset-4"
        data-cursor={placeholder ? "View" : "Play"}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        // Touch: the first tap plays the preview, the second opens the project.
        onClick={(e) => {
          if (window.matchMedia("(hover: none)").matches && preview && hasVideo(preview) && !active) {
            e.preventDefault();
            setActive(true);
          }
        }}
      >
        <div
          className={`relative overflow-hidden bg-ink-2 transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(0_0_0_0)] group-hover:[clip-path:inset(2.5%_2.5%_2.5%_2.5%)] ${
            feature ? "aspect-[16/10] md:aspect-[21/10]" : vertical ? "aspect-[4/5]" : "aspect-[16/10]"
          }`}
        >
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
            {project.video?.poster || project.preview?.poster ? (
              <Image
                src={(project.preview?.poster ?? project.video?.poster)!}
                alt=""
                fill
                sizes={feature ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                className="object-cover"
              />
            ) : (
              <MediaFrame label={project.title} path={`/public/media/work/${project.slug}/`} tone={index} compact={!feature} />
            )}
            {preview && hasVideo(preview) && (
              <PreviewVideo
                media={preview}
                active={active}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}
              />
            )}
          </div>

          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {placeholder && <span className="bg-paper px-2 py-1 text-xs font-medium text-ink">Sample slot</span>}
            <span className="bg-ink/80 px-2 py-1 text-xs text-paper">{kindLabel[project.kind]}</span>
          </div>
          <span className="tc absolute bottom-4 right-4 bg-ink/80 px-2 py-1 text-xs text-paper">
            {toDuration(project.duration)}
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight text-paper md:text-[2rem]">
              <span className="relative inline-block overflow-hidden align-bottom">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                  {project.title}
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 block translate-y-full text-signal transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0"
                >
                  {project.title}
                </span>
              </span>
            </h3>
            <p className="mt-3 max-w-[48ch] text-mute">{project.summary}</p>
          </div>
          <p className="text-sm text-mute sm:shrink-0 sm:pt-1 sm:text-right">{project.categories.map(categoryLabel).join(", ")}</p>
        </div>
      </Link>
    </article>
  );
}
