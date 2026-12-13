"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "framer-motion";

const RingsCanvas = dynamic(() => import("@/components/three/RingsCanvas"), {
  ssr: false,
  loading: () => null,
});

/** Lazy WebGL rings; only renders frames while on screen. */
export function Rings3D({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "150px 0px" });
  return (
    <div ref={ref} className={className} data-cursor-label="Move">
      <div className="h-[300px] sm:h-[380px]">
        <RingsCanvas active={inView} />
      </div>
      <div className="mt-2 flex justify-between text-[13px] text-[#5B6678]">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#1B3052]" aria-hidden="true" /> Capital
        </span>
        <span className="flex items-center gap-2">
          Capability <span className="h-2 w-2 rounded-full bg-[#2FBEA0]" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
