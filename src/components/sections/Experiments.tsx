"use client";

import { experiments } from "@/content/media";
import { showPlaceholders } from "@/content/site";
import type { AspectRatio } from "@/content/types";
import { SectionHead } from "@/components/ui/SectionHead";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PreviewVideo } from "@/components/media/PreviewVideo";
import { hasVideo } from "@/components/media/sources";

const aspectClass: Record<AspectRatio, string> = {
  "16/9": "aspect-video",
  "9/16": "aspect-[9/16]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "21/9": "aspect-[21/9]",
};

export function Experiments() {
  const items = experiments.filter((e) => showPlaceholders || e.status === "published");
  if (!items.length) return null;

  return (
    <section id="experiments" aria-labelledby="experiments-title" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHead id="experiments" lines={["Always", "in motion."]} titleId="experiments-title" />
          <p className="max-w-sm text-mute md:pb-3">
            Personal practice and learning, not client work. This is where I try new techniques before using them on real projects.
          </p>
        </div>

        <ul className="mt-14 columns-1 gap-6 sm:columns-2 md:mt-20 lg:columns-3">
          {items.map((e, i) => (
            <li key={e.id} className="mb-10 break-inside-avoid">
              <div className={`relative overflow-hidden bg-ink-2 ${aspectClass[e.aspect]}`}>
                {e.loop && hasVideo(e.loop) ? (
                  <PreviewVideo media={e.loop} mode="inview" className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <MediaFrame label={e.type} path={`/public/media/experiments/${e.id}.mp4`} tone={i + 2} compact />
                )}
                <span className="absolute left-3 top-3 border border-paper/30 bg-ink/70 px-2 py-0.5 text-xs text-paper">
                  {e.status === "placeholder" ? "Sample slot" : "Personal practice"}
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-bold uppercase leading-none tracking-tight text-paper">{e.title}</h3>
                <p className="shrink-0 text-xs text-mute">{e.software.join(", ")}</p>
              </div>
              <p className="mt-1.5 text-sm text-mute">{e.type}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
