"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { EDITORIAL_EASE, useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";
import { useSectionCovered } from "@/components/motion/StackSections";
import { DotLink } from "@/components/ui/Button";

// WebGL only exists in the browser.
const StoryCanvas = dynamic(() => import("@/components/three/StoryCanvas"), {
  ssr: false,
  loading: () => null,
});

const CHAPTERS = [
  {
    key: "Capital",
    lead: "Every digital asset",
    accent: "starts with an owner.",
    body: "You bring the store, the website or the capital to build one. Around it sit dozens of jobs that someone has to do: listings, orders, suppliers, content, support.",
  },
  {
    key: "Capability",
    lead: "Capability gives it",
    accent: "structure.",
    body: "We put every job in its place: listing standards, supplier checks, content plans and policy compliance, all agreed in writing.",
  },
  {
    key: "Operations",
    lead: "Daily operations",
    accent: "keep it moving.",
    body: "Orders shipped, creators briefed, pages published, returns handled. The routine runs every day without landing on your desk.",
  },
  {
    key: "Reporting",
    lead: "Reporting makes it",
    accent: "visible.",
    body: "You see the work platform by platform: what was done, how each asset is doing and what comes next. Plain language, no inflated numbers.",
  },
];

export function StorySection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "200px 0px" });
  const covered = useSectionCovered();
  const reducedMotion = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [chapter, setChapter] = useState(0);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const c = Math.min(CHAPTERS.length - 1, Math.floor(v * CHAPTERS.length));
    setChapter((prev) => (prev === c ? prev : c));
  });

  const current = CHAPTERS[chapter];

  return (
    <section
      ref={ref}
      id="story"
      data-surface="dark"
      aria-label="How Crestora Digital works, in four chapters"
      className="relative h-[460svh] bg-[#0A1426]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* depth: a soft teal glow behind the object */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(45% 55% at 68% 50%, rgba(47,190,160,0.16) 0%, rgba(47,190,160,0) 70%), radial-gradient(80% 60% at 50% 110%, rgba(27,48,82,0.9) 0%, rgba(10,20,38,0) 70%), #0A1426",
          }}
        />
        <div className="absolute inset-x-0 top-[8%] bottom-[47%] max-md:[@media(max-height:700px)]:top-[10%] max-md:[@media(max-height:700px)]:bottom-[56%] md:inset-0">
          <StoryCanvas progress={scrollYProgress} active={inView && !covered} reducedMotion={reducedMotion} />
        </div>

        {/* chapter text */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-6 pb-[clamp(4rem,11svh,6.75rem)] max-md:[@media(max-height:700px)]:pb-22 sm:px-10 md:justify-center md:pb-0 lg:px-16">
          <div className="pointer-events-auto max-w-[520px] rounded-[2px] bg-[#0A1426]/90 p-3 sm:p-5 md:w-[49%] md:max-w-[600px] md:bg-transparent md:p-0">
            <p className="flex items-center gap-3 text-[14px] text-white/60">
              <span className="serif-upright text-[22px] leading-none text-white">0{chapter + 1}</span>
              <span>/04</span>
              <span className="h-px w-10 bg-white/25" />
              <span>{current.key}</span>
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reducedMotion ? 0 : -22 }}
                transition={{ duration: reducedMotion ? 0 : 0.42, ease: EDITORIAL_EASE }}
              >
                <h2 className="mt-3 text-[clamp(2.3rem,4.4vw,4.2rem)] text-white max-md:[@media(max-height:700px)]:text-[2rem] md:mt-6">
                  <span className="display-sans block">{current.lead}</span>
                  <span className="display-serif mt-[0.04em] block text-[1.04em]">{current.accent}</span>
                </h2>
                <p className="mt-3 max-w-[520px] text-[17px] leading-[1.6] text-white/75 max-md:[@media(max-height:700px)]:text-[15px] md:mt-6">{current.body}</p>
                {chapter === CHAPTERS.length - 1 && (
                  <DotLink href="/contact" surface="dark" className="mt-4 md:mt-8">
                    Start a conversation
                  </DotLink>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* progress rail */}
        <div className="absolute top-1/2 right-6 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 sm:flex lg:right-12">
          {CHAPTERS.map((c, i) => (
            <span
              key={c.key}
              className={
                i === chapter
                  ? "h-3 w-3 rounded-full border border-[#1A9D8D] bg-[#2FBEA0] shadow-[0_0_14px_rgba(47,190,160,0.8)] transition-all"
                  : "h-2 w-2 rounded-full bg-white/30 transition-all"
              }
            />
          ))}
        </div>
        <div className="absolute right-0 bottom-0 left-0 z-10 h-[2px] bg-white/10">
          <motion.div className="h-full bg-[#2FBEA0]" style={{ width: bar }} />
        </div>
      </div>
    </section>
  );
}
