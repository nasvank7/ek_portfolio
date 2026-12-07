"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { categories, projects } from "@/content/projects";
import { showPlaceholders } from "@/content/site";
import type { WorkCategory } from "@/content/types";
import { SectionHead } from "@/components/ui/SectionHead";
import { ProjectCard } from "./ProjectCard";

export function Work() {
  const [filter, setFilter] = useState<WorkCategory | "all">("all");
  const reduce = useReducedMotion();

  const visible = useMemo(() => projects.filter((p) => showPlaceholders || p.status === "published"), []);
  const list = useMemo(
    () => (filter === "all" ? visible : visible.filter((p) => p.categories.includes(filter))),
    [filter, visible],
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: visible.length };
    visible.forEach((p) => p.categories.forEach((cat) => (c[cat] = (c[cat] ?? 0) + 1)));
    return c;
  }, [visible]);
  const hasPlaceholders = visible.some((p) => p.status === "placeholder");

  return (
    <section id="work" aria-labelledby="work-title" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <SectionHead id="work" lines={["Every frame", "tells a story."]} titleId="work-title" />
          {hasPlaceholders && (
            <p className="max-w-xs text-sm text-mute md:pb-3">
              Slots marked “Sample slot” show the layout and are waiting for finished projects.
            </p>
          )}
        </div>

        <div role="group" aria-label="Filter projects" className="mt-14 flex flex-wrap gap-2 md:mt-20">
          {categories.map((c) => {
            const on = filter === c.id;
            const n = counts[c.id] ?? 0;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                disabled={n === 0}
                onClick={() => setFilter(c.id)}
                className={`relative px-4 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                  on ? "text-ink" : "text-paper hover:text-signal"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 bg-paper"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">
                  {c.label} <span className={`tc text-xs ${on ? "text-ink/60" : "text-mute"}`}>{n}</span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {list.length} {list.length === 1 ? "project" : "projects"}
        </p>

        <LayoutGroup>
          <motion.div layout={!reduce} className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p, i) => {
                const feature = i === 0 && list.length > 2;
                return (
                  <motion.div
                    key={p.slug}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                    animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
                    exit={reduce ? undefined : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                    transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                    className={`${feature ? "md:col-span-2" : ""} ${!feature && i % 2 === 0 ? "md:mt-24" : ""}`}
                  >
                    <ProjectCard project={p} index={i} feature={feature} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
}
