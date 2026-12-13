"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import {
  EDITORIAL_EASE,
  useHydratedReducedMotion,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Arc transition — a huge circle of the next colour rising on scroll */
/* ------------------------------------------------------------------ */
export function ArcTransition({
  from,
  to,
  surface,
  className,
}: {
  from: string;
  to: string;
  /** header polarity while this block is under the header */
  surface: "light" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0.05, 0.7], ["48vh", "0vh"]);
  const scale = useTransform(scrollYProgress, [0.05, 0.7], [0.85, 1]);

  return (
    <div
      ref={ref}
      data-surface={surface}
      aria-hidden="true"
      className={cn("relative h-[62vh] overflow-hidden sm:h-[78vh]", className)}
      style={{ background: from }}
    >
      <motion.div
        className="absolute top-[22%] left-1/2 aspect-square w-[260vw] rounded-full sm:w-[190vw]"
        style={{
          background: to,
          x: "-50%",
          y: reduced ? "0vh" : y,
          scale: reduced ? 1 : scale,
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll-revealed statement (muted words light up one by one)        */
/* ------------------------------------------------------------------ */
function RevealWord({
  word,
  strong,
  progress,
  range,
  surface,
}: {
  word: string;
  strong: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  surface: "light" | "dark";
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const tone =
    surface === "dark"
      ? strong
        ? "text-white"
        : "text-white/55"
      : strong
        ? "text-[#0E1B32]"
        : "text-[#0E1B32]/50";
  return (
    <motion.span style={{ opacity }} className={tone}>
      {word}{" "}
    </motion.span>
  );
}

export function ScrollStatement({
  segments,
  surface = "light",
  className,
}: {
  segments: Array<{ text: string; strong?: boolean }>;
  surface?: "light" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = segments.flatMap((s) =>
    s.text.split(" ").map((w) => ({ w, strong: !!s.strong }))
  );

  return (
    <p
      ref={ref}
      className={cn(
        "mx-auto max-w-[900px] text-center text-[clamp(1.7rem,3vw,2.7rem)] leading-[1.25] tracking-[-0.025em]",
        className
      )}
    >
      {words.map((item, i) =>
        reduced ? (
          <span
            key={i}
            className={
              surface === "dark"
                ? item.strong
                  ? "text-white"
                  : "text-white/55"
                : item.strong
                  ? "text-[#0E1B32]"
                  : "text-[#0E1B32]/50"
            }
          >
            {item.w}{" "}
          </span>
        ) : (
          <RevealWord
            key={i}
            word={item.w}
            strong={item.strong}
            progress={scrollYProgress}
            range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}
            surface={surface}
          />
        )
      )}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Large link rows: "Start a conversation →"                           */
/* ------------------------------------------------------------------ */
export function LinkRows({
  items,
}: {
  items: Array<{ label: string; href: string; external?: boolean }>;
}) {
  return (
    <ul className="divide-y divide-[#0E1B32]/10 border-y border-[#0E1B32]/10">
      {items.map((item) => {
        const inner = (
          <>
            <span className="text-[clamp(1.6rem,3vw,2.6rem)] leading-tight tracking-[-0.03em] text-[#0E1B32]">
              {item.label}
            </span>
            <ArrowRight
              className="h-7 w-7 shrink-0 text-[#0E1B32] transition-transform duration-300 group-hover:translate-x-1.5"
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </>
        );
        const cls =
          "group flex items-center justify-between gap-6 py-6 transition-colors sm:py-7";
        return (
          <li key={item.label}>
            {item.external ? (
              <a href={item.href} className={cls}>
                {inner}
              </a>
            ) : (
              <Link href={item.href} className={cls}>
                {inner}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Card accordion (white cards on paper)                               */
/* ------------------------------------------------------------------ */
export function CardAccordion({
  items,
}: {
  items: Array<{ id: string; question: string; answer: ReactNode }>;
}) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="space-y-2">
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id} className="rounded-[2px] bg-white">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`acc-${item.id}`}
              onClick={() => setOpen(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left sm:px-7"
            >
              <span className="text-[17px] font-medium text-[#0E1B32] sm:text-[18px]">
                {item.question}
              </span>
              <Plus
                aria-hidden="true"
                strokeWidth={1.5}
                className={cn(
                  "h-5 w-5 shrink-0 text-[#0E1B32] transition-transform duration-300",
                  isOpen && "rotate-45"
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`acc-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <div className="max-w-[640px] px-6 pb-6 text-[15px] leading-[1.65] text-[#5B6678] sm:px-7">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Photo card with a soft scroll parallax                              */
/* ------------------------------------------------------------------ */
export function ParallaxPhoto({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  strength = 40,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength]);
  return (
    <motion.div
      ref={ref}
      style={{ y: reduced ? 0 : y }}
      className={cn("relative overflow-hidden rounded-[2px] bg-[#F2F4F7]", className)}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Ten-dot progress rule (filled dots + one accent)                    */
/* ------------------------------------------------------------------ */
export function DotProgress({
  total = 12,
  filled = 12,
  surface = "light",
}: {
  total?: number;
  filled?: number;
  surface?: "light" | "dark";
}) {
  return (
    <div className="flex items-center gap-[5px]" aria-hidden="true">
      {Array.from({ length: total }).map((_, i) => {
        const last = i === filled - 1;
        return (
          <span
            key={i}
            className={cn(
              "h-[7px] w-[7px] rounded-full",
              last
                ? "border border-[#1A9D8D] bg-[#2FBEA0]"
                : i < filled
                  ? surface === "dark"
                    ? "bg-white"
                    : "bg-[#0E1B32]"
                  : surface === "dark"
                    ? "bg-white/20"
                    : "bg-[#0E1B32]/15"
            )}
          />
        );
      })}
    </div>
  );
}
