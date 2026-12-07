"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, person, type SectionId } from "@/content/site";
import { useExperience } from "@/components/providers/Experience";

export function Header() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const { scrollTo } = useExperience();
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const lastY = useRef(0);

  // Slide away while scrolling down, return on the way up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const go = (id: SectionId) => (e: React.MouseEvent) => {
    setMenu(false);
    if (!onHome) return; // let the link navigate to /#id
    e.preventDefault();
    scrollTo(id);
  };

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        hidden && !menu ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center justify-between px-5 py-5 mix-blend-difference md:px-10 md:py-6">
        <Link
          href="/"
          onClick={(e) => {
            if (onHome) {
              e.preventDefault();
              scrollTo(0);
            }
            setMenu(false);
          }}
          className="font-display text-xl font-extrabold tracking-tight text-paper"
          aria-label={`${person.name}, home`}
        >
          {person.initials}
          <span className="text-signal">.</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.id} href={`/#${n.id}`} onClick={go(n.id)} className="text-sm text-paper/80 transition-colors hover:text-paper">
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="text-sm text-paper md:hidden"
          aria-expanded={menu}
          aria-controls="mobile-menu"
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? "Close" : "Menu"}
        </button>
      </div>
    </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[45] flex flex-col justify-end bg-ink px-5 pb-16 transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden ${
          menu ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!menu}
      >
        <nav aria-label="Mobile">
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.id}>
                <Link
                  href={`/#${n.id}`}
                  onClick={go(n.id)}
                  tabIndex={menu ? 0 : -1}
                  className="display block text-[16vw] text-paper"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
