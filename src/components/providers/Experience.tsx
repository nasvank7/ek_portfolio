"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type ExperienceValue = {
  lenis: Lenis | null;
  introDone: boolean;
  setIntroDone: (v: boolean) => void;
  showreelOpen: boolean;
  openShowreel: () => void;
  closeShowreel: () => void;
  scrollTo: (target: string | number, opts?: { immediate?: boolean }) => void;
};

const ExperienceContext = createContext<ExperienceValue | null>(null);

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const instance = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, anchors: false });
    lenisRef.current = instance;
    // Publishing an instance of an external system to context — the intended use of this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback((target: string | number, opts?: { immediate?: boolean }) => {
    const l = lenisRef.current;
    if (typeof target === "string") {
      const el = document.querySelector<HTMLElement>(target.startsWith("#") ? target : `#${target}`);
      if (!el) return;
      if (l) l.scrollTo(el, { duration: 1.4, immediate: opts?.immediate });
      else el.scrollIntoView({ behavior: opts?.immediate ? "auto" : "smooth" });
      // Move keyboard focus with the scroll so tabbing continues from the section.
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    } else if (l) {
      l.scrollTo(target, { duration: 1.4, immediate: opts?.immediate });
    } else {
      window.scrollTo({ top: target, behavior: opts?.immediate ? "auto" : "smooth" });
    }
  }, []);

  const openShowreel = useCallback(() => setShowreelOpen(true), []);
  const closeShowreel = useCallback(() => setShowreelOpen(false), []);

  // Freeze page scroll while the full-screen player is open.
  useEffect(() => {
    if (!showreelOpen) return;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenisRef.current?.start();
      document.documentElement.style.overflow = "";
    };
  }, [showreelOpen]);

  const value = useMemo(
    () => ({ lenis, introDone, setIntroDone, showreelOpen, openShowreel, closeShowreel, scrollTo }),
    [lenis, introDone, showreelOpen, openShowreel, closeShowreel, scrollTo],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used inside <ExperienceProvider>");
  return ctx;
}
