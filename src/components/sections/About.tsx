"use client";

import Image from "next/image";
import { useRef } from "react";
import { person } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { SectionHead } from "@/components/ui/SectionHead";
import { MediaFrame } from "@/components/media/MediaFrame";

export function About() {
  const root = useRef<HTMLElement>(null);
  const [lead, ...rest] = person.about;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Portrait: wipes open from the bottom, then drifts against the scroll.
        gsap.fromTo(
          ".js-portrait",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: ".js-portrait", start: "top 80%", once: true },
          },
        );
        gsap.fromTo(
          ".js-portrait-inner",
          { yPercent: -8, scale: 1.15 },
          {
            yPercent: 8,
            scale: 1.05,
            ease: "none",
            scrollTrigger: { trigger: ".js-portrait", start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.fromTo(
          ".js-halftone",
          { yPercent: 12 },
          { yPercent: -12, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
        // Lead paragraph lights up word by word as it's read.
        gsap.fromTo(
          ".js-word",
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: ".js-lead", start: "top 78%", end: "bottom 45%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-14 md:grid-cols-12 md:gap-10">
        <div className="relative md:col-span-5 md:pt-40">
          <div aria-hidden className="js-halftone halftone absolute -left-6 top-24 h-[70%] w-[85%] md:-left-10 md:top-56" />
          <figure className="js-portrait relative aspect-[4/5] overflow-hidden bg-ink-2">
            <div className="js-portrait-inner absolute inset-0">
              {person.portrait ? (
                <Image
                  src={person.portrait}
                  alt={`Portrait of ${person.name}`}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover grayscale contrast-125"
                />
              ) : (
                <MediaFrame label="Portrait of Sreeraj" path="/public/images/sreeraj.jpg" tone={1} />
              )}
            </div>
            <figcaption className="tc absolute bottom-3 left-3 bg-ink/80 px-2 py-1 text-[0.7rem] text-mute">
              {person.name}, {person.location}
            </figcaption>
          </figure>
        </div>

        <div className="md:col-span-7 md:pl-6">
          <SectionHead id="about" lines={["Behind", "the edit."]} titleId="about-title" />

          <p className="js-lead mt-12 max-w-[34ch] font-display text-[clamp(1.5rem,2.6vw,2.4rem)] font-semibold leading-[1.18] tracking-tight text-paper">
            {lead.split(" ").map((w, i) => (
              <span key={i} className="js-word">
                {w}{" "}
              </span>
            ))}
          </p>

          <div className="mt-10 max-w-[60ch] space-y-5 text-mute">
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-14 max-w-2xl border-t border-line" aria-label="Highlights">
            {person.highlights.map((h) => (
              <li key={h} className="flex items-center gap-4 border-b border-line py-4 text-paper">
                <span aria-hidden className="h-2.5 w-2.5 shrink-0 rotate-45 bg-signal" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
