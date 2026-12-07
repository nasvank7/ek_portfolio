import type { MediaSource } from "@/content/types";

export const hasVideo = (m?: MediaSource) => Boolean(m && (m.mp4 || m.webm || m.hls));

/** <source> list in preference order: adaptive stream, WebM, then MP4. Browsers skip types they can't play. */
export function Sources({ media }: { media: MediaSource }) {
  return (
    <>
      {media.hls && <source src={media.hls} type="application/vnd.apple.mpegurl" />}
      {media.webm && <source src={media.webm} type="video/webm" />}
      {media.mp4 && <source src={media.mp4} type="video/mp4" />}
    </>
  );
}
