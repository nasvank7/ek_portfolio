"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const ITEMS = ["Video editing", "Motion graphics", "Visual storytelling", "Content creation", "Creative design"];

/** Endless type strip. Scrolling speeds it up and flips its direction with the scroll. */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(".js-track", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        let dir = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            if (Math.abs(v) > 20) dir = v > 0 ? 1 : -1;
            const boost = Math.min(Math.abs(v) / 260, 6);
            gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
          },
          onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        });
        return () => {
          st.kill();
          loop.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const row = (copy: number) =>
    ITEMS.map((item, i) => (
      <span key={`${copy}-${item}`} className="flex shrink-0 items-center">
        <span className={`display px-[0.35em] text-[clamp(3.5rem,11vw,12rem)] ${i % 2 ? "text-outline" : "text-paper"}`}>
          {item}
        </span>
        <span className="h-[0.18em] w-[0.18em] shrink-0 rounded-full bg-signal text-[clamp(3.5rem,11vw,12rem)]" />
      </span>
    ));

  return (
    <div ref={root} className="relative overflow-hidden border-y border-line py-6 md:py-10" aria-hidden="true">
      <div className="js-track flex w-max">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
