"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { VideoPlaceholder } from "@/components/media/VideoPlaceholder";
import { useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";

/**
 * Scroll-to-zoom media: an inset frame grows to full-bleed as you scroll,
 * with a large serif figure + caption pinned bottom-left (reference pattern).
 */
export function ApproachZoomSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const inset = useTransform(scrollYProgress, [0, 0.6], ["12%", "0%"]);
  const radius = useTransform(scrollYProgress, [0, 0.6], [4, 0]);
  const clipPath = useMotionTemplate`inset(${inset} ${inset} ${inset} ${inset} round ${radius}px)`;
  const captionOpacity = useTransform(scrollYProgress, [0.35, 0.65], [0, 1]);

  return (
    <section ref={ref} data-surface="light" aria-label="Our approach" className="relative h-[220vh] bg-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={reduced ? undefined : { clipPath }}
        >
          <VideoPlaceholder id="HOME_APPROACH_ZOOM_VIDEO" overlay="card" fillContainer />
        </motion.div>

        <motion.div
          style={reduced ? undefined : { opacity: captionOpacity }}
          className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1440px] flex-col gap-3 px-6 pb-14 text-white sm:px-10 sm:pb-16 lg:flex-row lg:items-end lg:gap-6 lg:px-10"
        >
          <span className="serif-upright text-[clamp(4.5rem,11vw,10rem)] leading-[0.85]">
            2 asset classes,
          </span>
          <span className="max-w-[460px] pb-2 text-[17px] leading-snug text-white/90 sm:text-[20px]">
            one operating standard: eBay stores and Google AdSense publishing, run the same disciplined way.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
