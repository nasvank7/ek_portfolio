import { Intro } from "@/components/chrome/Intro";
import { SequenceTimeline } from "@/components/chrome/SequenceTimeline";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Showreel } from "@/components/sections/Showreel";
import { Work } from "@/components/sections/Work";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Services } from "@/components/sections/Services";
import { Toolkit } from "@/components/sections/Toolkit";
import { Workflow } from "@/components/sections/Workflow";
import { Experiments } from "@/components/sections/Experiments";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Intro />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Showreel />
        <Work />
        <BeforeAfter />
        <Services />
        <Toolkit />
        <Workflow />
        <Experiments />
        <Journey />
        <Contact />
      </main>
      <SequenceTimeline />
    </>
  );
}
