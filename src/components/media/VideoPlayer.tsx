"use client";

import { Maximize, Minimize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MediaSource } from "@/content/types";
import { toTimecode } from "@/lib/timecode";
import { MediaFrame } from "./MediaFrame";
import { hasVideo, Sources } from "./sources";

type Props = {
  media: MediaSource;
  title: string;
  /** Shown in the placeholder when there's no video yet. */
  expectedPath?: string;
  autoPlay?: boolean;
  fit?: "cover" | "contain";
  className?: string;
};

export function VideoPlayer({ media, title, expectedPath, autoPlay = false, fit = "cover", className = "" }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(autoPlay);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [started, setStarted] = useState(autoPlay);

  const available = hasVideo(media);

  const wake = useCallback(() => {
    setChrome(true);
    if (idle.current) clearTimeout(idle.current);
    idle.current = setTimeout(() => {
      if (video.current && !video.current.paused) setChrome(false);
    }, 2600);
  }, []);

  const toggle = useCallback(() => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
    wake();
  }, [wake]);

  const seek = useCallback((t: number) => {
    const v = video.current;
    if (!v || !Number.isFinite(v.duration)) return;
    v.currentTime = Math.min(Math.max(0, t), v.duration);
    setTime(v.currentTime);
  }, []);

  const toggleMute = useCallback(() => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = wrap.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (v?.webkitEnterFullscreen) {
      v.webkitEnterFullscreen(); // iOS Safari
    }
  }, []);

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => () => void (idle.current && clearTimeout(idle.current)), []);

  const onKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === "INPUT" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) return;
    const v = video.current;
    if (!v) return;
    switch (e.key) {
      case " ":
      case "k":
        if ((e.target as HTMLElement).tagName === "BUTTON" && e.key === " ") return;
        e.preventDefault();
        toggle();
        break;
      case "m":
        toggleMute();
        break;
      case "f":
        toggleFullscreen();
        break;
      case "ArrowRight":
        e.preventDefault();
        seek(v.currentTime + 5);
        break;
      case "ArrowLeft":
        e.preventDefault();
        seek(v.currentTime - 5);
        break;
    }
    wake();
  };

  if (!available) {
    return (
      <div className={`relative ${className}`}>
        <MediaFrame label={`${title} coming soon`} path={expectedPath} />
      </div>
    );
  }

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div
      ref={wrap}
      className={`group/player relative overflow-hidden bg-black ${className} ${!chrome && playing ? "cursor-none" : ""}`}
      onMouseMove={wake}
      onKeyDown={onKey}
      role="region"
      aria-label={`${title} video player`}
    >
      <video
        ref={video}
        className={`h-full w-full ${fit === "cover" && !fullscreen ? "object-cover" : "object-contain"}`}
        poster={media.poster}
        playsInline
        muted={muted}
        autoPlay={autoPlay}
        preload={autoPlay ? "auto" : "metadata"}
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          wake();
        }}
        onPause={() => {
          setPlaying(false);
          setChrome(true);
        }}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onProgress={(e) => {
          const v = e.currentTarget;
          if (v.buffered.length && v.duration) setBuffered((v.buffered.end(v.buffered.length - 1) / v.duration) * 100);
        }}
        onEnded={() => setChrome(true)}
      >
        <Sources media={media} />
      </video>

      {/* Big play button before first play */}
      {!started && (
        <button
          type="button"
          onClick={toggle}
          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/10"
          aria-label={`Play ${title}`}
        >
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-signal text-ink md:h-28 md:w-28">
            <Play className="ml-1 h-8 w-8" fill="currentColor" />
          </span>
        </button>
      )}

      {/* Controls */}
      <div
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pb-4 pt-14 transition-opacity duration-300 md:px-6 md:pb-5 ${
          chrome || !playing ? "opacity-100" : "opacity-0 focus-within:opacity-100"
        }`}
      >
        <div className="relative mb-3 h-3.5">
          <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-paper/15">
            <div className="absolute inset-y-0 left-0 bg-paper/25" style={{ width: `${buffered}%` }} />
            <div className="absolute inset-y-0 left-0 bg-signal" style={{ width: `${progress}%` }} />
          </div>
          <input
            type="range"
            className="scrub absolute inset-0 h-3.5 w-full"
            min={0}
            max={duration || 0}
            step={0.04}
            value={time}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Seek"
            aria-valuetext={`${toTimecode(time)} of ${toTimecode(duration)}`}
          />
        </div>
        <div className="flex items-center gap-4 text-paper">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="p-1 hover:text-signal">
            {playing ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="h-5 w-5" fill="currentColor" />}
          </button>
          <p className="tc text-xs">
            <span className="text-paper">{toTimecode(time)}</span>
            <span className="text-mute"> / {toTimecode(duration)}</span>
          </p>
          <div className="ml-auto flex items-center gap-3">
            <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"} className="p-1 hover:text-signal">
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? "Exit full screen" : "Full screen"}
              className="p-1 hover:text-signal"
            >
              {fullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
