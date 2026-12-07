# Sreeraj EK — portfolio

A portfolio for a video editor, built as an edit sequence. Each section of the home page is a clip on the timeline fixed to the bottom of the screen, and the playhead and timecode follow the scroll.

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Framer Motion · Lenis · Resend · Zod

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Editing content

Everything visitors read lives in `src/content/`. You never need to edit a component to change it.

| File | What's in it |
| --- | --- |
| `site.ts` | Name, headline, about text, highlights, portrait, contact details, social links, the section sequence, and the `showPlaceholders` switch |
| `projects.ts` | Selected Work: each project, plus its own page at `/work/<slug>` |
| `media.ts` | Showreel, before/after comparisons, services, tools, workflow, experiments, journey |
| `types.ts` | The shape of every entry, with notes on each field |

### Adding footage

Put files under `public/media/` and reference them with paths that start at `/media/...`.

- **Showreel:** set `showreel.full` (the full reel) and `showreel.loop` (a 10–20 s silent loop played behind the hero) in `media.ts`.
- **A project:** copy a placeholder entry in `projects.ts`, set `status: "published"`, then add `video` (the final cut), `preview` (a short muted loop for hover, under 3 MB) and a `poster` image.
- **Before/after:** give a comparison `before` and `after` sources. Both video clips must be the same length and frame-aligned so they stay in sync. For audio, use `before.audio` / `after.audio`.
- **Portrait:** save it as `public/images/sreeraj.jpg` and set `person.portrait = "/images/sreeraj.jpg"`.

Any slot without media shows a "Media offline" frame naming the file it expects. When the real work is in, set `showPlaceholders = false` in `site.ts` to hide the remaining sample slots.

**Video formats:** provide an MP4 (H.264) for every clip. A WebM version is optional and smaller. For adaptive streaming, upload to Mux or Cloudinary and put the `.m3u8` URL in `hls`; Safari plays it natively and other browsers fall back to the MP4/WebM. Previews only load near the viewport and pause off-screen.

**Honesty rules built into the content model:** never set `kind: "client"` unless it was a real commission you have permission to show. Placeholders are always labelled "Sample slot". Experiments are always labelled as personal practice.

## Temporary media (replace before launch)

`public/media/` currently holds **rendered placeholder footage**, not Sreeraj's work. Every frame carries a "Placeholder footage" tag, so the site works end to end while real clips are gathered:

- `showreel.mp4`, `hero-loop.mp4`, plus their posters
- `work/<slug>/final.mp4`, `preview.mp4`, `poster.jpg` for five sample projects (the client slot is deliberately left empty)
- `experiments/<id>.mp4` and `.jpg` loops
- `compare/` before/after clips, grade stills and the original/enhanced WAVs (synthesised speech-like audio)

To swap any of them, overwrite the file with the real one at the same path, or point the entry in `src/content/` at a new file. The portrait is still empty on purpose: add Sreeraj's real photo rather than a stand-in.

## Contact form

The form posts to `src/app/api/contact/route.ts`. That route validates with Zod, throttles each IP, drops messages that fill the hidden honeypot field, and sends through Resend.

1. Copy `.env.example` to `.env.local`.
2. Create a Resend API key and set `RESEND_API_KEY`.
3. Set `CONTACT_TO_EMAIL` to the inbox that should receive messages.
4. Verify a sending domain in Resend and set `CONTACT_FROM_EMAIL`.

Until it's configured, the form tells visitors to use LinkedIn instead.

## Deploying to Vercel

Import the repository on Vercel and add the variables from `.env.example` in Project Settings → Environment Variables. Set `NEXT_PUBLIC_SITE_URL` to the production domain; it drives the canonical URL, sitemap and Open Graph image.

## How it fits together

- `src/components/providers/Experience.tsx` handles Lenis smooth scrolling (synced to ScrollTrigger), the intro state, the showreel modal and `scrollTo`.
- `src/components/chrome/` holds the intro titles, header, sequence timeline, cursor and page grain.
- `src/components/sections/` holds one file per home-page section, plus the project page.
- `src/lib/fit.ts` sizes display headlines from measured Syne glyph widths, so every title fills its container without overflowing on any screen.
- Motion runs inside `gsap.matchMedia`. Visitors who prefer reduced motion get static layouts, native scrolling and a short fade in place of the intro. The intro plays once per browser session and can be skipped with the button or Esc.
