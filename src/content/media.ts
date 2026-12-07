import type { Comparison, Experiment, JourneyEntry, MediaSource, Service, Tool } from "./types";

/**
 * SHOWREEL
 * Add /public/media/showreel.mp4 (+ optional .webm and poster.jpg) and fill these in.
 * `loop` is the short muted clip that plays behind the hero (10–20 s, no audio, under 6 MB).
 */
export const showreel: { title: string; full: MediaSource; loop: MediaSource; highlights: string[] } = {
  title: "Showreel",
  // TEMPORARY: rendered placeholder footage (tagged "Placeholder footage" on screen).
  // Replace these files with Sreeraj's real reel before launch.
  full: {
    mp4: "/media/showreel.mp4",
    poster: "/media/showreel-poster.jpg",
  },
  loop: {
    mp4: "/media/hero-loop.mp4",
    poster: "/media/hero-loop.jpg",
  },
  highlights: [
    "Motion graphics",
    "Talking-head editing",
    "Kinetic typography",
    "Instagram Reels",
    "YouTube content",
    "Creative transitions",
    "Colour grading",
    "Client work",
  ],
};

/**
 * BEFORE / AFTER — currently TEMPORARY rendered clips in /public/media/compare.
 * Add `before` and `after` sources to replace the built-in demo with real footage.
 * For video, both clips must be the same length and frame-aligned so playback can stay in sync.
 */
export const comparisons: Comparison[] = [
  {
    id: "raw-final",
    label: "Raw footage / final edit",
    note: "Ungraded camera footage beside the finished shot with grade and titles.",
    mode: "video",
    demo: "raw-final",
    before: { mp4: "/media/compare/raw-final-before.mp4", poster: "/media/compare/raw-final-before.jpg" },
    after: { mp4: "/media/compare/raw-final-after.mp4", poster: "/media/compare/raw-final-after.jpg" },
  },
  {
    id: "grade",
    label: "Original colour / grade",
    note: "Flat log footage beside the corrected and graded image.",
    mode: "image",
    demo: "grade",
    before: { poster: "/media/compare/grade-before.jpg" },
    after: { poster: "/media/compare/grade-after.jpg" },
  },
  {
    id: "motion",
    label: "Plain footage / motion graphics",
    note: "The same shot before and after animated graphics are added.",
    mode: "video",
    demo: "motion",
    before: { mp4: "/media/compare/motion-before.mp4", poster: "/media/compare/motion-before.jpg" },
    after: { mp4: "/media/compare/motion-after.mp4", poster: "/media/compare/motion-after.jpg" },
  },
  {
    id: "talking-head",
    label: "Unedited / polished talking head",
    note: "A raw take beside the version with reframing, captions and emphasis.",
    mode: "video",
    demo: "talking-head",
    before: { mp4: "/media/compare/talking-head-before.mp4", poster: "/media/compare/talking-head-before.jpg" },
    after: { mp4: "/media/compare/talking-head-after.mp4", poster: "/media/compare/talking-head-after.jpg" },
  },
  {
    id: "audio",
    label: "Original audio / enhanced",
    note: "Noisy, uneven recording beside the cleaned and levelled mix.",
    mode: "audio",
    demo: "audio",
    before: { audio: "/media/compare/audio-before.wav" },
    after: { audio: "/media/compare/audio-after.wav" },
  },
];

export const services: Service[] = [
  {
    id: "talking-head",
    title: "Talking-head video editing",
    body: "Transform long recordings into engaging, polished videos using clean cuts, captions, B-roll, visual emphasis, and storytelling techniques.",
    art: "talking-head",
  },
  {
    id: "motion",
    title: "Motion graphics",
    body: "Create animated typography, graphic elements, title sequences, visual explainers, and dynamic compositions.",
    art: "motion",
  },
  {
    id: "youtube",
    title: "YouTube video editing",
    body: "Create audience-focused videos with thoughtful pacing, storytelling, transitions, and visual engagement.",
    art: "youtube",
  },
  {
    id: "reels",
    title: "Instagram Reels & short-form",
    body: "Produce engaging vertical videos designed for social media platforms, incorporating dynamic captions, rhythmic cuts, and creative effects.",
    art: "reels",
  },
  {
    id: "client",
    title: "Client video editing",
    body: "Deliver customised video edits based on client requirements, creative direction, and brand identity.",
    art: "client",
  },
  {
    id: "color",
    title: "Colour grading & enhancement",
    body: "Improve the visual presentation of footage through colour correction, grading, and creative treatments.",
    art: "color",
  },
];

