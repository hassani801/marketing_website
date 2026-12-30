"use client";

import {
  Children,
  createContext,
  createRef,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/cn";

const CoveredContext = createContext(false);

/** True while the next section fully hides this one: videos and 3D scenes can stop. */
export function useSectionCovered() {
  return useContext(CoveredContext);
}

/**
 * Overlapping scroll: every section sticks once its bottom reaches the bottom
 * of the screen, and the next section slides over it like a card while the
 * covered one recedes (scales down and dims). Sections taller than the screen
 * scroll normally first, so long content is never cut off.
 */
function StackItem({
  children,
  index,
  nextRef,
  selfRef,
  isLast,
}: {
  children: ReactNode;
  index: number;
  nextRef: RefObject<HTMLDivElement | null>;
  selfRef: RefObject<HTMLDivElement | null>;
  isLast: boolean;
}) {
  const reduced = useHydratedReducedMotion();
  const [top, setTop] = useState(0);
  // Phones: skip the shrink (rescaling a whole section each frame is costly
  // on mobile GPUs) and keep only the cheap dimming overlay.
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setLite(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = selfRef.current;
    if (!el) return;
    // Use the stable (smallest) viewport height so the mobile address bar
    // showing/hiding never makes the stacked sections jump.
    let width = window.innerWidth;
    let viewH = window.innerHeight;
    const measure = () => setTop(Math.min(0, viewH - el.offsetHeight));
    const onResize = () => {
      if (window.innerWidth === width && Math.abs(window.innerHeight - viewH) < 200) return;
      width = window.innerWidth;
      viewH = window.innerHeight;
      measure();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [selfRef]);

  // Progress of the NEXT section travelling from the bottom of the screen to the top.
  const { scrollYProgress } = useScroll({
    target: isLast ? selfRef : nextRef,
    offset: ["start end", "start start"],
  });
  const [covered, setCovered] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setCovered(!isLast && v >= 1));
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.55]);
  const animate = !isLast && !reduced;

  return (
    <motion.div
      ref={selfRef}
      className={cn("relative", index > 0 && "stack-card")}
      style={{
        position: "sticky",
        top,
        zIndex: index + 1,
        scale: animate && !lite ? scale : 1,
        // Scale the painted layer instead of repainting the whole section every frame.
        willChange: animate && !lite ? "transform" : undefined,
        transformOrigin: "50% calc(100% - 50vh)",
      }}
    >
      <CoveredContext.Provider value={covered}>{children}</CoveredContext.Provider>
      {animate && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[60] bg-[#050b16]"
          style={{ opacity: dim }}
        />
      )}
    </motion.div>
  );
}

export function StackSections({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  // One stable ref object per item.
  const count = items.length;
  const [refs] = useState(() =>
    Array.from({ length: count }, () => createRef<HTMLDivElement>())
  );

  return (
    <div className="relative">
      {items.map((child, i) => (
        <StackItem
          key={i}
          index={i}
          selfRef={refs[i]}
          nextRef={refs[i + 1] ?? refs[i]}
          isLast={i === items.length - 1}
        >
          {child}
        </StackItem>
      ))}
    </div>
  );
}
