import type { Project, WorkCategory } from "./types";

export const categories: { id: WorkCategory | "all"; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "talking-head", label: "Talking head" },
  { id: "motion-graphics", label: "Motion graphics" },
  { id: "youtube", label: "YouTube" },
  { id: "reels", label: "Instagram Reels" },
  { id: "client", label: "Client projects" },
  { id: "experiments", label: "Creative experiments" },
];

export const categoryLabel = (id: WorkCategory) =>
  categories.find((c) => c.id === id)?.label ?? id;

/**
 * HOW TO ADD A REAL PROJECT
 * 1. Put files in /public/media/work/<slug>/ (final.mp4, preview.mp4, poster.jpg).
 * 2. Copy one entry below, set status: "published", and fill in the details.
 * 3. Delete the placeholder it replaces.
 *
 * The entries below are placeholders: each one is a reserved slot that shows
 * the layout and is labelled "Sample slot" on the site.
 */
export const projects: Project[] = [
  {
    slug: "talking-head-edit",
    // TEMPORARY rendered placeholder media — replace with the real edit.
    duration: 12,
    video: { mp4: "/media/work/talking-head-edit/final.mp4", poster: "/media/work/talking-head-edit/poster.jpg" },
    preview: { mp4: "/media/work/talking-head-edit/preview.mp4", poster: "/media/work/talking-head-edit/poster.jpg" },
    title: "Talking-head edit",
    status: "placeholder",
    kind: "personal",
    categories: ["talking-head", "youtube"],
    aspect: "16/9",
    summary: "A long recording cut into a tight, captioned talking-head video.",
    description:
      "Reserved for a talking-head project. Add the final video, a short preview loop and the story of how the edit came together.",
    techniques: ["Jump cuts", "Punch-in zooms", "Dynamic captions", "B-roll", "Audio clean-up"],
    software: ["Premiere Pro", "After Effects"],
    contribution: "Describe exactly what you did: editing, captions, graphics, sound, colour.",
    process: [
      { heading: "The footage", body: "What you started with: length, number of takes, the problems in the raw recording." },
      { heading: "Finding the story", body: "How you chose the strongest moments and structured the video." },
      { heading: "Pacing and emphasis", body: "Where you used cuts, zooms and captions to keep attention." },
      { heading: "Finishing", body: "Sound, colour and export decisions." },
    ],
  },
  {
    slug: "kinetic-type-sequence",
    // TEMPORARY rendered placeholder media — replace with the real edit.
    duration: 12,
    video: { mp4: "/media/work/kinetic-type-sequence/final.mp4", poster: "/media/work/kinetic-type-sequence/poster.jpg" },
    preview: { mp4: "/media/work/kinetic-type-sequence/preview.mp4", poster: "/media/work/kinetic-type-sequence/poster.jpg" },
    title: "Kinetic type sequence",
    status: "placeholder",
    kind: "training",
    categories: ["motion-graphics", "experiments"],
    aspect: "16/9",
    summary: "Animated typography timed to voice and music.",
    description:
      "Reserved for a motion graphics piece. Show the final animation and explain the keyframing and timing choices.",
    techniques: ["Kinetic typography", "Graph editor easing", "Masking", "Shape layers"],
    software: ["After Effects"],
    contribution: "Describe the design, animation and timing work you did.",
    process: [
      { heading: "Concept", body: "The idea and the reference you worked from." },
      { heading: "Design frames", body: "Key frames you designed before animating." },
      { heading: "Animation", body: "How you built the motion, eased it and timed it to the audio." },
    ],
  },
  {
    slug: "instagram-reel",
    // TEMPORARY rendered placeholder media — replace with the real edit.
    duration: 12,
    video: { mp4: "/media/work/instagram-reel/final.mp4", poster: "/media/work/instagram-reel/poster.jpg" },
    preview: { mp4: "/media/work/instagram-reel/preview.mp4", poster: "/media/work/instagram-reel/poster.jpg" },
    title: "Instagram Reel",
    status: "placeholder",
    kind: "personal",
    categories: ["reels"],
    aspect: "9/16",
    summary: "A vertical short cut to rhythm with bold captions.",
    description:
      "Reserved for a short-form vertical video. Add the Reel and describe the hook, the rhythm and the caption style.",
    techniques: ["Beat-synced cuts", "Vertical reframing", "Animated captions", "Speed ramps"],
    software: ["Premiere Pro"],
    contribution: "Describe your part: concept, editing, captions, sound design.",
    process: [
      { heading: "The hook", body: "How the first two seconds earn attention." },
      { heading: "Rhythm", body: "How the cuts follow the music or voice." },
      { heading: "Captions", body: "Caption style and why it suits the platform." },
    ],
  },
  {
    slug: "youtube-episode",
    // TEMPORARY rendered placeholder media — replace with the real edit.
    duration: 12,
    video: { mp4: "/media/work/youtube-episode/final.mp4", poster: "/media/work/youtube-episode/poster.jpg" },
    preview: { mp4: "/media/work/youtube-episode/preview.mp4", poster: "/media/work/youtube-episode/poster.jpg" },
    title: "YouTube episode",
    status: "placeholder",
    kind: "personal",
    categories: ["youtube"],
    aspect: "16/9",
    summary: "An audience-focused edit with chapters, pacing and visual emphasis.",
    description:
      "Reserved for a YouTube edit. Add the video and explain how pacing and structure keep viewers watching.",
    techniques: ["Story structure", "Pattern interrupts", "Lower thirds", "Sound design"],
    software: ["Premiere Pro", "After Effects"],
    contribution: "Describe what you edited and designed.",
    process: [
      { heading: "Structure", body: "How the episode is organised: intro, sections, ending." },
      { heading: "Retention", body: "Techniques used to keep the pace up." },
      { heading: "Graphics", body: "Titles, lower thirds and callouts you added." },
    ],
  },
  {
    slug: "client-edit",
    title: "Client edit",
    status: "placeholder",
    kind: "client",
    categories: ["client"],
    aspect: "16/9",
    summary: "Reserved for a client project, shown with the client's permission.",
    description:
      "Reserved for a real client project. Only publish client work you have permission to show, and describe the brief and your role accurately.",
    techniques: ["Brief interpretation", "Brand-consistent graphics", "Revisions"],
    software: ["Premiere Pro"],
    contribution: "Describe your role on the client project.",
    process: [
      { heading: "The brief", body: "What the client needed and who the video was for." },
      { heading: "Approach", body: "How you translated the brief into an edit." },
      { heading: "Feedback", body: "How revisions shaped the final cut." },
    ],
  },
  {
    slug: "colour-grade-study",
    // TEMPORARY rendered placeholder media — replace with the real edit.
    duration: 12,
    video: { mp4: "/media/work/colour-grade-study/final.mp4", poster: "/media/work/colour-grade-study/poster.jpg" },
    preview: { mp4: "/media/work/colour-grade-study/preview.mp4", poster: "/media/work/colour-grade-study/poster.jpg" },
    title: "Colour grade study",
    status: "placeholder",
    kind: "training",
    categories: ["experiments"],
    aspect: "21/9",
    summary: "Footage graded from flat log to a finished cinematic look.",
    description:
      "Reserved for a colour grading study. Show before and after and explain the node structure and look you chose.",
    techniques: ["Primary correction", "Node-based grading", "Skin tone balance", "Look development"],
    software: ["DaVinci Resolve"],
    contribution: "Describe the correction and grading work you did.",
    process: [
      { heading: "Balance", body: "Exposure, white balance and contrast correction." },
      { heading: "Look", body: "The creative look and the reference behind it." },
      { heading: "Consistency", body: "Matching shots so the sequence feels like one piece." },
    ],
  },
];
