"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { VideoPlaceholder } from "@/components/media/VideoPlaceholder";
import { DotLink } from "@/components/ui/Button";
import { useIntroReady } from "@/components/intro/IntroLoader";
import {
  EDITORIAL_EASE,
  SplitTextReveal,
  useHydratedReducedMotion,
} from "@/components/motion/MotionPrimitives";

export function HomeHero() {
  const [paused, setPaused] = useState(false);
  const prefersReduced = useHydratedReducedMotion();
  // Hold the entrance animation until the intro loader starts to slide away.
  const introReady = useIntroReady();

  return (
    <section
      data-surface="dark"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#141A22] text-white"
    >
      <div className="absolute inset-0 z-0">
        <div className="hidden h-full w-full md:block">
          <VideoPlaceholder id="HOME_HERO_VIDEO" overlay="hero" fillContainer paused={paused} />
        </div>
        <div className="block h-full w-full md:hidden">
          <VideoPlaceholder id="HOME_HERO_VIDEO_MOBILE" overlay="hero" fillContainer paused={paused} />
        </div>
      </div>

      <div
        key={introReady ? "ready" : "waiting"}
        className="intro-gate relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16"
        style={{ visibility: introReady ? "visible" : "hidden" }}
      >
        <h1 className="text-[clamp(2.9rem,7.2vw,6.6rem)] text-white">
          <span className="display-sans block">
            <SplitTextReveal text="Connecting Capital" immediate delay={0.1} stagger={0.08} />
          </span>
          <span className="display-serif mt-[0.04em] block text-[1.04em]">
            <SplitTextReveal text="with Capability." immediate delay={0.3} stagger={0.08} />
          </span>
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EDITORIAL_EASE }}
          className="mt-8 max-w-[640px] text-[17px] leading-[1.6] text-white/90 sm:text-[19px]"
        >
          Crestora Digital builds and manages digital assets: eBay stores and Google AdSense
          publishing properties, run with dedicated handling and transparent reporting.
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62, ease: EDITORIAL_EASE }}
          className="mt-10 flex items-center justify-between"
        >
          <DotLink href="/contact" surface="dark">
            Start a conversation
          </DotLink>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Play background video" : "Pause background video"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white/80 transition-colors hover:border-white hover:text-white"
          >
            {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
