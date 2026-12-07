"use client";

import { useRef } from "react";
import { showreel } from "@/content/media";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { SectionHead } from "@/components/ui/SectionHead";
import { VideoPlayer } from "@/components/media/VideoPlayer";

export function Showreel() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // The player opens from a letterbox slit to full frame as it scrolls in.
        gsap.fromTo(
          ".js-frame",
          { clipPath: "inset(18% 8% 18% 8%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: ".js-frame", start: "top 95%", end: "top 25%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="showreel" aria-labelledby="showreel-title" className="relative py-28 md:py-40">
      <div className="px-5 md:px-10">
        <SectionHead id="showreel" lines={["My creativity", "in motion."]} titleId="showreel-title" className="mx-auto max-w-[1500px]" />
      </div>

      <div className="js-frame relative mt-14 md:mt-20">
        {/* film perforations */}
        <div aria-hidden className="sprockets h-4 w-full opacity-80" />
        <div className="bg-ink-2 px-0 py-2 md:px-4">
          <VideoPlayer
            media={showreel.full}
            title={showreel.title}
            expectedPath="/public/media/showreel.mp4"
            className="aspect-video w-full md:aspect-[2.39/1]"
          />
        </div>
        <div aria-hidden className="sprockets h-4 w-full opacity-80" />
      </div>

      <div className="mx-auto mt-10 max-w-[1500px] px-5 md:px-10">
        <p className="mb-4 text-sm text-mute">In this reel</p>
        <ul className="flex flex-wrap gap-2">
          {showreel.highlights.map((h) => (
            <li key={h} className="border border-line px-3 py-1.5 text-sm text-paper">
              {h}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
