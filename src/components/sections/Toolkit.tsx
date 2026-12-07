"use client";

import { tools } from "@/content/media";
import type { Tool } from "@/content/types";
import { SectionHead } from "@/components/ui/SectionHead";
import { useLive } from "@/components/art/useLive";

/** App-icon style marks (letters on the apps' signature colours). */
function ToolIcon({ tool }: { tool: Tool }) {
  if (tool.name === "DaVinci Resolve") {
    return (
      <span className="flex h-16 w-16 items-center justify-center rounded-[14px] bg-[#1b1b1f]" aria-hidden>
        <svg viewBox="0 0 40 40" className="h-10 w-10">
          <circle cx="20" cy="13" r="8" fill="#e8483b" opacity=".92" />
          <circle cx="13" cy="25" r="8" fill="#5fc24d" opacity=".92" style={{ mixBlendMode: "screen" }} />
          <circle cx="27" cy="25" r="8" fill="#3a8ee6" opacity=".92" style={{ mixBlendMode: "screen" }} />
        </svg>
      </span>
    );
  }
  const fg = tool.short === "Pr" ? "#9999ff" : "#d291ff";
  return (
    <span
      className="flex h-16 w-16 items-center justify-center rounded-[14px] border-2 font-sans text-[1.7rem] font-bold tracking-tight"
      style={{ background: "#00005b", color: fg, borderColor: fg }}
      aria-hidden
    >
      {tool.short}
    </span>
  );
}

/** Interface-inspired vignette for each app. */
function ToolScene({ tool }: { tool: Tool }) {
  if (tool.name === "Premiere Pro") {
    const tracks = [
      { label: "V2", clips: [[30, 22, "#7b6bd6"]] },
      { label: "V1", clips: [[0, 26, "#5b6ee1"], [27, 30, "#5b6ee1"], [58, 40, "#5b6ee1"]] },
      { label: "A1", clips: [[0, 57, "#3f9a6b"], [58, 40, "#3f9a6b"]] },
    ] as const;
    return (
      <div className="relative h-full bg-[#121212] p-4">
        {tracks.map((t) => (
          <div key={t.label} className="mb-2 flex h-[26%] items-stretch gap-2">
            <span className="tc flex w-7 items-center text-[0.6rem] text-mute">{t.label}</span>
            <div className="relative flex-1 bg-[#191919]">
              {t.clips.map(([l, w, c], i) => (
                <span key={i} className="absolute inset-y-[3px] rounded-[2px]" style={{ left: `${l}%`, width: `${w}%`, background: c, opacity: 0.8 }} />
              ))}
            </div>
          </div>
        ))}
        <div className="absolute inset-y-2 left-[calc(1rem+2.25rem)] right-4">
          <span className="absolute inset-y-0 w-px bg-signal [animation:play-x_4s_linear_infinite] [animation-delay:-1.5s]" />
        </div>
      </div>
    );
  }
  if (tool.name === "After Effects") {
    return (
      <div className="relative h-full bg-[#121212] p-4">
        <svg viewBox="0 0 300 120" className="h-full w-full" preserveAspectRatio="none" aria-hidden>
          {[30, 60, 90].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#222" />
          ))}
          <path d="M10 105 C110 105 120 15 290 15" fill="none" className="stroke-signal" strokeWidth="2.5" />
          <path d="M10 105 C110 105 120 15 290 15" fill="none" stroke="#f5f5f0" strokeWidth="2" strokeDasharray="4 36" className="[animation:dash-flow_1.2s_linear_infinite]" />
          <line x1="10" y1="105" x2="110" y2="105" stroke="#a0a0a0" strokeWidth="1" />
          <line x1="290" y1="15" x2="180" y2="15" stroke="#a0a0a0" strokeWidth="1" />
          {[[10, 105], [290, 15]].map(([x, y]) => (
            <rect key={x} x={x - 5} y={y - 5} width="10" height="10" fill="#f5f5f0" transform={`rotate(45 ${x} ${y})`} />
          ))}
          <circle cx="110" cy="105" r="3.5" fill="#a0a0a0" />
          <circle cx="180" cy="15" r="3.5" fill="#a0a0a0" />
        </svg>
      </div>
    );
  }
  return (
    <div className="relative h-full bg-[#121212] p-4">
      <svg viewBox="0 0 300 120" className="h-full w-full" aria-hidden>
        <path d="M58 60 H112 M168 60 C190 60 190 30 212 30 M168 60 C190 60 190 90 212 90" fill="none" stroke="#a0a0a0" strokeWidth="1.5" strokeDasharray="5 5" className="[animation:dash-flow_1.5s_linear_infinite]" />
        {[
          [8, 44, "01"],
          [112, 44, "02"],
          [212, 14, "03"],
          [212, 74, "04"],
        ].map(([x, y, n]) => (
          <g key={n as string}>
            <rect x={x as number} y={y as number} width="56" height="32" rx="3" fill="#1d1d1d" className={n === "02" ? "stroke-signal" : "stroke-[#3a3a3a]"} />
            <text x={(x as number) + 6} y={(y as number) + 13} fill="#a0a0a0" fontSize="9" style={{ fontFamily: "var(--font-mono)" }}>
              {n}
            </text>
            <rect x={(x as number) + 6} y={(y as number) + 18} width="44" height="8" rx="1" fill="url(#ramp)" />
          </g>
        ))}
        <defs>
          <linearGradient id="ramp">
            <stop offset="0" stopColor="#1f3d5a" />
            <stop offset="1" stopColor="#d9884a" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function ToolPanel({ tool }: { tool: Tool }) {
  const { ref, live } = useLive<HTMLElement>();
  return (
    <article ref={ref} tabIndex={0} className="group flex flex-col border border-line bg-ink-2 p-6 transition-colors hover:border-paper/25 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <ToolIcon tool={tool} />
        <span className="flex items-center gap-2 text-xs text-mute">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
          {tool.status}
        </span>
      </div>
      <h3 className="mt-8 font-display text-3xl font-bold uppercase leading-none tracking-tight text-paper">
        <span className="sr-only">Adobe </span>
        {tool.name}
      </h3>
      <p className="mt-2 text-mute">{tool.use}</p>
      <div className="art mt-8 aspect-[5/2] overflow-hidden border border-line" data-live={live} aria-hidden>
        <ToolScene tool={tool} />
      </div>
      <ul className="mt-8 space-y-2.5" aria-label={`${tool.name} practice areas`}>
        {tool.capabilities.map((c) => (
          <li key={c} className="flex items-center gap-3 text-paper">
            <span className="h-px w-4 bg-paper/40" aria-hidden />
            {c}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Toolkit() {
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHead id="toolkit" lines={["The tools", "behind the magic."]} titleId="toolkit-title" />
          <p className="max-w-sm text-mute md:pb-3">
            The three applications I’m learning and practising with every day, and what I use each one for.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-3">
          {tools.map((t) => (
            <ToolPanel key={t.name} tool={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
