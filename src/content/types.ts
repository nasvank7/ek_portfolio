/**
 * Content model for the whole site.
 * Everything visitors read lives in /src/content — edit those files, not the components.
 */

export type MediaSource = {
  /** MP4 (H.264) — required for a playable video. Path under /public, e.g. "/media/showreel.mp4", or a full URL (Mux, Cloudinary…). */
  mp4?: string;
  /** Optional WebM (VP9/AV1) version — smaller files for browsers that support it. */
  webm?: string;
  /** Optional HLS stream (.m3u8) for adaptive streaming, e.g. from Mux. Used by Safari natively. */
  hls?: string;
  /** Poster image shown before playback. Use a 1600px-wide JPG/WebP. */
  poster?: string;
};

export type AspectRatio = "16/9" | "9/16" | "4/5" | "1/1" | "21/9";

export type WorkCategory =
  | "talking-head"
  | "motion-graphics"
  | "youtube"
  | "reels"
  | "client"
  | "experiments";

/**
 * - published: real, finished work that can be shown.
 * - placeholder: an empty slot showing the layout until real work is added. Always labelled as such on the site.
 */
export type ContentStatus = "published" | "placeholder";

/** Who the work was made for. Never mark something "client" unless it was a real commission shown with permission. */
export type WorkKind = "client" | "personal" | "training";

export type Project = {
  slug: string;
  title: string;
  status: ContentStatus;
  kind: WorkKind;
  categories: WorkCategory[];
  /** Length of the final video in seconds. */
  duration?: number;
  year?: string;
  /** One line shown on the card. */
  summary: string;
  /** A short paragraph shown at the top of the project page. */
  description: string;
  techniques: string[];
  software: Software[];
  /** What Sreeraj personally did on this project. */
  contribution: string;
  aspect: AspectRatio;
  /** Short muted loop shown on hover (keep it under 3 MB). */
  preview?: MediaSource;
  /** The final video. */
  video?: MediaSource;
  /** The creative process, told in steps on the project page. */
  process: { heading: string; body: string }[];
};

export type Software = "Premiere Pro" | "After Effects" | "DaVinci Resolve";

export type Comparison = {
  id: string;
  label: string;
  /** What the visitor should notice. */
  note: string;
  mode: "video" | "image" | "audio";
  before?: MediaSource & { audio?: string };
  after?: MediaSource & { audio?: string };
  /** Built-in demo used while there is no real footage. */
  demo: "raw-final" | "grade" | "motion" | "talking-head" | "audio";
};

export type Experiment = {
  id: string;
  title: string;
  /** e.g. "Logo animation practice". */
  type: string;
  status: ContentStatus;
  aspect: AspectRatio;
  loop?: MediaSource;
  software: Software[];
};

export type JourneyEntry = {
  id: string;
  /** Leave empty rather than guessing a date. */
  when?: string;
  state: "done" | "now" | "next";
  title: string;
  body: string;
};

export type Service = {
  id: string;
  title: string;
  body: string;
  art: "talking-head" | "motion" | "youtube" | "reels" | "client" | "color";
};

export type Tool = {
  name: Software;
  short: string;
  use: string;
  capabilities: string[];
  status: string;
};
