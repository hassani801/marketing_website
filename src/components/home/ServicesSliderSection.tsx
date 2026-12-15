"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { WHAT_WE_DO_PILLARS } from "@/data/home";
import { ArrowLink, DotLink } from "@/components/ui/Button";
import { DisplayHeading, Lead, SectionContainer } from "@/components/ui/Typography";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

const CARDS = [
  ...SERVICE_CATEGORIES.map((s) => ({
    key: s.id,
    title: `${s.title} ${s.italicAccent}`,
    text: s.shortDescription,
    href: s.pageHref,
    planned: s.availability === "planned",
    highlights: s.highlights,
  })),
  ...WHAT_WE_DO_PILLARS.map((p) => ({
    key: p.label,
    title: p.title,
    text: p.description,
    href: "/about",
    planned: false,
    highlights: [] as string[],
  })),
];

export function ServicesSliderSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    const step = card.offsetWidth + 32;
    setActive(Math.min(CARDS.length - 1, Math.round(track.scrollLeft / step)));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-card]");
    if (!track || !card) return;
    track.scrollTo({ left: i * (card.offsetWidth + 32), behavior: "smooth" });
  };

  return (
    <section id="core-services" data-surface="light" className="bg-white pt-28 pb-24 sm:pt-36 lg:pt-44 lg:pb-32">
      <SectionContainer>
        <Reveal>
          <DisplayHeading lead="eBay, TikTok Shop and AdSense" accent="services, built for owners." />
        </Reveal>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.08}>
            <Lead>
              Crestora Digital is a digital asset management company. We set up, run and report on
              online business properties, so capital owners stay informed without the daily workload.
            </Lead>
            <DotLink href="/about" className="mt-6 !text-base">
              Read more
            </DotLink>
          </Reveal>
          <ArrowLink href="/services" className="text-[18px]">
            All services
          </ArrowLink>
        </div>
      </SectionContainer>

      <div
        ref={trackRef}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-pl-6 px-6 sm:scroll-pl-10 sm:px-10 lg:scroll-pl-[max(4rem,calc((100vw-1440px)/2+4rem))] lg:px-[max(4rem,calc((100vw-1440px)/2+4rem))]"
      >
        {CARDS.map((card) => (
          <Link
            key={card.key}
            href={card.href}
            data-card
            data-tilt
            data-cursor-label="Open"
            className="group flex min-h-[270px] w-[82vw] shrink-0 snap-start flex-col rounded-[3px] bg-[#F2F4F7] p-7 transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgba(14,27,50,0.35)] sm:w-[340px] lg:w-[343px]"
          >
            <h3 className="text-[28px] leading-[1.1] font-medium tracking-[-0.03em] text-[#0E1B32]">
              {card.title}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#5B6678]">{card.text}</p>
            {card.highlights.length > 0 && (
              <ul className="mt-4 list-disc space-y-1 pl-5 text-[14px] leading-[1.5] text-[#0E1B32]">
                {card.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <span className="mt-auto flex items-center gap-2 pt-8 text-[15px] font-medium text-[#0E1B32]">
              {card.planned ? "Coming soon, register interest" : "Learn more"}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </Link>
        ))}
        <div className="w-px shrink-0" aria-hidden="true" />
      </div>

      <SectionContainer>
        <div className="mt-10 flex items-center gap-3" role="tablist" aria-label="Service cards">
          {CARDS.map((card, i) => (
            <button
              key={card.key}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Show card ${i + 1}: ${card.title}`}
              onClick={() => goTo(i)}
              className={cn(
                "cursor-pointer rounded-full transition-all duration-300",
                active === i
                  ? "h-4 w-4 border border-[#1A9D8D] bg-[#2FBEA0]"
                  : "h-2.5 w-2.5 border border-[#0E1B32]/40 hover:border-[#0E1B32]"
              )}
            />
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
