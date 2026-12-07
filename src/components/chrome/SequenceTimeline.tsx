"use client";

import { useEffect, useRef, useState } from "react";
import { sequenceLength, sequenceWithStarts } from "@/content/site";
import { toTimecode } from "@/lib/timecode";
import { useExperience } from "@/components/providers/Experience";

/**
 * The page as an edit sequence: each section is a clip on V1, the playhead
 * follows the scroll position and the readout shows the sequence timecode.
 * Clicking a clip jumps to that section.
 */
export function SequenceTimeline() {
  const { introDone, scrollTo } = useExperience();
  const tcRef = useRef<HTMLSpanElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const clipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      // Anchor slides from the top of the viewport to the bottom as you scroll,
      // so the sequence starts at 00:00:00:00 and ends exactly at its length.
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      const anchor = y + window.innerHeight * progress;

      let t = 0;
      let idx = 0;
      for (let i = 0; i < sequenceWithStarts.length; i++) {
        const clip = sequenceWithStarts[i];
        const el = document.getElementById(clip.id);
        if (!el) continue;
        // Pinned sections are wrapped in a spacer that holds their real scroll length.
        const box = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el;
        const r = box.getBoundingClientRect();
        const top = r.top + y;
        if (anchor >= top) {
          idx = i;
          const frac = Math.min(1, Math.max(0, (anchor - top) / Math.max(1, r.height)));
          t = clip.start + frac * clip.duration;
        }
      }
      if (progress >= 0.999) t = sequenceLength;

      const pct = (t / sequenceLength) * 100;
      if (tcRef.current) tcRef.current.textContent = toTimecode(t);
      if (headRef.current) headRef.current.style.left = `${pct}%`;
      if (mobileRef.current) mobileRef.current.style.transform = `scaleX(${pct / 100})`;
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav
      aria-label="Page sequence"
      className={`fixed inset-x-0 bottom-0 z-40 transition-opacity duration-700 ${introDone ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {/* Mobile: a slim progress strip divided into clips */}
      <div className="relative h-[3px] bg-line md:hidden" aria-hidden>
        <div ref={mobileRef} className="absolute inset-0 origin-left scale-x-0 bg-signal" />
      </div>

      {/* Desktop: full timeline */}
      <div className="hidden h-11 items-stretch border-t border-line bg-ink/90 backdrop-blur-md md:flex">
        <div className="flex w-36 shrink-0 items-center gap-2 border-r border-line px-4">
          <span className="rec-dot h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
          <span ref={tcRef} className="tc text-xs text-paper" aria-hidden>
            00:00:00:00
          </span>
        </div>
        <div className="flex w-10 shrink-0 items-center justify-center border-r border-line">
          <span className="tc text-[0.65rem] text-mute">V1</span>
        </div>
        <div className="relative flex flex-1 gap-px px-px py-[7px]">
          {sequenceWithStarts.map((clip, i) => (
            <button
              key={clip.id}
              ref={(el) => {
                clipRefs.current[i] = el;
              }}
              type="button"
              onClick={() => scrollTo(clip.id)}
              style={{ flexGrow: clip.duration, flexBasis: 0 }}
              aria-current={active === i ? "true" : undefined}
              className={`min-w-0 overflow-hidden rounded-[2px] border px-2 text-left text-[0.68rem] leading-none transition-colors ${
                active === i
                  ? "border-signal/70 bg-signal/20 text-paper"
                  : "border-line bg-ink-2 text-mute hover:border-paper/30 hover:text-paper"
              }`}
            >
              <span className="block truncate">{clip.label}</span>
            </button>
          ))}
          <div ref={headRef} className="pointer-events-none absolute inset-y-0 left-0 w-px bg-signal" aria-hidden>
            <span className="absolute -left-[4px] -top-px h-0 w-0 border-x-[4.5px] border-t-[6px] border-x-transparent border-t-signal" />
          </div>
        </div>
      </div>
    </nav>
  );
}
