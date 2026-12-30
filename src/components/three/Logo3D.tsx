"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";
import { useSectionCovered } from "@/components/motion/StackSections";
import { cn } from "@/lib/cn";

const LogoCanvas = dynamic(() => import("@/components/three/LogoCanvas"), {
  ssr: false,
  loading: () => null,
});

/** The animated Crestora mark. Fills its box and only renders frames while on screen. */
export function Logo3D({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.15 });
  const covered = useSectionCovered();
  const reduced = useHydratedReducedMotion();
  return (
    <div ref={ref} className={cn("relative", className)} data-cursor-label="Move">
      <div className="absolute inset-0">
        <LogoCanvas active={inView && !covered} still={Boolean(reduced)} />
      </div>
    </div>
  );
}
