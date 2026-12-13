"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";

type Tile =
  | { kind: "video"; src: string; poster: string; label: string }
  | { kind: "image"; src: string; label: string };

const V = (name: string, label: string): Tile => ({
  kind: "video",
  src: `/videos/${name}.mp4`,
  poster: `/videos/posters/${name}.jpg`,
  label,
});
const I = (src: string, label: string): Tile => ({ kind: "image", src, label });

/** Five tilted columns of real footage and stills, drifting at different speeds. */
const COLUMNS: Tile[][] = [
  [I("/images/services/wall-products.jpg", "Products lined up on a table"), V("services-ebay", "Placing a parcel on the packing table"), I("/images/about/gallery-3.jpg", "Organised shelves")],
  [V("home-adsense-publishing", "Editorial work"), I("/images/services/wall-checklist.jpg", "Laptop with a checklist"), V("home-hero-desktop", "Morning corridor")],
  [I("/images/about/focus-owners.jpg", "Reviewing a business plan"), V("services-upcoming", "Sunrise over an empty office floor"), I("/images/insights/ebay-wholesale-vs-dropshipping.jpg", "Wholesale cartons and a parcel")],
  [V("services-adsense", "Writing desk at dawn"), I("/images/services/wall-folder.jpg", "Report folder and coffee"), V("home-approach-zoom", "Study in late light")],
  [I("/images/about/focus-commerce.jpg", "Labelling a parcel"), V("home-ebay-commerce", "Packing an order"), I("/images/about/focus-reporting.jpg", "Report with pen and glasses")],
];

function TileView({ tile, paused }: { tile: Tile; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused]);

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] bg-[#E4E8EE] shadow-[0_18px_40px_-24px_rgba(14,27,50,0.45)]">
      {tile.kind === "video" ? (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          src={tile.src}
          poster={tile.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={tile.label}
        />
      ) : (
        <Image src={tile.src} alt={tile.label} fill sizes="22vw" className="object-cover" />
      )}
    </div>
  );
}

function Column({
  tiles,
  progress,
  speed,
  paused,
}: {
  tiles: Tile[];
  progress: MotionValue<number>;
  speed: number;
  paused: boolean;
}) {
  const y = useTransform(progress, [0, 1], [speed, -speed]);
  return (
    <motion.div style={{ y }} className="flex flex-col gap-4">
      {tiles.map((t) => (
        <TileView key={t.src} tile={t} paused={paused} />
      ))}
    </motion.div>
  );
}

export function WorkWall() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useHydratedReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const paused = userPaused || reduced || !inView;

  // Only load and play the footage while the wall is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const speeds = [60, -40, 90, -70, 50];

  return (
    <div>
      <button
        type="button"
        onClick={() => setUserPaused((p) => !p)}
        aria-pressed={userPaused}
        className="inline-flex cursor-pointer items-center gap-3 text-[15px] text-[#0E1B32]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E1B32] text-[#2FBEA0]">
          {userPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
        </span>
        {userPaused ? "Play videos" : "Pause videos"}
      </button>

      <div ref={ref} className="relative mt-12 h-[70vh] min-h-[460px] overflow-hidden sm:h-[88vh]">
        <div className="absolute top-1/2 left-1/2 grid w-[150%] -translate-x-1/2 -translate-y-1/2 -rotate-[8deg] grid-cols-5 gap-4 sm:w-[118%]">
          {COLUMNS.map((tiles, i) => (
            <Column
              key={i}
              tiles={tiles}
              progress={scrollYProgress}
              speed={reduced ? 0 : speeds[i]}
              paused={paused}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
