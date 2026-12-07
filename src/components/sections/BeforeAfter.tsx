"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { comparisons } from "@/content/media";
import type { Comparison } from "@/content/types";
import { SectionHead } from "@/components/ui/SectionHead";
import { DemoScene } from "@/components/art/DemoScene";
import { hasVideo, Sources } from "@/components/media/sources";

export function BeforeAfter() {
  const [activeId, setActiveId] = useState(comparisons[0].id);
  const active = comparisons.find((c) => c.id === activeId)!;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + comparisons.length) % comparisons.length;
    setActiveId(comparisons[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section id="compare" aria-labelledby="compare-title" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead id="compare" lines={["From raw", "to remarkable."]} titleId="compare-title" />

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-[320px_1fr] lg:gap-14">
          <div role="tablist" aria-label="Comparisons" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {comparisons.map((c, i) => {
              const on = c.id === activeId;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={on}
                  aria-controls="compare-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActiveId(c.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`shrink-0 border-l-2 px-4 py-3 text-left transition-colors lg:py-4 ${
                    on ? "border-signal bg-ink-2 text-paper" : "border-line text-mute hover:text-paper"
                  }`}
                >
                  <span className="block whitespace-nowrap text-sm md:text-base lg:whitespace-normal">{c.label}</span>
                </button>
              );
            })}
          </div>

          <div id="compare-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`}>
            <CompareStage key={active.id} item={active} />
            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <p className="max-w-[60ch] text-mute">{active.note}</p>
              {!hasVideo(active.after) && !active.after?.audio && !active.after?.poster && (
                <p className="text-sm text-mute">Illustrated demo. Real footage replaces it once added.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompareStage({ item }: { item: Comparison }) {
  const [pos, setPos] = useState(50);
  const [playing, setPlaying] = useState(false);
  const [listen, setListen] = useState<"before" | "after">("after");
  const stage = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const beforeMedia = useRef<HTMLVideoElement | HTMLAudioElement | null>(null);
  const afterMedia = useRef<HTMLVideoElement | HTMLAudioElement | null>(null);

  const realVideo = item.mode === "video" && hasVideo(item.before) && hasVideo(item.after);
  const realAudio = item.mode === "audio" && Boolean(item.before?.audio && item.after?.audio);
  const realImage = item.mode === "image" && Boolean(item.before?.poster && item.after?.poster);
  const playable = realVideo || realAudio;

  const setFromPointer = useCallback((clientX: number) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  // Keep the two clips frame-locked: the "after" clip leads, "before" follows.
  useEffect(() => {
    if (!playable || !playing) return;
    let raf = 0;
    const sync = () => {
      const a = afterMedia.current;
      const b = beforeMedia.current;
      if (a && b && Math.abs(a.currentTime - b.currentTime) > 0.08) b.currentTime = a.currentTime;
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [playable, playing]);

  // Audio: hear one side at a time.
  useEffect(() => {
    if (!realAudio) return;
    if (beforeMedia.current) beforeMedia.current.muted = listen !== "before";
    if (afterMedia.current) afterMedia.current.muted = listen !== "after";
  }, [listen, realAudio]);

  const togglePlay = () => {
    const a = afterMedia.current;
    const b = beforeMedia.current;
    if (!a || !b) return;
    if (playing) {
      a.pause();
      b.pause();
      setPlaying(false);
    } else {
      b.currentTime = a.currentTime;
      Promise.all([a.play(), b.play()]).then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  const layer = (side: "before" | "after") => {
    const media = item[side];
    if (realVideo && media) {
      return (
        <video
          ref={(el) => {
            if (side === "before") beforeMedia.current = el;
            else afterMedia.current = el;
          }}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          loop
          preload="metadata"
          poster={media.poster}
        >
          <Sources media={media} />
        </video>
      );
    }
    if (realImage && media?.poster) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={media.poster} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />;
    }
    return <DemoScene demo={item.demo} side={side} />;
  };

  return (
    <div>
      <div
        ref={stage}
        className={`relative select-none overflow-hidden bg-ink-2 ${item.mode === "audio" ? "aspect-[21/9]" : "aspect-video"} touch-pan-y`}
        onPointerDown={(e) => {
          dragging.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          setFromPointer(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && setFromPointer(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        data-cursor="Drag"
      >
        <div className="absolute inset-0" aria-hidden>
          {layer("before")}
        </div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} aria-hidden>
          {layer("after")}
        </div>

        <span className="tc pointer-events-none absolute left-3 top-3 bg-ink/80 px-2 py-1 text-xs text-paper">Before</span>
        <span className="tc pointer-events-none absolute right-3 top-3 bg-signal px-2 py-1 text-xs text-ink">After</span>

        {realAudio && (
          <>
            <audio ref={(el) => void (beforeMedia.current = el)} src={item.before!.audio} preload="metadata" loop />
            <audio ref={(el) => void (afterMedia.current = el)} src={item.after!.audio} preload="metadata" loop />
          </>
        )}

        {/* Handle */}
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -left-px w-0.5 bg-paper" />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Comparison position: drag or use arrow keys"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(100 - pos)}% after showing`}
            onKeyDown={onKey}
            className="pointer-events-auto absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-paper text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
              <path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      {playable && (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button type="button" onClick={togglePlay} className="inline-flex items-center gap-2 bg-paper px-4 py-2 text-sm text-ink hover:bg-signal">
            {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="h-4 w-4" fill="currentColor" />}
            {playing ? "Pause both" : "Play both in sync"}
          </button>
          {realAudio && (
            <div role="group" aria-label="Listen to" className="flex border border-line">
              {(["before", "after"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={listen === s}
                  onClick={() => setListen(s)}
                  className={`px-4 py-2 text-sm ${listen === s ? "bg-paper text-ink" : "text-paper"}`}
                >
                  {s === "before" ? "Hear original" : "Hear enhanced"}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
