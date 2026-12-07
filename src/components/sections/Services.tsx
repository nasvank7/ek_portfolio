"use client";

import { services } from "@/content/media";
import type { Service } from "@/content/types";
import { SectionHead } from "@/components/ui/SectionHead";
import { ServiceArt } from "@/components/art/ServiceArt";
import { useLive } from "@/components/art/useLive";

function ServiceTile({ service }: { service: Service }) {
  const { ref, live } = useLive<HTMLElement>();
  return (
    <article ref={ref} tabIndex={0} className="group bg-ink p-5 outline-offset-[-2px] md:p-7">
      <div className="art relative aspect-[16/10] overflow-hidden border border-line" data-live={live} aria-hidden>
        <ServiceArt kind={service.art} />
      </div>
      <h3 className="mt-6 font-display text-2xl font-bold uppercase leading-none tracking-tight text-paper transition-colors group-hover:text-signal md:text-[1.7rem]">
        {service.title}
      </h3>
      <p className="mt-3 max-w-[46ch] text-mute">{service.body}</p>
    </article>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead id="services" lines={["What I", "can create."]} titleId="services-title" />
        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceTile key={s.id} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
