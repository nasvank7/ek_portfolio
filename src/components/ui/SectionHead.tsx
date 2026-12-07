"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { toTimecode } from "@/lib/timecode";
import { fitFontSize } from "@/lib/fit";
import { sectionStart, type SectionId } from "@/content/site";

/**
 * Section title. The timecode beside it is the section's in-point on the
 * page's edit sequence (see the timeline at the bottom of the screen).
 * Lines rise out of a mask the first time the title scrolls into view.
 */
export function SectionHead({
  id,
  lines,
  as: Tag = "h2",
  titleId,
  maxRem = 9,
  className = "",
  children,
}: {
  id: SectionId;
  titleId?: string;
  /** Upper size limit; the title otherwise grows to fill its container. */
  maxRem?: number;
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".line-mask > span", {
          yPercent: 108,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ref.current, start: "top 82%", once: true },
        });
        gsap.from(".js-in", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 82%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`@container ${className}`}>
      <div className="mb-6 flex items-center gap-3 md:mb-8">
        <span className="tc text-xs text-signal md:text-sm" title="Section in-point on the page timeline">
          {toTimecode(sectionStart(id))}
        </span>
        <span className="js-in h-px w-16 bg-signal/60 md:w-24" aria-hidden />
      </div>
      <Tag id={titleId} className="display text-paper" style={{ fontSize: fitFontSize(lines, maxRem) }}>
        {lines.map((l) => (
          <span key={l} className="line-mask">
            <span>{l}</span>
          </span>
        ))}
      </Tag>
      {children}
    </div>
  );
}
