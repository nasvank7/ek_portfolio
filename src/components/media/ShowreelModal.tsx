"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { showreel } from "@/content/media";
import { person } from "@/content/site";
import { useExperience } from "@/components/providers/Experience";
import { VideoPlayer } from "./VideoPlayer";

export function ShowreelModal() {
  const { showreelOpen, closeShowreel } = useExperience();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showreelOpen) return;
    returnFocus.current = document.activeElement as HTMLElement;
    const t = setTimeout(() => closeBtn.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeShowreel();
      // Keep Tab inside the dialog.
      if (e.key === "Tab" && dialog.current) {
        const items = dialog.current.querySelectorAll<HTMLElement>("button, input, [href], [tabindex]:not([tabindex='-1'])");
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      returnFocus.current?.focus?.();
    };
  }, [showreelOpen, closeShowreel]);

  return (
    <AnimatePresence>
      {showreelOpen && (
        <motion.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={`${person.name} showreel`}
          className="fixed inset-0 z-[120] flex flex-col bg-ink"
          initial={{ clipPath: "inset(50% 0% 50% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(50% 0% 50% 0%)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="tc text-xs text-mute">
              <span className="rec-dot mr-2 inline-block h-2 w-2 rounded-full bg-signal align-middle" />
              {person.name} — {showreel.title}
            </p>
            <button
              ref={closeBtn}
              type="button"
              onClick={closeShowreel}
              className="flex items-center gap-2 text-sm text-paper hover:text-signal"
            >
              Close <X className="h-5 w-5" />
            </button>
          </div>
          <motion.div
            className="relative flex-1 px-0 pb-0 md:px-8 md:pb-8"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <VideoPlayer
              media={showreel.full}
              title={showreel.title}
              expectedPath="/public/media/showreel.mp4"
              autoPlay
              fit="contain"
              className="h-full w-full"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
