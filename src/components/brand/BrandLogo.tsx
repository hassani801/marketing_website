import { BRAND } from "@/data/brand";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  surface: "light" | "dark";
  className?: string;
}

/** The supplied Crestora Digital logo, in its light- or dark-surface version. */
export function BrandLogo({ surface, className }: BrandLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={surface === "dark" ? BRAND.logo.darkSrc : BRAND.logo.lightSrc}
      alt={BRAND.logo.alt}
      width={BRAND.logo.width}
      height={BRAND.logo.height}
      className={cn("h-11 w-auto select-none sm:h-12", className)}
    />
  );
}
