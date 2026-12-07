/**
 * Personal information, links and the page "sequence".
 * Only add contact details here that Sreeraj has approved for public display.
 */

export const person = {
  name: "Sreeraj EK",
  initials: "SE",
  role: "Video Editor & Motion Graphics Artist",
  roles: ["Video Editor", "Motion Graphics Artist", "Visual Storyteller", "Creative Professional"],
  location: "Kerala, India",
  headline: ["I don't just", "edit videos.", "I create", "experiences."],
  tagline: "Turning raw footage into stories worth watching.",
  intro:
    "Crafting engaging visual stories through thoughtful editing, dynamic motion graphics, and creative storytelling.",
  about: [
    "I'm Sreeraj EK, an aspiring video editor currently pursuing professional training in video editing and motion graphics. I'm passionate about transforming raw footage into engaging visual stories that connect with audiences.",
    "I work with Adobe Premiere Pro, Adobe After Effects, and DaVinci Resolve, creating content for YouTube, Instagram, and clients. My creative interests include talking-head videos, motion graphics, short-form content, and cinematic visual storytelling.",
    "My ambition is to continuously evolve as a creative professional and establish a distinctive presence in the creative industry.",
  ],
  highlights: [
    "Currently pursuing video editing training",
    "Creating videos for YouTube and Instagram",
    "Working on client video projects",
    "Passionate about motion graphics",
    "Interested in talking-head content",
    "Continuously exploring new creative techniques",
  ],
  /** Put the photo at /public/images/sreeraj.jpg (portrait, at least 1200px tall) and set this to "/images/sreeraj.jpg". */
  portrait: undefined as string | undefined,
};

export const contact = {
  /** Shown publicly only when set. Leave undefined until approved. */
  email: undefined as string | undefined,
  /** e.g. "+91 …" — only if approved for public display. */
  phone: undefined as string | undefined,
  availability:
    "I'm open to creative collaborations, video editing projects, and opportunities to grow within the creative industry.",
};

export type Social = { label: string; href: string; handle: string };

/** Verified links only. */
export const socials: Social[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sreeraj-ek-155947313/",
    handle: "in/sreeraj-ek",
  },
  // { label: "Instagram", href: "https://instagram.com/…", handle: "@…" },
  // { label: "YouTube", href: "https://youtube.com/@…", handle: "@…" },
];

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sreerajek.vercel.app";

/**
 * Set to false once real work is in place to hide every "placeholder" entry
 * across Selected Work and Experiments.
 */
export const showPlaceholders = true;

/**
 * The home page is laid out as an edit sequence. Each section is a clip on
 * the timeline at the bottom of the screen; `duration` (seconds) sets the
 * clip's length, which drives the timecodes shown beside each section.
 */
export const sequence = [
  { id: "top", label: "Open", duration: 9 },
  { id: "about", label: "Behind the edit", duration: 14 },
  { id: "showreel", label: "Showreel", duration: 11 },
  { id: "work", label: "Selected work", duration: 22 },
  { id: "compare", label: "Raw to final", duration: 12 },
  { id: "services", label: "Services", duration: 13 },
  { id: "toolkit", label: "Toolkit", duration: 9 },
  { id: "workflow", label: "Workflow", duration: 16 },
  { id: "experiments", label: "Experiments", duration: 11 },
  { id: "journey", label: "Journey", duration: 9 },
  { id: "contact", label: "Contact", duration: 10 },
] as const;

export type SectionId = (typeof sequence)[number]["id"];

export const sequenceWithStarts = sequence.reduce<
  { id: SectionId; label: string; duration: number; start: number }[]
>((acc, clip) => {
  const prev = acc[acc.length - 1];
  acc.push({ ...clip, start: prev ? prev.start + prev.duration : 0 });
  return acc;
}, []);

export const sequenceLength = sequenceWithStarts.reduce((t, c) => t + c.duration, 0);

export function sectionStart(id: SectionId) {
  return sequenceWithStarts.find((c) => c.id === id)?.start ?? 0;
}

export const nav: { id: SectionId; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];
