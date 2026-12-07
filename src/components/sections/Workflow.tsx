"use client";

import { useRef, useState } from "react";
import { workflow } from "@/content/media";
import { sectionStart } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { toTimecode } from "@/lib/timecode";
import { SectionHead } from "@/components/ui/SectionHead";

const STAGE_SECONDS = 16 / workflow.length;

/**
 * Six stages laid out as clips on a timeline. On large screens the section
 * pins and the timeline slides past as you scroll while the playhead travels
 * along it; elsewhere it's a vertical track with the same playhead.
 */
export function Workflow() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const total = workflow.length;
      const setFromProgress = (p: number) => setCurrent(Math.min(total - 1, Math.floor(p * total * 0.999)));

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 80;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance() + window.innerHeight * 0.6}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => setFromProgress(self.progress),
          },
        });
        tl.to(el, { x: () => -distance() }, 0).fromTo(".js-head", { left: "0%" }, { left: "100%" }, 0).fromTo(".js-fill", { scaleX: 0 }, { scaleX: 1 }, 0);
      });

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: ".js-vtrack",
          start: "top 60%",
          end: "bottom 60%",
          scrub: true,
          onUpdate: (self) => {
            setFromProgress(self.progress);
            gsap.set(".js-vfill", { scaleY: self.progress });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="workflow" aria-labelledby="workflow-title" className="relative overflow-hidden py-28 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="px-5 md:px-10">
        <SectionHead id="workflow" lines={["From idea", "to final frame."]} titleId="workflow-title" maxRem={7} className="mx-auto max-w-[1500px]" />
      </div>

      {/* Desktop: horizontal sequence */}
      <div className="mt-14 hidden overflow-x-auto motion-safe:overflow-visible lg:block">
        <div ref={track} className="relative w-max px-10 pr-[30vw]">
          {/* ruler */}
          <div
            aria-hidden
            className="mb-5 h-3 border-b border-line [background:repeating-linear-gradient(90deg,#3a3a3a_0_1px,transparent_1px_24px)_bottom/100%_6px_no-repeat,repeating-linear-gradient(90deg,#5a5a5a_0_1px,transparent_1px_120px)_bottom/100%_12px_no-repeat]"
          />
          <ol className="relative flex">
            {workflow.map((s, i) => {
              const on = i <= current;
              return (
                <li key={s.title} className="@container relative w-[34vw] max-w-[540px] shrink-0 pr-4">
                  <p className="tc mb-3 text-xs text-mute">{toTimecode(sectionStart("workflow") + i * STAGE_SECONDS)}</p>
                  <div
                    className={`border-l-2 p-6 transition-colors duration-500 ${
                      i === current ? "border-signal bg-signal/10" : on ? "border-paper/50 bg-ink-2" : "border-line bg-ink-2/60"
                    }`}
                  >
                    <p className={`font-display text-sm font-bold ${i === current ? "text-signal" : "text-mute"}`}>
                      Stage {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-display text-[min(3.75rem,7.2cqi)] font-extrabold uppercase leading-none tracking-tight text-paper">
                      {s.title}
                    </h3>
                    <p className="mt-5 max-w-[34ch] text-mute">{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          {/* playhead track */}
          <div className="absolute inset-x-10 bottom-[-28px] right-[30vw] h-[3px] bg-line">
            <div className="js-fill absolute inset-0 origin-left scale-x-0 bg-signal" />
            <div className="js-head absolute -top-[9px] h-[21px] w-[3px] -translate-x-1/2 bg-signal" aria-hidden>
              <span className="absolute -left-[5px] -top-[7px] h-0 w-0 border-x-[6.5px] border-t-[8px] border-x-transparent border-t-signal" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: vertical sequence */}
      <ol className="js-vtrack relative mx-5 mt-14 space-y-10 pl-8 md:mx-10 lg:hidden">
        <span className="absolute bottom-0 left-0 top-0 w-[3px] bg-line" aria-hidden>
          <span className="js-vfill absolute inset-0 origin-top bg-signal motion-reduce:scale-y-100 motion-safe:scale-y-0" />
        </span>
        {workflow.map((s, i) => (
          <li key={s.title} className="@container">
            <p className="tc text-xs text-mute">{toTimecode(sectionStart("workflow") + i * STAGE_SECONDS)}</p>
            <p className={`mt-2 font-display text-sm font-bold ${i === current ? "text-signal" : "text-mute"}`}>
              Stage {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-1 font-display text-[min(2.5rem,8.4cqi)] font-extrabold uppercase leading-none tracking-tight text-paper">{s.title}</h3>
            <p className="mt-3 max-w-[46ch] text-mute">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
