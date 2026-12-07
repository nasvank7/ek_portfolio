"use client";

import { useRef } from "react";
import { journey } from "@/content/media";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { SectionHead } from "@/components/ui/SectionHead";

const ORDER = { done: 0, now: 1, next: 2 } as const;
const STATE_LABEL = { done: "Done", now: "Now", next: "Next" } as const;

export function Journey() {
  const root = useRef<HTMLElement>(null);
  const entries = [...journey].sort((a, b) => ORDER[a.state] - ORDER[b.state]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".js-path",
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: ".js-list", start: "top 70%", end: "bottom 60%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>(".js-node").forEach((n) => {
          gsap.fromTo(
            n,
            { scale: 0 },
            { scale: 1, duration: 0.6, ease: "back.out(3)", scrollTrigger: { trigger: n, start: "top 62%", once: true } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="journey" aria-labelledby="journey-title" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[1fr_1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead id="journey" lines={["The journey", "is just", "beginning."]} titleId="journey-title" />
          <p className="mt-8 max-w-md text-mute">
            Where I am now and where I’m heading. This timeline grows as I do.
          </p>
        </div>

        <ol className="js-list relative pl-12 md:pl-16">
          <svg className="absolute bottom-2 left-[7px] top-2 h-[calc(100%-1rem)] w-4 md:left-[11px]" viewBox="0 0 16 100" preserveAspectRatio="none" aria-hidden>
            <path d="M8 0 V100" stroke="#292929" strokeWidth="2" />
            <path
              d="M8 0 V100"
              className="js-path stroke-signal"
              strokeWidth="2"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="0"
            />
          </svg>
          {entries.map((e) => (
            <li key={e.id} className="relative pb-14 last:pb-0">
              <span
                className={`js-node absolute -left-12 top-1.5 h-4 w-4 md:-left-16 md:h-5 md:w-5 ${
                  e.state === "next" ? "border-2 border-signal bg-ink" : "bg-signal"
                } ${e.state === "now" ? "rounded-full" : "rotate-45"}`}
                aria-hidden
              />
              <p className="flex items-center gap-3 text-sm">
                <span className={e.state === "next" ? "text-mute" : "text-signal"}>{STATE_LABEL[e.state]}</span>
                {e.when && <span className="tc text-mute">{e.when}</span>}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-[1.02] tracking-tight text-paper md:text-3xl">
                {e.title}
              </h3>
              <p className="mt-3 max-w-[50ch] text-mute">{e.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