export const tools: Tool[] = [
  {
    name: "Premiere Pro",
    short: "Pr",
    use: "Editing and assembling the story",
    capabilities: ["Video editing", "Timeline management", "Multilayer compositions", "Audio synchronisation", "Content production"],
    status: "Learning and practising",
  },
  {
    name: "After Effects",
    short: "Ae",
    use: "Motion graphics and animation",
    capabilities: ["Motion graphics", "Kinetic typography", "Keyframe animation", "Visual effects", "Animated compositions"],
    status: "Learning and practising",
  },
  {
    name: "DaVinci Resolve",
    short: "Dr",
    use: "Colour and finishing",
    capabilities: ["Video editing", "Colour correction", "Colour grading", "Visual enhancement"],
    status: "Learning and practising",
  },
];

export const workflow = [
  { title: "Understand", body: "Understand the creative brief, audience, objectives, and visual direction." },
  { title: "Organise", body: "Review footage, organise assets, select music, and establish the storytelling structure." },
  { title: "Edit", body: "Build the narrative using cuts, pacing, B-roll, transitions, and audio." },
  { title: "Enhance", body: "Introduce motion graphics, typography, colour treatments, and visual refinements." },
  { title: "Refine", body: "Review the edit, incorporate feedback, and improve the overall experience." },
  { title: "Deliver", body: "Export the final video in the appropriate formats and resolutions." },
];

/**
 * EXPERIMENTS — personal practice, never client work.
 * Add a `loop` (short muted MP4) and set status: "published".
 */
export const experiments: Experiment[] = [
  { id: "mg-01", title: "Shape-layer study", type: "Motion graphics experiment", status: "placeholder", loop: { mp4: "/media/experiments/mg-01.mp4", poster: "/media/experiments/mg-01.jpg" }, aspect: "1/1", software: ["After Effects"] },
  { id: "type-01", title: "Type in motion", type: "Typography animation", status: "placeholder", loop: { mp4: "/media/experiments/type-01.mp4", poster: "/media/experiments/type-01.jpg" }, aspect: "4/5", software: ["After Effects"] },
  { id: "tr-01", title: "Transition set", type: "Creative transitions", status: "placeholder", loop: { mp4: "/media/experiments/tr-01.mp4", poster: "/media/experiments/tr-01.jpg" }, aspect: "16/9", software: ["Premiere Pro"] },
  { id: "logo-01", title: "Logo reveal", type: "Logo animation practice", status: "placeholder", loop: { mp4: "/media/experiments/logo-01.mp4", poster: "/media/experiments/logo-01.jpg" }, aspect: "1/1", software: ["After Effects"] },
  { id: "grade-01", title: "Night grade", type: "Colour grading study", status: "placeholder", loop: { mp4: "/media/experiments/grade-01.mp4", poster: "/media/experiments/grade-01.jpg" }, aspect: "21/9", software: ["DaVinci Resolve"] },
  { id: "vfx-01", title: "Screen replacement", type: "Visual effects experiment", status: "placeholder", loop: { mp4: "/media/experiments/vfx-01.mp4", poster: "/media/experiments/vfx-01.jpg" }, aspect: "4/5", software: ["After Effects"] },
  { id: "short-01", title: "One-minute film", type: "Short cinematic edit", status: "placeholder", loop: { mp4: "/media/experiments/short-01.mp4", poster: "/media/experiments/short-01.jpg" }, aspect: "16/9", software: ["Premiere Pro", "DaVinci Resolve"] },
];

/**
 * JOURNEY — add new entries at the top as things happen.
 * Leave `when` empty rather than guessing a date.
 */
export const journey: JourneyEntry[] = [
  {
    id: "next",
    state: "next",
    title: "Building a distinctive creative voice",
    body: "Growing as a creative professional and establishing a presence in the creative industry.",
  },
  {
    id: "training",
    state: "now",
    title: "Professional training in video editing & motion graphics",
    body: "Formal training in editing, motion graphics and the craft of visual storytelling.",
  },
  {
    id: "client",
    state: "now",
    title: "Working on client video projects",
    body: "Editing videos to client requirements, creative direction and brand identity.",
  },
  {
    id: "content",
    state: "now",
    title: "Creating for YouTube and Instagram",
    body: "Talking-head videos, short-form Reels and YouTube content.",
  },
  {
    id: "experiments",
    state: "now",
    title: "Personal experiments",
    body: "Motion graphics, typography, transitions and colour studies to learn new techniques.",
  },
];
