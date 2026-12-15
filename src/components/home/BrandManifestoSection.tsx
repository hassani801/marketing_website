"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";

// Key words render bright; the rest stay muted — revealed word by word on scroll.
const SEGMENTS: Array<{ text: string; key?: boolean }> = [
  { text: "We manage" },
  { text: "eBay stores", key: true },
  { text: "and" },
  { text: "TikTok Shops,", key: true },
  { text: "build" },
  { text: "AdSense websites,", key: true },
  { text: "handle the" },
  { text: "daily operations", key: true },
  { text: "and report on them" },
  { text: "in plain language.", key: true },
  { text: "Our work is guided by" },
  { text: "long-term asset health.", key: true },
];

const WORDS = SEGMENTS.flatMap((seg) =>
  seg.text.split(" ").map((w) => ({ word: w, key: !!seg.key }))
);

function Word({
  word,
  isKey,
  progress,
  range,
}: {
  word: string;
  isKey: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={isKey ? "text-white" : "text-white/55"}
    >
      {word}{" "}
    </motion.span>
  );
}

export function BrandManifestoSection() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  return (
    <section
      id="brand-introduction"
      data-surface="dark"
      aria-label="What we do"
      className="bg-[#0E1B32] py-32 sm:py-40 lg:py-52"
    >
      <div className="mx-auto max-w-[1000px] px-6 text-center sm:px-10">
        <p
          ref={ref}
          className="text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.22] font-medium tracking-[-0.03em]"
        >
          {WORDS.map((w, i) =>
            reduced ? (
              <span key={i} className={w.key ? "text-white" : "text-white/55"}>
                {w.word}{" "}
              </span>
            ) : (
              <Word
                key={i}
                word={w.word}
                isKey={w.key}
                progress={scrollYProgress}
                range={[i / WORDS.length, Math.min(1, (i + 1.5) / WORDS.length)]}
              />
            )
          )}
        </p>
      </div>
    </section>
  );
}
