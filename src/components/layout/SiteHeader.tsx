"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, NAV_ITEMS } from "@/data/brand";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";
import { useIntroPhase } from "@/components/intro/IntroLoader";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { trapFocusKeyDown } from "@/lib/focus-trap";
import { cn } from "@/lib/cn";

function isDarkHeroRoute(pathname: string): boolean {
  return pathname === "/" || pathname === "/about" || pathname === "/services";
}

/** Abstract mini-page previews shown above each menu entry. */
function MenuPreview({ index }: { index: number }) {
  const bar = "block rounded-[1px] bg-[#0E1B32]";
  const layouts = [
    // Home: image + text lines
    <div key="0" className="flex h-full gap-2">
      <div className="w-[45%] rounded-[2px] bg-gradient-to-br from-[#1B3052] via-[#2B4A6F] to-[#2FBEA0]/70" />
      <div className="flex flex-1 flex-col justify-center gap-1.5">
        <span className={cn(bar, "h-1.5 w-[85%]")} />
        <span className={cn(bar, "h-1.5 w-[70%]")} />
        <span className={cn(bar, "h-1.5 w-[50%]")} />
      </div>
    </div>,
    // About: dark block + people tile
    <div key="1" className="flex h-full gap-2">
      <div className="flex w-1/2 flex-col justify-center gap-1 rounded-[2px] bg-[#0E1B32] px-2">
        <span className="block h-1 w-[70%] rounded-[1px] bg-white/80" />
        <span className="mt-1 flex gap-0.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="h-0.5 w-0.5 rounded-full bg-white/60" />
          ))}
          <span className="h-1 w-1 rounded-full bg-[#2FBEA0]" />
        </span>
      </div>
      <div className="flex-1 rounded-[2px] bg-gradient-to-tr from-[#C9D3DE] to-[#8EA0B5]" />
    </div>,
    // Services: three cards
    <div key="2" className="grid h-full grid-cols-3 gap-1.5">
      {[0, 1, 2].map((i) => (
        <div key={i} className={cn("flex flex-col gap-1 rounded-[2px] p-1.5", i === 1 ? "bg-[#0E1B32]" : "bg-white")}>
          <span className={cn("block h-1 w-[80%] rounded-[1px]", i === 1 ? "bg-white" : "bg-[#0E1B32]")} />
          <span className={cn("block h-1 w-[55%] rounded-[1px]", i === 1 ? "bg-white/60" : "bg-[#0E1B32]/50")} />
          {i === 1 && <span className="mt-auto h-1.5 w-1.5 rounded-full bg-[#2FBEA0]" />}
        </div>
      ))}
    </div>,
    // Insights: article thumbs
    <div key="3" className="flex h-full gap-1.5">
      {["from-[#DCE3EC] to-[#AFC0D3]", "from-[#1B3052] to-[#3B5C86]", "from-[#2FBEA0]/60 to-[#1A9D8D]"].map((g, i) => (
        <div key={i} className={cn("flex-1 rounded-[2px] bg-gradient-to-br", g)} />
      ))}
    </div>,
    // Contact: form lines + dot
    <div key="4" className="flex h-full flex-col justify-center gap-2 px-1">
      <span className={cn(bar, "h-1.5 w-[80%]")} />
      <span className="block h-px w-full bg-[#0E1B32]/20" />
      <span className={cn(bar, "h-1.5 w-[60%]")} />
      <span className="flex items-center justify-between">
        <span className={cn(bar, "h-1.5 w-[45%]")} />
        <span className="h-2.5 w-2.5 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" />
      </span>
    </div>,
  ];
  return (
    <div className="aspect-[16/9] w-full rounded-[3px] bg-[#F2F4F7] p-2.5 transition-transform duration-500 group-hover:-translate-y-1">
      {layouts[index % layouts.length]}
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const introPhase = useIntroPhase();
  const [openedForPath, setOpenedForPath] = useState<string | null>(null);
  const [state, setState] = useState<{
    pastHero: boolean;
    showOrb: boolean;
    surface: "dark" | "light";
  }>(() => ({
    pastHero: false,
    showOrb: false,
    surface: isDarkHeroRoute(pathname) ? "dark" : "light",
  }));
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const menuOpen = openedForPath === pathname;
  const setMenuOpen = useCallback(
    (next: boolean) => setOpenedForPath(next ? pathname : null),
    [pathname]
  );

  const evaluate = useCallback(() => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    let surface: "dark" | "light" = isDarkHeroRoute(pathname) ? "dark" : "light";
    const sections = document.querySelectorAll<HTMLElement>("[data-surface]");
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 36 && rect.bottom > 36) {
        // Later sections paint on top (stacked/overlapping scroll), so the last match wins.
        const attr = section.getAttribute("data-surface");
        if (attr === "dark" || attr === "light") surface = attr;
      }
    }
    setState({
      pastHero: y > vh * 0.55,
      showOrb: y > 160,
      surface,
    });
  }, [pathname]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(evaluate);
    window.addEventListener("scroll", evaluate, { passive: true });
    window.addEventListener("resize", evaluate, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, [evaluate]);

  useEffect(() => {
    if (!menuOpen) return;
    pauseScroll();
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 80);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      trapFocusKeyDown(event, drawerRef.current);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      resumeScroll();
    };
  }, [menuOpen, pauseScroll, resumeScroll, setMenuOpen]);

  const onDark = menuOpen || state.surface === "dark";
  const showCta = state.pastHero && !menuOpen;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[70]">
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-0 h-[92px] transition-opacity duration-500",
            !onDark && state.showOrb ? "header-fade-light opacity-100" : "opacity-0"
          )}
        />
        <div className="relative mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
          <Link
            href="/"
            aria-label={`${BRAND.name} — Home`}
            className={cn(
              "intro-logo pointer-events-auto shrink-0 transition-opacity duration-300",
              introPhase === "done" ? "opacity-100" : "opacity-0"
            )}
            onClick={() => setMenuOpen(false)}
          >
            <span id="site-logo" className="inline-flex">
              <BrandLogo surface={onDark ? "dark" : "light"} />
            </span>
          </Link>

          <div className="pointer-events-auto flex items-center">
            <AnimatePresence mode="wait" initial={false}>
              {showCta ? (
                <motion.div
                  key="cta"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                >
                  <Link
                    href="/contact"
                    className="inline-flex items-center rounded-[2px] bg-[#2FBEA0] px-[18px] py-[9px] text-[15px] text-[#0E1B32] shadow-[0_6px_18px_rgba(47,190,160,0.25)] transition-colors hover:bg-[#45D1B3]"
                  >
                    Let&apos;s talk
                  </Link>
                </motion.div>
              ) : (
                <motion.button
                  key="menu"
                  ref={menuButtonRef}
                  type="button"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-expanded={menuOpen}
                  aria-controls="site-menu"
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2.5 py-2 text-[15px]",
                    onDark ? "text-white" : "text-[#0E1B32]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      menuOpen ? "bg-[#2FBEA0]" : onDark ? "bg-white" : "bg-[#0E1B32]"
                    )}
                  />
                  {menuOpen ? "Close" : "Menu"}
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Floating round menu button (bottom centre) */}
      <AnimatePresence>
        {(state.showOrb || menuOpen) && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={cn(
              "menu-orb fixed bottom-5 left-1/2 z-[80] flex h-[76px] w-[76px] cursor-pointer items-center justify-center rounded-full text-[15px] transition-colors duration-300 sm:bottom-8 sm:h-[88px] sm:w-[88px]",
              menuOpen
                ? "bg-[#F2F4F7] text-[#0E1B32]"
                : "bg-[#2FBEA0] text-[#0E1B32] hover:bg-[#45D1B3]"
            )}
            style={{ x: "-50%" }}
          >
            {menuOpen ? "Close" : "Menu"}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[60] flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              className="flex-1 cursor-default bg-[#0E1B32]/55 backdrop-blur-[6px]"
            />
            <motion.nav
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="bg-[#0A1426] pb-32 pt-8 text-white sm:pb-36 sm:pt-10"
            >
              <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
                  {NAV_ITEMS.map((item, index) => {
                    const active = isActive(item.href);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.12 + index * 0.05, ease: EDITORIAL_EASE }}
                      >
                        <Link
                          ref={index === 0 ? firstLinkRef : undefined}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className="group block"
                        >
                          <span className="mb-3 flex items-center gap-2.5 text-[15px] sm:text-base">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-2 w-2 rounded-full",
                                active ? "bg-[#2FBEA0]" : "border border-white/50"
                              )}
                            />
                            {item.label}
                          </span>
                          <MenuPreview index={index} />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="mt-8 flex flex-wrap gap-2 text-[13px] text-white/80 sm:mt-10">
                  <a
                    href={BRAND.contact.emailHref}
                    className="rounded-[2px] border border-white/20 px-3 py-1.5 transition-colors hover:border-white hover:text-white"
                  >
                    {BRAND.contact.email}
                  </a>
                  <a
                    href={BRAND.contact.phoneHref}
                    className="rounded-[2px] border border-white/20 px-3 py-1.5 transition-colors hover:border-white hover:text-white"
                  >
                    {BRAND.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
