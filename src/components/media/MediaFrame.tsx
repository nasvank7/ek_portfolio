import type { CSSProperties } from "react";

/**
 * Stand-in for footage that hasn't been added yet — modelled on the
 * "Media offline" slate editors see when a clip is missing. It tells
 * Sreeraj exactly which file to add.
 */
export function MediaFrame({
  label,
  path,
  tone = 0,
  compact = false,
  className = "",
  style,
}: {
  label: string;
  path?: string;
  /** 0–5: shifts the glow so neighbouring placeholders don't look identical. */
  tone?: number;
  compact?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const glows = [
    "radial-gradient(60% 70% at 30% 40%, color-mix(in srgb, var(--color-signal) 22%, transparent), transparent 70%)",
    "radial-gradient(55% 65% at 70% 60%, color-mix(in srgb, var(--color-signal) 16%, transparent), transparent 70%)",
    "radial-gradient(70% 60% at 50% 100%, rgba(245,245,240,.10), transparent 70%)",
    "radial-gradient(50% 60% at 20% 80%, color-mix(in srgb, var(--color-signal) 18%, transparent), transparent 70%)",
    "radial-gradient(60% 60% at 80% 20%, rgba(245,245,240,.09), transparent 70%)",
    "radial-gradient(65% 75% at 50% 30%, color-mix(in srgb, var(--color-signal) 14%, transparent), transparent 70%)",
  ];

  return (
    <div
      className={`offline relative isolate flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={style}
    >
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: glows[tone % glows.length] }} />
      {/* crop marks */}
      <span aria-hidden className="absolute left-3 top-3 h-3 w-3 border-l border-t border-paper/30" />
      <span aria-hidden className="absolute right-3 top-3 h-3 w-3 border-r border-t border-paper/30" />
      <span aria-hidden className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-paper/30" />
      <span aria-hidden className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-paper/30" />

      <div className={`px-5 text-center ${compact ? "space-y-1" : "space-y-2"}`}>
        <p className={`tc text-signal ${compact ? "text-[0.65rem]" : "text-xs"}`}>Media offline</p>
        <p className={`font-display font-bold leading-tight text-paper ${compact ? "text-sm" : "text-lg md:text-xl"}`}>
          {label}
        </p>
        {path && !compact && <p className="tc text-[0.7rem] text-mute">Add {path}</p>}
      </div>
    </div>
  );
}
