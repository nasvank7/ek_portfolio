"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Drives `data-live` on an `.art` element: true while hovered or focused,
 * or — on touch screens — while it sits in the middle band of the viewport.
 */
export function useLive<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (window.matchMedia("(hover: none)").matches) {
      const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "-35% 0px -35% 0px" });
      io.observe(el);
      return () => io.disconnect();
    }

    const on = () => setLive(true);
    const off = () => setLive(false);
    el.addEventListener("pointerenter", on);
    el.addEventListener("pointerleave", off);
    el.addEventListener("focusin", on);
    el.addEventListener("focusout", off);
    return () => {
      el.removeEventListener("pointerenter", on);
      el.removeEventListener("pointerleave", off);
      el.removeEventListener("focusin", on);
      el.removeEventListener("focusout", off);
    };
  }, []);

  return { ref, live };
}
