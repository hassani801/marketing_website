import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Quiet label: small accent dot + sentence-case text (no uppercase tracking),
 * mirroring the restrained ad.boutique labelling.
 */
export function Eyebrow({
  children,
  surface = "light",
  className,
}: {
  children: ReactNode;
  surface?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 text-[15px]",
        surface === "dark" ? "text-white/80" : "text-[#5B6678]",
        className
      )}
    >
      <span className="inline-block h-2 w-2 rounded-full bg-[#2FBEA0]" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

/** Kept for API compatibility — the reference design uses no decorative rules. */
export function TenDotRule(props: {
  surface?: "light" | "dark";
  label?: string;
  className?: string;
}) {
  void props;
  return null;
}

/**
 * Two-voice display heading: line one in the medium-weight sans, line two in
 * italic serif in the SAME colour (the ad.boutique signature).
 */
export function DisplayHeading({
  lead,
  accent,
  as: Tag = "h2",
  size = "section",
  surface = "light",
  className,
}: {
  lead: ReactNode;
  accent?: ReactNode;
  as?: ElementType;
  size?: "hero" | "section" | "card";
  surface?: "light" | "dark";
  className?: string;
}) {
  const sizes = {
    hero: "text-[clamp(2.9rem,7.2vw,6.6rem)]",
    section: "text-[clamp(2.3rem,4.6vw,4.4rem)]",
    card: "text-[clamp(1.8rem,3vw,2.6rem)]",
  } as const;

  return (
    <Tag
      className={cn(
        sizes[size],
        surface === "dark" ? "text-white" : "text-[#0E1B32]",
        className
      )}
    >
      <span className="display-sans block">{lead}</span>
      {accent && (
        <span className="display-serif mt-[0.04em] block text-[1.04em]">{accent}</span>
      )}
    </Tag>
  );
}

export function Lead({
  children,
  surface = "light",
  className,
}: {
  children: ReactNode;
  surface?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-[620px] text-[17px] leading-[1.6] sm:text-[19px]",
        surface === "dark" ? "text-white/75" : "text-[#5B6678]",
        className
      )}
    >
      {children}
    </p>
  );
}

export function SectionContainer({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 sm:px-10 lg:px-16",
        size === "narrow" && "max-w-[1100px]",
        size === "default" && "max-w-[1440px]",
        size === "wide" && "max-w-[1600px]",
        className
      )}
    >
      {children}
    </div>
  );
}
