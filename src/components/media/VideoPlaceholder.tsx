"use client";

import { useEffect, useRef, useState } from "react";
import { Film } from "lucide-react";
import {
  VIDEO_ASSETS,
  type VideoAspectRatio,
  type VideoId,
  type VideoVisualTheme,
} from "@/data/videos";
import { useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";
import { useSectionCovered } from "@/components/motion/StackSections";
import { cn } from "@/lib/cn";

export type VideoOverlayVariant = "hero" | "editorial" | "card" | "subtle" | "none";

export interface VideoPlaceholderProps {
  id: VideoId;
  aspectRatio?: VideoAspectRatio;
  location?: string;
  description?: string;
  overlay?: VideoOverlayVariant;
  /** Fill parent container height/width instead of enforcing aspect-ratio box */
  fillContainer?: boolean;
  /** Pause CSS ambient motion or video playback */
  paused?: boolean;
  /** Show dev badge in development mode (defaults to true) */
  showDevBadge?: boolean;
  className?: string;
}

const ASPECT_CLASSES: Record<VideoAspectRatio, string> = {
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
  "4:5": "aspect-[4/5]",
};

const THEME_SCENES: Record<VideoVisualTheme, { base: string; layers: string }> = {
  "architectural-horizon": {
    base: "#1d2530",
    layers:
      "radial-gradient(60% 45% at 72% 30%, rgba(214,222,230,0.55) 0%, rgba(214,222,230,0) 70%), radial-gradient(70% 40% at 30% 85%, rgba(20,26,34,0.9) 0%, rgba(20,26,34,0) 70%), linear-gradient(180deg, #8d98a4 0%, #4b5663 45%, #1b222b 100%)",
  },
  "architectural-vertical": {
    base: "#1d2530",
    layers:
      "radial-gradient(80% 35% at 50% 25%, rgba(225,229,233,0.6) 0%, rgba(225,229,233,0) 70%), linear-gradient(180deg, #9aa3ad 0%, #59636f 40%, #171d25 100%)",
  },
  "global-network": {
    base: "#2a2620",
    layers:
      "radial-gradient(45% 55% at 30% 35%, rgba(244,226,196,0.75) 0%, rgba(244,226,196,0) 70%), radial-gradient(50% 60% at 78% 60%, rgba(150,110,72,0.55) 0%, rgba(150,110,72,0) 70%), linear-gradient(160deg, #d8c7aa 0%, #8a7358 50%, #3a3026 100%)",
  },
  "commerce-operations": {
    base: "#26292c",
    layers:
      "radial-gradient(55% 45% at 40% 30%, rgba(235,232,226,0.75) 0%, rgba(235,232,226,0) 70%), linear-gradient(170deg, #c9c4ba 0%, #8b8a86 45%, #3a3d42 100%)",
  },
  "editorial-publishing": {
    base: "#1f2a33",
    layers:
      "radial-gradient(50% 40% at 65% 35%, rgba(47,190,160,0.35) 0%, rgba(47,190,160,0) 70%), radial-gradient(60% 50% at 30% 70%, rgba(200,210,220,0.45) 0%, rgba(200,210,220,0) 70%), linear-gradient(165deg, #6f8494 0%, #33495a 50%, #142029 100%)",
  },
  "executive-atelier": {
    base: "#2b2a27",
    layers:
      "radial-gradient(55% 50% at 75% 30%, rgba(250,246,238,0.8) 0%, rgba(250,246,238,0) 70%), linear-gradient(120deg, #6c6a64 0%, #a9a49a 55%, #e2ddd2 100%)",
  },
  "structured-capability": {
    base: "#1b2129",
    layers:
      "radial-gradient(60% 40% at 50% 70%, rgba(255,214,160,0.35) 0%, rgba(255,214,160,0) 70%), linear-gradient(180deg, #5d6874 0%, #2f3742 55%, #11161c 100%)",
  },
};

/** Soft, photographic-feeling light study used until real footage is supplied. */
function ArchitecturalVisualLayer({
  theme,
  paused,
}: {
  theme: VideoVisualTheme;
  paused: boolean;
}) {
  const scene = THEME_SCENES[theme];
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", paused && "crestora-paused")}
      style={{ backgroundColor: scene.base }}
      aria-hidden="true"
    >
      <div
        className="animate-crestora-drift absolute -inset-[12%]"
        style={{ background: scene.layers, filter: "blur(2px)" }}
      />
      <div
        className="animate-crestora-sweep absolute inset-y-0 -left-1/3 w-1/2"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.10) 50%, rgba(255,255,255,0) 100%)",
        }}
      />
    </div>
  );
}

