"use client";

import { Play } from "lucide-react";
import { useEffect, useRef } from "react";
import { showreel } from "@/content/media";
import { person } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { toTimecode } from "@/lib/timecode";
import { fitFontSize } from "@/lib/fit";
import { useExperience } from "@/components/providers/Experience";
import { Magnetic } from "@/components/ui/Magnetic";
import { PreviewVideo } from "@/components/media/PreviewVideo";
import { hasVideo } from "@/components/media/sources";

export function Hero() {
  const { introDone, openShowreel, scrollTo } = useExperience();
  const root = useRef<HTMLElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const revealed = useRef(false);

  // Set hidden start states before paint; the reveal waits for the intro.
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.set(".js-line", { yPercent: 110 });
      gsap.set(".js-fade", { autoAlpha: 0, y: 14 });
      gsap.set(".js-guide", { scale: 1.06, autoAlpha: 0 });
      gsap.set(".js-ring", { scale: 0.4, autoAlpha: 0, rotate: -60 });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!introDone || revealed.current) return;
      revealed.current = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ delay: 0.25 });
      tl.to(".js-guide", { scale: 1, autoAlpha: 1, duration: 1.2, ease: "expo.out", stagger: 0.08 })
        .to(".js-line", { yPercent: 0, duration: 1.15, ease: "expo.out", stagger: 0.085 }, 0.1)
        .to(".js-ring", { scale: 1, autoAlpha: 1, rotate: 0, duration: 1.2, ease: "expo.out" }, 0.55)
        .to(".js-fade", { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 }, 0.7);
    },
    { scope: root, dependencies: [introDone] },
  );

  // Pointer parallax: the headline lines drift at different depths, guides counter-move.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>(".js-depth");
        const movers = layers.map((el) => ({
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
          d: Number(el.dataset.depth ?? 1),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * 22 * m.d);
            m.y(ny * 14 * m.d);
          });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });

      // Scroll: the monitor recedes as the next section arrives.
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".js-monitor", {
          scale: 0.94,
          autoAlpha: 0.35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Running record timecode in the monitor corner.
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = () => {
      if (tcRef.current) tcRef.current.textContent = toTimecode((performance.now() - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const loop = hasVideo(showreel.loop);

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div className="js-monitor absolute inset-0">
        {/* Background: showreel loop when available, otherwise a quiet lit frame */}
        {loop ? (
          <>
            <PreviewVideo media={showreel.loop} mode="inview" className="absolute inset-0 h-full w-full object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink" />
          </>
        ) : (
          <div aria-hidden className="absolute inset-0">
            <div className="js-depth absolute -right-[10vw] top-[8vh] h-[70vh] w-[70vh] rounded-full bg-signal/25 blur-[120px]" data-depth="-2" />
            <div className="halftone absolute inset-0 [mask-image:radial-gradient(70%_60%_at_70%_40%,#000,transparent)]" />
          </div>
        )}

        {/* Program-monitor guides: action-safe and title-safe frames, centre cross */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="js-guide js-depth absolute inset-[3.5%] border border-paper/[0.07]" data-depth="-0.4" />
          <div className="js-guide js-depth absolute inset-[7%] hidden border border-dashed border-paper/[0.06] md:block" data-depth="-0.7" />
          <div className="js-guide absolute left-1/2 top-1/2 h-6 w-px -translate-x-1/2 -translate-y-1/2 bg-paper/20" />
          <div className="js-guide absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 bg-paper/20" />
        </div>
      </div>

      {/* Monitor readouts */}
      <div className="js-fade pointer-events-none absolute inset-x-[3.5%] top-[calc(3.5%+4.25rem)] hidden items-center justify-between px-4 md:flex">
        <span className="tc text-xs text-mute">Program: Sreeraj_EK_Portfolio</span>
        <span className="tc flex items-center gap-2 text-xs text-paper">
          <span className="rec-dot h-2 w-2 rounded-full bg-signal" aria-hidden />
          <span ref={tcRef} aria-hidden>
            00:00:00:00
          </span>
        </span>
      </div>

      <div className="@container relative z-10 flex flex-1 flex-col justify-end px-5 pb-16 pt-32 md:px-[calc(3.5%+2rem)] md:pb-[calc(3.5%+5rem)]">
        <h1
          className="display text-paper [font-size:var(--fs-sm)] md:[font-size:var(--fs-md)]"
          style={
            {
              "--fs-sm": fitFontSize(person.headline, 10, 0.6, 1.4, 1),
              "--fs-md": fitFontSize(person.headline, 10, 1.1, 2, 0.86),
            } as React.CSSProperties
          }
        >
          <span className="sr-only">
            {person.name}, {person.role}. {person.headline.join(" ")}
          </span>
          <span aria-hidden className="block">
            {person.headline.map((line, i) => (
              <span
                key={line}
                className={`js-depth line-mask ${i % 2 === 1 ? "pl-[0.6em] md:pl-[1.1em]" : ""}`}
                data-depth={(i + 1) * 0.35}
              >
                <span className="js-line">{line}</span>
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-xl">
            <p className="js-fade font-display text-2xl font-bold uppercase tracking-tight text-paper md:text-3xl">
              {person.name}
            </p>
            <p className="js-fade mt-1 text-sm text-signal md:text-base">{person.role}</p>
            <p className="js-fade mt-5 text-lg leading-snug text-paper md:text-xl">{person.tagline}</p>
            <p className="js-fade mt-3 max-w-md text-mute">{person.intro}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 md:justify-end">
            <Magnetic className="js-fade">
              <button
                type="button"
                onClick={openShowreel}
                className="group inline-flex items-center gap-3 bg-signal px-6 py-4 text-base font-medium text-ink transition-colors hover:bg-paper"
              >
                <Play className="h-4 w-4" fill="currentColor" />
                Watch my showreel
              </button>
            </Magnetic>
            <Magnetic className="js-fade">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("work");
                }}
                className="inline-flex items-center border border-paper/30 px-6 py-4 text-base text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                Explore my work
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Rotating play ring, anchored to the headline's right edge */}
      <div className="js-ring absolute right-5 top-[14%] z-10 md:right-[calc(3.5%+2rem)] md:top-[24%]">
        <Magnetic strength={0.25}>
          <button
            type="button"
            onClick={openShowreel}
            data-cursor="Play"
            aria-label="Play showreel"
            className="group relative flex h-28 w-28 items-center justify-center md:h-40 md:w-40"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none" aria-hidden>
              <defs>
                <path id="ring" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
              </defs>
              <text className="fill-paper tc" fontSize="8.4" letterSpacing="2.2">
                <textPath href="#ring">Play showreel • Play showreel • </textPath>
              </text>
            </svg>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-signal text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125 md:h-16 md:w-16">
              <Play className="ml-0.5 h-5 w-5 md:h-6 md:w-6" fill="currentColor" />
            </span>
          </button>
        </Magnetic>
      </div>

      {/* Scroll indicator: a playhead travelling down a short ruler */}
      <div className="js-fade absolute bottom-6 left-5 z-10 flex items-center gap-3 md:bottom-[calc(3.5%+1.25rem)] md:left-[calc(3.5%+2rem)]" aria-hidden>
        <span className="relative block h-10 w-px overflow-hidden bg-paper/20">
          <span className="absolute left-0 top-0 h-3 w-px animate-[scrollhint_1.8s_cubic-bezier(0.76,0,0.24,1)_infinite] bg-signal motion-reduce:animate-none" />
        </span>
        <span className="text-xs text-mute">Scroll</span>
      </div>
    </section>
  );
}
