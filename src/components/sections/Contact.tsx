"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { contact, person, socials } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { useExperience } from "@/components/providers/Experience";
import { SectionHead } from "@/components/ui/SectionHead";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useExperience();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // The closing title tracks out slightly as the page comes to rest.
        gsap.fromTo(
          ".js-close h2",
          { letterSpacing: "-0.06em" },
          { letterSpacing: "-0.025em", ease: "none", scrollTrigger: { trigger: root.current, start: "top 80%", end: "top 10%", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="contact"
      aria-labelledby="contact-title"
      className="relative flex min-h-[100svh] flex-col border-t border-line px-5 pt-28 md:px-10 md:pt-40"
    >
      <SectionHead
        id="contact"
        lines={["Have a story?", "Let’s make", "it move."]}
        titleId="contact-title"
        maxRem={12}
        className="js-close mx-auto w-full max-w-[1500px]"
      />
      <div className="mx-auto mt-16 grid w-full max-w-[1500px] flex-1 gap-16 md:mt-24 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div>
          <p className="max-w-md text-lg text-mute">{contact.availability}</p>

          <ul className="mt-12 space-y-0 border-t border-line" aria-label="Contact links">
            {socials.map((s) => (
              <li key={s.href} className="border-b border-line">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 text-paper transition-colors hover:text-signal"
                >
                  <span className="font-display text-2xl font-bold uppercase tracking-tight">{s.label}</span>
                  <span className="flex items-center gap-2 text-sm text-mute group-hover:text-signal">
                    {s.handle}
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
            {contact.email && (
              <li className="border-b border-line">
                <a href={`mailto:${contact.email}`} className="flex items-center justify-between py-5 text-paper hover:text-signal">
                  <span className="font-display text-2xl font-bold uppercase tracking-tight">Email</span>
                  <span className="text-sm text-mute">{contact.email}</span>
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>

      <footer className="mx-auto mt-28 flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-4 border-t border-line py-8 pb-10 text-sm text-mute md:pb-20">
        <p>
          © {person.name}. {person.location}.
        </p>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          className="text-paper hover:text-signal"
        >
          Back to the first frame
        </a>
      </footer>
    </section>
  );
}
