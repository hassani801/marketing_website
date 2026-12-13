"use client";

import { useState } from "react";
import { BRAND } from "@/data/brand";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  surface: "light" | "dark";
  className?: string;
  compact?: boolean;
}

/**
 * BrandLogo — Strictly follows Crestora Digital's logo rule:
 * - Never redraws, recolors, recreates, or distorts the official logo.
 * - When the official logo files are supplied at /public/brand/ and
 *   BRAND.logo.status === "supplied", renders the exact supplied artwork.
 * - While awaiting the original logo files, renders an explicitly documented
 *   architectural placeholder slot requesting the official brand asset.
 */
export function BrandLogo({
  surface,
  className,
  compact = false,
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  const src =
    surface === "dark" ? BRAND.logo.darkSrc : BRAND.logo.lightSrc;

  const shouldRenderSuppliedLogo =
    BRAND.logo.status === "supplied" && !imageError;

  if (shouldRenderSuppliedLogo) {
    return (
      <span
        className={cn("inline-flex items-center", className)}
        data-logo-status="supplied"
        data-logo-surface={surface}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={BRAND.logo.alt}
          width={BRAND.logo.width}
          height={BRAND.logo.height}
          onError={() => setImageError(true)}
          className={cn(
            "w-auto object-contain select-none",
            compact ? "h-7" : "h-8 sm:h-9"
          )}
        />
      </span>
    );
  }

  const isDark = surface === "dark";

  // Placeholder until the official logo files are supplied: a plain wordmark
  // set in the site typeface, sized like the reference wordmark.
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium tracking-[-0.03em] select-none",
        compact ? "text-[20px]" : "text-[22px] sm:text-[25px]",
        isDark ? "text-white" : "text-[#0E1B32]",
        className
      )}
      data-logo-status="placeholder"
      data-logo-surface={surface}
      data-logo-expected-src={src}
    >
      Crestora Digital
    </span>
  );
}
