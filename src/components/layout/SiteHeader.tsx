"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, NAV_ITEMS } from "@/data/brand";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { EDITORIAL_EASE, useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";
import { SERVICE_CATEGORIES } from "@/data/services";
import { BLOCK_GROUP_HREF } from "@/data/service-blocks";
import { useIntroPhase } from "@/components/intro/IntroLoader";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { trapFocusKeyDown } from "@/lib/focus-trap";
import { cn } from "@/lib/cn";

function isDarkHeroRoute(pathname: string): boolean {
  return pathname === "/" || pathname === "/about" || pathname === "/services";
}

const MenuCanvas = dynamic(() => import("@/components/three/MenuCanvas"), {
  ssr: false,
  loading: () => null,
});

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const reducedMotion = useHydratedReducedMotion();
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
    const pastHero = y > vh * 0.55;
    const showOrb = y > 160;
    // Keep the same object when nothing changed, so scrolling does not re-render the header.
    setState((prev) =>
      prev.pastHero === pastHero && prev.showOrb === showOrb && prev.surface === surface
        ? prev
        : { pastHero, showOrb, surface }
    );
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
            aria-label={`${BRAND.name}, home`}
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
              className="max-h-[calc(100svh-72px)] overflow-y-auto overscroll-contain bg-[#0A1426] pt-6 pb-28 text-white sm:pt-8 sm:pb-32"
              data-lenis-prevent
            >
              <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.6fr] lg:items-center lg:gap-10 lg:px-16">
                {/* The brand mark with every service around it */}
                <div className="relative h-[260px] sm:h-[340px] lg:order-2 lg:h-[min(54svh,520px)]">
                  <MenuCanvas
                    still={reducedMotion}
                    onPick={(block) => {
                      setMenuOpen(false);
                      router.push(BLOCK_GROUP_HREF[block.group]);
                    }}
                  />
                </div>

                <div className="lg:order-1">
                  <ul>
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
                            className="group flex items-center gap-4 py-1.5 text-[clamp(1.7rem,2.6vw,2.4rem)] leading-[1.15] font-medium tracking-[-0.03em]"
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-2.5 w-2.5 shrink-0 rounded-full transition-colors",
                                active ? "bg-[#2FBEA0]" : "border border-white/45 group-hover:bg-white"
                              )}
                            />
                            {item.label}
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>

                  <ul className="mt-6 space-y-1 border-t border-white/12 pt-5 text-[15px]" aria-label="Services">
                    {SERVICE_CATEGORIES.map((s) => (
                      <li key={s.id}>
                        <Link
                          href={s.pageHref}
                          onClick={() => setMenuOpen(false)}
                          className="inline-block py-1 text-white/70 transition-colors hover:text-white"
                        >
                          {s.navLabel}
                          {s.availability === "planned" && <span className="text-white/60"> (coming soon)</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 text-[13px] text-white/80">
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
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
