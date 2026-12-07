/** PAL frame rate — the broadcast standard in India. */
export const FPS = 25;

const pad = (n: number) => String(n).padStart(2, "0");

/** SMPTE timecode HH:MM:SS:FF */
export function toTimecode(seconds: number, fps = FPS) {
  const totalFrames = Math.max(0, Math.floor(seconds * fps));
  const f = totalFrames % fps;
  const totalSeconds = Math.floor(totalFrames / fps);
  return `${pad(Math.floor(totalSeconds / 3600))}:${pad(Math.floor(totalSeconds / 60) % 60)}:${pad(totalSeconds % 60)}:${pad(f)}`;
}

/** Human duration, e.g. 1:24 */
export function toDuration(seconds?: number) {
  if (seconds == null || !Number.isFinite(seconds)) return "--:--";
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor(s / 60) % 60;
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}
