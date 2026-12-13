"use client";

import type { MouseEvent, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary-dark"
  | "secondary-dark"
  | "primary-light"
  | "secondary-light";

export type ButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  /** Small accent dot before the label (ad.boutique signature). Defaults on for primary variants. */
  showDot?: boolean;
  className?: string;
  children: ReactNode;
}

export interface ButtonLinkProps extends SharedProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
}

export interface ActionButtonProps extends SharedProps {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  "aria-label"?: string;
}

/*
 * Flat, quiet buttons: 2px radius, regular weight, sentence case.
 * primary-dark  = paper fill on dark surfaces
 * secondary-dark = outline on dark surfaces
 * primary-light = ink fill on light surfaces
 * secondary-light = outline on light surfaces
 */
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  "primary-dark":
    "bg-[#F2F4F7] text-[#0E1B32] border border-[#F2F4F7] hover:bg-white hover:border-white",
  "secondary-dark":
    "bg-transparent text-white border border-white/70 hover:bg-white hover:text-[#0E1B32] hover:border-white",
  "primary-light":
    "bg-[#0E1B32] text-white border border-[#0E1B32] hover:bg-[#1B3052] hover:border-[#1B3052]",
  "secondary-light":
    "bg-transparent text-[#0E1B32] border border-[#0E1B32] hover:bg-[#0E1B32] hover:text-white",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[15px]",
  md: "px-6 py-3 text-base sm:text-[17px]",
  lg: "px-6 py-3.5 text-base sm:text-[18px]",
};

function Dot({ variant }: { variant: ButtonVariant }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-2.5 w-2.5 shrink-0 rounded-full border-[1.5px]",
        variant === "primary-light" || variant === "secondary-dark"
          ? "border-[#2FBEA0] bg-[#2FBEA0]/30"
          : "border-[#1A9D8D] bg-[#2FBEA0]"
      )}
    />
  );
}

function Inner({
  variant,
  showDot,
  showArrow,
  children,
}: {
  variant: ButtonVariant;
  showDot: boolean;
  showArrow: boolean;
  children: ReactNode;
}) {
  return (
    <>
      {showDot && <Dot variant={variant} />}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-[1.05em] w-[1.05em] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.6}
          aria-hidden="true"
        />
      )}
    </>
  );
}

const BASE =
  "group inline-flex max-w-full cursor-pointer select-none items-center justify-center gap-2.5 rounded-[2px] font-normal tracking-[-0.01em] transition-colors duration-300 sm:whitespace-nowrap";

export function ButtonLink({
  href,
  variant = "primary-dark",
  size = "md",
  showArrow = true,
  showDot,
  external = false,
  className,
  children,
  onClick,
}: ButtonLinkProps) {
  const dot = showDot ?? variant.startsWith("primary");
  const classes = cn(BASE, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);
  const content = (
    <Inner variant={variant} showDot={dot} showArrow={showArrow}>
      {children}
    </Inner>
  );

  if (external) {
    return (
      <a
        data-magnetic
        href={href}
        {...(/^(mailto|tel):/.test(href) ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        onClick={onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link data-magnetic href={href} onClick={onClick} className={classes}>
      {content}
    </Link>
  );
}

export function ActionButton({
  type = "button",
  variant = "primary-light",
  size = "md",
  showArrow = false,
  showDot,
  disabled = false,
  className,
  children,
  onClick,
  "aria-label": ariaLabel,
}: ActionButtonProps) {
  const dot = showDot ?? variant.startsWith("primary");
  return (
    <button
      data-magnetic
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      className={cn(
        BASE,
        "disabled:cursor-not-allowed disabled:opacity-60",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
    >
      <Inner variant={variant} showDot={dot} showArrow={showArrow}>
        {children}
      </Inner>
    </button>
  );
}

/** "● Start a conversation" — dot + underlined label, used for hero CTAs. */
export function DotLink({
  href,
  children,
  surface = "light",
  className,
}: {
  href: string;
  children: ReactNode;
  surface?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 text-base sm:text-[18px]",
        surface === "dark" ? "text-white" : "text-[#0E1B32]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#2FBEA0] transition-transform duration-300 group-hover:scale-125"
      />
      <span className="u-link">{children}</span>
    </Link>
  );
}

/** "All services →" — underlined label with trailing arrow. */
export function ArrowLink({
  href,
  children,
  surface = "light",
  underline = true,
  className,
}: {
  href: string;
  children: ReactNode;
  surface?: "light" | "dark";
  underline?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2",
        surface === "dark" ? "text-white" : "text-[#0E1B32]",
        className
      )}
    >
      <span className={underline ? "u-link" : undefined}>{children}</span>
      <ArrowRight
        className="h-[1.05em] w-[1.05em] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </Link>
  );
}
