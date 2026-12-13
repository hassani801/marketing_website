"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/cn";

export const EDITORIAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/**
 * Hydration-safe prefers-reduced-motion hook.
 * Returns `false` during SSR and initial hydration pass so server and client
 * trees match identically (preventing React hydration error #418), then syncs
 * immediately to the real OS preference and updates dynamically on change.
 */
export function useHydratedReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: RevealProps) {
  const prefersReduced = useHydratedReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function SplitTextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: SplitTextRevealProps) {
  const prefersReduced = useHydratedReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn("inline", className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pt-[0.04em] -mt-[0.04em] pb-[0.18em] -mb-[0.18em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "105%", opacity: 0 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: { once: true, amount: 0.2 },
                })}
            transition={{
              duration: 0.72,
              delay: delay + index * stagger,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function ScrubWord({
  word,
  progress,
  range,
  accent,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={cn(
        "inline-block will-change-[opacity]",
        accent ? "font-editorial-italic text-[#2FBEA0]" : "text-white"
      )}
    >
      {word}
      {"\u00A0"}
    </motion.span>
  );
}

interface ScrollScrubTextProps {
  text: string;
  accentWords?: string[];
  className?: string;
}

export function ScrollScrubText({
  text,
  accentWords = [],
  className,
}: ScrollScrubTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.42"],
  });

  const words = text.split(" ");
  const normalizedAccents = new Set(
    accentWords.map((w) => w.toLowerCase().replace(/[.,]/g, ""))
  );

  if (prefersReduced) {
    return (
      <p ref={containerRef} className={className}>
        {words.map((word, index) => {
          const clean = word.toLowerCase().replace(/[.,]/g, "");
          const isAccent = normalizedAccents.has(clean);
          return (
            <span
              key={`${word}-${index}`}
              className={
                isAccent
                  ? "font-editorial-italic text-[#2FBEA0]"
                  : "text-white"
              }
            >
              {word}{" "}
            </span>
          );
        })}
      </p>
    );
  }

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1.35 / words.length);
        const clean = word.toLowerCase().replace(/[.,]/g, "");
        const isAccent = normalizedAccents.has(clean);

        return (
          <ScrubWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            accent={isAccent}
          />
        );
      })}
    </p>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxFrame({
  children,
  offset = 24,
  className,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (prefersReduced) {
    return (
      <div ref={ref} className={cn("overflow-hidden", className)}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div
        style={{ y, scale: 1.09 }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function PageEntrance({ children }: { children: ReactNode }) {
  const prefersReduced = useHydratedReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
