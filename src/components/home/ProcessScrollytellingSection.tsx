"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROCESS_STEPS, type ProcessStep } from "@/data/home";
import { EDITORIAL_EASE, Reveal } from "@/components/motion/MotionPrimitives";
import { DisplayHeading, Lead, SectionContainer } from "@/components/ui/Typography";

/** Line diagrams in the reference style: thin ink strokes, one accent node. */
function Diagram({ type }: { type: ProcessStep["diagramType"] }) {
  const ink = "#0E1B32";
  const label = { fill: "#5B6678", fontSize: 17, fontFamily: "var(--font-sans)" } as const;

  if (type === "alignment") {
    return (
      <svg viewBox="0 0 520 300" className="h-auto w-full" aria-hidden="true">
        {["Goals", "Asset fit", "Expectations", "Timeline"].map((t, i) => (
          <g key={t}>
            <text x="40" y={56 + i * 66} {...label}>{t}</text>
            <line x1="160" y1={50 + i * 66} x2="250" y2={50 + i * 66} stroke={ink} strokeWidth="2.5" />
          </g>
        ))}
        <line x1="250" y1="50" x2="250" y2="248" stroke={ink} strokeWidth="2.5" />
        <line x1="250" y1="150" x2="330" y2="150" stroke={ink} strokeWidth="2.5" />
        <rect x="330" y="114" width="72" height="72" rx="2" fill={ink} />
        <circle cx="366" cy="150" r="17" fill="#2FBEA0" />
        <circle cx="366" cy="150" r="8" fill="#1A9D8D" />
        <text x="366" y="222" textAnchor="middle" {...label} fill={ink}>Scope</text>
      </svg>
    );
  }
  if (type === "architecture") {
    return (
      <svg viewBox="0 0 520 300" className="h-auto w-full" aria-hidden="true">
        <rect x="60" y="40" width="400" height="220" fill="none" stroke={ink} strokeWidth="2.5" />
        <line x1="200" y1="40" x2="200" y2="260" stroke={ink} strokeWidth="2.5" />
        <line x1="200" y1="150" x2="460" y2="150" stroke={ink} strokeWidth="2.5" />
        <text x="130" y="156" textAnchor="middle" {...label}>Structure</text>
        <text x="330" y="100" textAnchor="middle" {...label}>Compliance</text>
        <text x="330" y="210" textAnchor="middle" {...label}>Reporting</text>
        <circle cx="200" cy="150" r="12" fill="#2FBEA0" stroke="#1A9D8D" strokeWidth="2" />
      </svg>
    );
  }
  if (type === "execution") {
    return (
      <svg viewBox="0 0 520 300" className="h-auto w-full" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <circle cx={70 + i * 95} cy="150" r={i === 4 ? 16 : 7} fill={i === 4 ? "#2FBEA0" : ink} />
            {i < 4 && (
              <line x1={82 + i * 95} y1="150" x2={153 + i * 95} y2="150" stroke={ink} strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
            )}
          </g>
        ))}
        {["Listings", "Orders", "Content", "Checks", "Healthy"].map((t, i) => (
          <text key={t} x={70 + i * 95} y="205" textAnchor="middle" {...label} fill={i === 4 ? ink : label.fill}>{t}</text>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 520 300" className="h-auto w-full" aria-hidden="true">
      <path d="M50 230 C 140 220, 180 160, 260 170 S 400 90, 470 70" fill="none" stroke={ink} strokeWidth="2.5" />
      <line x1="50" y1="250" x2="470" y2="250" stroke={ink} strokeOpacity="0.25" strokeWidth="1.5" />
      <circle cx="470" cy="70" r="12" fill="#2FBEA0" stroke="#1A9D8D" strokeWidth="2" />
      <text x="50" y="280" {...label}>Review</text>
      <text x="470" y="280" textAnchor="end" {...label}>Next priorities</text>
    </svg>
  );
}

export function ProcessScrollytellingSection() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            setActive(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const step = PROCESS_STEPS[active];
  const total = String(PROCESS_STEPS.length).padStart(2, "0");

  return (
    <section id="process" data-surface="light" className="bg-white py-28 sm:py-36 lg:py-44">
      <SectionContainer>
        <Reveal>
          <DisplayHeading lead="How does it start?" accent="Scope first, then execution." />
        </Reveal>
        <Reveal delay={0.08}>
          <Lead className="mt-8">
            No vague promises. We agree on scope, structure and reporting before any work on your
            asset begins, then we take over the daily routine.
          </Lead>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-8">
          {/* Sticky visual card */}
          <div className="hidden lg:block">
            <div className="sticky top-24 flex h-[calc(100svh-8rem)] max-h-[640px] flex-col rounded-[2px] bg-[#F2F4F7] p-10">
              <div className="flex items-start justify-between">
                <div className="flex items-end gap-3">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={step.index}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="serif-upright text-[84px] leading-[0.8] text-[#0E1B32]"
                    >
                      {step.index}
                    </motion.span>
                  </AnimatePresence>
                  <span className="pb-1 text-[15px] text-[#5B6678]">/{total}</span>
                </div>
                <div className="text-right">
                  <p className="text-[15px] font-semibold text-[#0E1B32]">{step.title} {step.italicWord}</p>
                </div>
              </div>
              <div className="flex flex-1 items-center justify-center px-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step.diagramType}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="w-full max-w-[460px]"
                  >
                    <Diagram type={step.diagramType} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Step texts */}
          <div className="lg:pl-8">
            {PROCESS_STEPS.map((s, i) => (
              <div
                key={s.index}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-index={i}
                className="flex min-h-[auto] flex-col justify-center border-t border-[#0E1B32]/10 py-12 first:border-t-0 first:pt-0 lg:min-h-[70svh] lg:border-t-0 lg:py-0"
              >
                <span className="text-[15px] text-[#5B6678]">{s.index}</span>
                <h3 className="mt-2 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em] text-[#0E1B32]">
                  {s.title} <span className="display-serif">{s.italicWord}</span>
                </h3>
                <p className="mt-6 max-w-[540px] text-[17px] leading-[1.6] text-[#0E1B32]/85">{s.summary}</p>
                <ul className="mt-8 grid max-w-[560px] grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                  {s.details.map((d) => (
                    <li key={d} className="flex gap-3 text-[15px] leading-snug text-[#0E1B32]">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E1B32]" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 rounded-[2px] bg-[#F2F4F7] p-6 lg:hidden">
                  <Diagram type={s.diagramType} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
