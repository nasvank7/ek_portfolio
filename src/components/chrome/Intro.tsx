"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { toTimecode } from "@/lib/timecode";
import { displayUnits } from "@/lib/fit";
import { useExperience } from "@/components/providers/Experience";

const SEEN_KEY = "se:intro-seen";
const WORDS = ["Cut.", "Create.", "Connect."];

/**
 * Opening title sequence: timecode roll, three hard cuts, then the initials
 * masked in and expanded into the full name. Plays once per browser session,
 * can be skipped with the button or Esc, and collapses to a short fade for
 * reduced-motion visitors.
 */
export function Intro() {
  const { setIntroDone, lenis } = useExperience();
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Hold the page still while the intro runs.
  useEffect(() => {
    if (show) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [show, lenis]);

  useGSAP(
    () => {
      const finish = () => {
        sessionStorage.setItem(SEEN_KEY, "1");
        setShow(false);
      };

      // Skip on repeat visits in this session, and when arriving at a deep link like /#work.
      if (sessionStorage.getItem(SEEN_KEY) || window.location.hash) {
        setIntroDone(true);
        setShow(false);
        return;
      }

      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.scrollTo(0, 0);

      const q = gsap.utils.selector(root);
      const tcEl = q(".js-tc")[0] as HTMLElement;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduce) {
        const tl = gsap.timeline({ onComplete: finish });
        tl.set(q(".js-name"), { autoAlpha: 1 })
          .set(q(".js-expand"), { width: "auto" })
          .to({}, { duration: 0.8 })
          .addLabel("exit")
          .call(() => setIntroDone(true))
          .to(root.current, { autoAlpha: 0, duration: 0.4 });
        tlRef.current = tl;
        return;
      }

      const clock = { t: 0 };
      const tl = gsap.timeline({ onComplete: finish, defaults: { ease: "expo.inOut" } });

      // 1 — timecode roll and playhead
      tl.to(clock, {
        t: 4.2,
        duration: 3.4,
        ease: "power1.inOut",
        onUpdate: () => {
          tcEl.textContent = toTimecode(clock.t);
        },
      })
        .fromTo(q(".js-playhead"), { scaleX: 0 }, { scaleX: 1, duration: 3.4, ease: "power1.inOut" }, 0)

        // 2 — three hard cuts (no easing: these are cuts, not fades)
        .addLabel("words", 0.55);

      WORDS.forEach((_, i) => {
        const at = 0.55 + i * 0.3;
        tl.set(q(`.js-word-${i}`), { autoAlpha: 1 }, at).set(q(`.js-word-${i}`), { autoAlpha: 0 }, at + 0.3);
      });

      // 3 — initials masked in, with an orange wipe crossing the frame
      tl.addLabel("se", 0.55 + WORDS.length * 0.3)
        .set(q(".js-name"), { autoAlpha: 1 }, "se")
        .fromTo(q(".js-name"), { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7 }, "se")
        .fromTo(q(".js-wipe"), { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.35, ease: "power3.in" }, "se")
        .to(q(".js-wipe"), { scaleX: 0, transformOrigin: "right center", duration: 0.35, ease: "power3.out" }, "se+=0.35")

        // 4 — SE opens out into SREERAJ EK
        .to(q(".js-expand"), { width: "auto", duration: 0.85 }, "se+=0.85")
        .fromTo(q(".js-scale"), { scale: 2.1 }, { scale: 1, duration: 0.85 }, "se+=0.85")
        .fromTo(q(".js-role"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, "se+=1.45")

        // 5 — letterbox closes onto the homepage
        .addLabel("exit", "+=0.35")
        .call(() => setIntroDone(true), undefined, "exit")
        .to(q(".js-content"), { autoAlpha: 0, duration: 0.25, ease: "none" }, "exit")
        .to(root.current, { clipPath: "inset(50% 0% 50% 0%)", duration: 0.8 }, "exit");

      tlRef.current = tl;
    },
    { scope: root },
  );

  const skip = () => {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.time() < (tl.labels.exit ?? 0)) tl.play("exit");
  };

  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  if (!show) return null;

  return (
    <div
      ref={root}
      className="intro fixed inset-0 z-[150] flex items-center justify-center overflow-hidden bg-black"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-label="Opening titles"
      role="presentation"
    >
      <noscript>
        <style>{`.intro{display:none!important}`}</style>
      </noscript>
      <div className="js-content absolute inset-0 flex items-center justify-center">
        {/* Hard-cut words */}
        {WORDS.map((w, i) => (
          <p
            key={w}
            className={`js-word-${i} display invisible absolute text-[17vw] text-paper md:text-[13vw]`}
            aria-hidden="true"
          >
            {w}
          </p>
        ))}

        {/* Initials → full name */}
        <div className="js-scale relative flex flex-col items-center">
          <h1 className="js-name display invisible whitespace-nowrap leading-none text-paper" style={{ fontSize: `${(86 / displayUnits("SREERAJ EK")).toFixed(2)}vw` }}>
            <span>S</span>
            <span className="js-expand inline-block w-0 overflow-hidden align-bottom">REERAJ&nbsp;</span>
            <span>E</span>
            <span className="js-expand inline-block w-0 overflow-hidden align-bottom">K</span>
          </h1>
          <p className="js-role invisible mt-4 text-sm text-mute md:text-base">Video editor &amp; motion graphics artist</p>
          <span className="js-wipe pointer-events-none absolute inset-y-[-8%] left-[-6%] right-[-6%] origin-left scale-x-0 bg-signal" />
        </div>

        {/* Timecode + playhead */}
        <div className="absolute inset-x-6 bottom-8 md:inset-x-10 md:bottom-10">
          <div className="mb-3 flex items-end justify-between">
            <p className="js-tc tc text-sm text-paper md:text-base">00:00:00:00</p>
            <p className="tc hidden text-xs text-mute sm:block">25 fps</p>
          </div>
          <div className="relative h-px bg-line">
            <div className="js-playhead absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-signal" />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={skip}
        className="absolute right-6 top-6 text-sm text-mute transition-colors hover:text-paper md:right-10 md:top-8"
      >
        Skip intro
      </button>
    </div>
  );
}