export function VideoPlaceholder({
  id,
  aspectRatio,
  location,
  description,
  overlay = "editorial",
  fillContainer = false,
  paused = false,
  showDevBadge = false,
  className,
}: VideoPlaceholderProps) {
  const spec = VIDEO_ASSETS[id];
  const resolvedAspect = aspectRatio ?? spec.aspectRatio;
  const resolvedLocation = location ?? spec.location;
  const resolvedDescription = description ?? spec.description;
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useHydratedReducedMotion();

  const isDevelopment = process.env.NODE_ENV === "development";
  const shouldPlayVideo = spec.status === "ready" && !videoFailed;
  // Decode only the videos a visitor can see.
  const [onScreen, setOnScreen] = useState(false);
  const covered = useSectionCovered();
  const effectivelyPaused = paused || prefersReduced || !onScreen || covered;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), {
      rootMargin: "100px 0px",
    });
    io.observe(video);
    return () => io.disconnect();
  }, [shouldPlayVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldPlayVideo) return;
    if (effectivelyPaused) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Autoplay may be blocked by browser policy; keep poster/frame visible.
        });
      }
    }
  }, [effectivelyPaused, shouldPlayVideo]);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#0E1B32]",
        fillContainer ? "h-full w-full" : ASPECT_CLASSES[resolvedAspect],
        className
      )}
      data-video-id={id}
      data-video-location={resolvedLocation}
      data-video-aspect={resolvedAspect}
      data-video-file={spec.src}
      data-video-status={shouldPlayVideo ? "ready" : "placeholder"}
      role="img"
      aria-label={`${resolvedLocation}: ${resolvedDescription}`}
    >
      {shouldPlayVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={spec.src}
          poster={spec.posterSrc}
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <ArchitecturalVisualLayer
          theme={spec.visualTheme}
          paused={effectivelyPaused}
        />
      )}

      {/* Intended Dark-Navy Overlay / Scrim Treatments */}
      {overlay === "hero" && (
        <>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,14,20,0.35) 0%, rgba(10,14,20,0.10) 35%, rgba(10,14,20,0.55) 70%, rgba(10,14,20,0.92) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,14,20,0.55) 0%, rgba(10,14,20,0.15) 55%, rgba(10,14,20,0) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}

      {overlay === "editorial" && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,27,50,0.34) 0%, rgba(14,27,50,0.18) 45%, rgba(14,27,50,0.78) 100%)",
          }}
          aria-hidden="true"
        />
      )}

      {overlay === "card" && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,14,20,0) 0%, rgba(10,14,20,0) 60%, rgba(10,14,20,0.45) 100%)",
          }}
          aria-hidden="true"
        />
      )}

      {overlay === "subtle" && (
        <div
          className="pointer-events-none absolute inset-0 bg-[#0E1B32]/25"
          aria-hidden="true"
        />
      )}

      {/* Development-mode Video Placeholder Metadata Badge */}
      {showDevBadge && isDevelopment && !shouldPlayVideo && (
        <div
          className="pointer-events-none absolute top-4 right-4 z-20 max-w-[290px] rounded-[4px] border border-[#2FBEA0]/40 bg-[#091324]/85 px-3 py-2 text-left text-[11px] text-white backdrop-blur-md"
          aria-hidden="true"
        >
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.08em] text-[#2FBEA0]">
            <Film className="h-3 w-3 shrink-0" />
            <span>{id}</span>
            <span className="ml-auto text-white/70">{resolvedAspect}</span>
          </div>
          <p className="mt-1 truncate text-[10px] text-[#B8C5D6]">
            {spec.sceneLabel}
          </p>
          <p className="mt-0.5 truncate font-mono text-[9px] text-white/55">
            public{spec.src}
          </p>
        </div>
      )}
    </div>
  );
}
