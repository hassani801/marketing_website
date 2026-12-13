"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { VideoId } from "@/data/videos";
import { VideoPlaceholder } from "@/components/media/VideoPlaceholder";
import { useIntroReady } from "@/components/intro/IntroLoader";
import {
  EDITORIAL_EASE,
  SplitTextReveal,
  useHydratedReducedMotion,
} from "@/components/motion/MotionPrimitives";

/**
 * Full-height dark hero in the reference layout: video background, two-voice
 * heading bottom-left, short paragraph, one CTA, optional facts on the right.
 */
export function PageHero({
  videoId,
  lead,
  accent,
  children,
  actions,
  aside,
  label,
}: {
  videoId?: VideoId;
  lead: string;
  accent: string;
  children: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  label: string;
}) {
  const introReady = useIntroReady();
  const reduced = useHydratedReducedMotion();

  return (
    <section
      data-surface="dark"
      aria-label={label}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0E1B32] text-white"
    >
      {videoId ? (
        <div className="absolute inset-0 z-0">
          <VideoPlaceholder id={videoId} overlay="hero" fillContainer />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(40% 35% at 82% 22%, rgba(47,190,160,0.22) 0%, rgba(47,190,160,0) 70%), #0E1B32",
          }}
        />
      )}

      <div
        key={introReady ? "ready" : "waiting"}
        className="intro-gate relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 sm:px-10 sm:pb-20 lg:px-16"
        style={{ visibility: introReady ? "visible" : "hidden" }}
      >
        <h1 className="max-w-[1100px] text-[clamp(2.7rem,6.4vw,6rem)] text-white">
          <span className="display-sans block">
            <SplitTextReveal text={lead} immediate delay={0.1} stagger={0.07} />
          </span>
          <span className="display-serif mt-[0.04em] block text-[1.04em]">
            <SplitTextReveal text={accent} immediate delay={0.3} stagger={0.07} />
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EDITORIAL_EASE }}
          >
            <div className="max-w-[620px] text-[17px] leading-[1.6] text-white/90 sm:text-[19px]">
              {children}
            </div>
            {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
          </motion.div>

          {aside && (
            <motion.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="text-[14px] text-white/85"
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
