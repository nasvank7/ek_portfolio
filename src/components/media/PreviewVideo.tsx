"use client";

import { useEffect, useRef, useState } from "react";
import type { MediaSource } from "@/content/types";
import { Sources } from "./sources";

/**
 * A muted, looping preview that only loads when it's near the viewport and
 * pauses whenever it scrolls out of view.
 * - mode "hover": plays while `active` is true (card hovered / tapped).
 * - mode "inview": plays whenever visible (skipped for reduced-motion visitors).
 */
export function PreviewVideo({
  media,
  active = false,
  mode = "hover",
  className = "",
}: {
  media: MediaSource;
  active?: boolean;
  mode?: "hover" | "inview";
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  // Only read in effects/handlers, never rendered, so no hydration mismatch.
  const [reduce] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nearIo = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "300px" });
    const visIo = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 });
    nearIo.observe(el);
    visIo.observe(el);
    return () => {
      nearIo.disconnect();
      visIo.disconnect();
    };
  }, []);

  const shouldPlay = visible && near && (mode === "hover" ? active : !reduce);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (shouldPlay) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [shouldPlay]);

  return (
    <video
      ref={ref}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={media.poster}
      aria-hidden="true"
      tabIndex={-1}
    >
      {near && <Sources media={media} />}
    </video>
  );
}
