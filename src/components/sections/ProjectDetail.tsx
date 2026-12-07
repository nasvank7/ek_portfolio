"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { categoryLabel } from "@/content/projects";
import type { Project } from "@/content/types";
import { toDuration } from "@/lib/timecode";
import { fitFontSize } from "@/lib/fit";
import { VideoPlayer } from "@/components/media/VideoPlayer";

const kindLabel: Record<Project["kind"], string> = {
  client: "Client project",
  personal: "Personal project",
  training: "Training project",
};

const ease = [0.76, 0, 0.24, 1] as const;

/** Sizing is driven by the longest word, so titles may wrap between words but never overflow. */
const longestWord = (t: string) => [t.split(/\s+/).reduce((a, b) => (b.length > a.length ? b : a), "")];

export function ProjectDetail({ project, next }: { project: Project; next: Project }) {
  const reduce = useReducedMotion();
  const vertical = project.aspect === "9/16" || project.aspect === "4/5";
  const aspect = { "16/9": "aspect-video", "21/9": "aspect-[21/9]", "1/1": "aspect-square", "4/5": "aspect-[4/5]", "9/16": "aspect-[9/16]" }[project.aspect];

  const rise = (delay: number) =>
    reduce ? {} : { initial: { y: "105%" }, animate: { y: "0%" }, transition: { duration: 1, ease, delay } };

  return (
    <main id="main" tabIndex={-1} className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <div className="mx-auto max-w-[1500px]">
        <Link href="/#work" className="text-sm text-mute hover:text-paper">
          Back to all work
        </Link>

        {project.status === "placeholder" && (
          <p className="mt-8 max-w-2xl border-l-2 border-signal bg-ink-2 px-4 py-3 text-sm text-paper">
            This is a sample slot showing how a project page is laid out. It will be replaced with a finished project.
          </p>
        )}

        <header className="@container mt-10 md:mt-14">
          <p className="text-sm text-signal">{project.categories.map(categoryLabel).join(", ")}</p>
          <h1 className="display mt-4 text-paper" style={{ fontSize: fitFontSize(longestWord(project.title), 10, 0, 2.2) }}>
            <span className="line-mask">
              <motion.span {...rise(0.15)} className="block">
                {project.title}
              </motion.span>
            </span>
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-6 max-w-[56ch] text-xl leading-snug text-paper"
          >
            {project.summary}
          </motion.p>
        </header>

        <motion.div
          initial={reduce ? false : { clipPath: "inset(12% 6% 12% 6%)", opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.35 }}
          className={`mt-14 md:mt-20 ${vertical ? "mx-auto max-w-sm" : ""}`}
        >
          <VideoPlayer
            media={project.video ?? {}}
            title={project.title}
            expectedPath={`/public/media/work/${project.slug}/final.mp4`}
            className={`${aspect} w-full`}
          />
        </motion.div>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <dl className="grid grid-cols-2 content-start gap-x-8 gap-y-8 border-t border-line pt-8">
            <div>
              <dt className="text-sm text-mute">Made for</dt>
              <dd className="mt-1 text-paper">{kindLabel[project.kind]}</dd>
            </div>
            <div>
              <dt className="text-sm text-mute">Duration</dt>
              <dd className="tc mt-1 text-paper">{toDuration(project.duration)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm text-mute">Software</dt>
              <dd className="mt-1 text-paper">{project.software.join(", ")}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm text-mute">Editing techniques</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.techniques.map((t) => (
                  <span key={t} className="border border-line px-2.5 py-1 text-sm text-paper">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm text-mute">My contribution</dt>
              <dd className="mt-1 text-paper">{project.contribution}</dd>
            </div>
          </dl>

          <div className="border-t border-line pt-8">
            <p className="max-w-[60ch] text-lg text-paper">{project.description}</p>
            <h2 className="mt-16 font-display text-3xl font-bold uppercase tracking-tight text-paper">The process</h2>
            <ol className="mt-8 space-y-10">
              {project.process.map((step, i) => (
                <li key={step.heading} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span className="tc pt-1 text-sm text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-paper">{step.heading}</h3>
                    <p className="mt-2 max-w-[60ch] text-mute">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {next.slug !== project.slug && (
          <Link href={`/work/${next.slug}`} className="@container group mt-28 block border-t border-line pt-10" data-cursor="Next">
            <p className="text-sm text-mute">Next project</p>
            <p className="display mt-4 text-paper transition-colors group-hover:text-signal" style={{ fontSize: fitFontSize(longestWord(next.title), 8, 0, 2) }}>
              {next.title}
            </p>
          </Link>
        )}
      </div>
    </main>
  );
}
