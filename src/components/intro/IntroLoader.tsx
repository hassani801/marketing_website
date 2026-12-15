"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { BRAND } from "@/data/brand";
import { useHydratedReducedMotion } from "@/components/motion/MotionPrimitives";

/**
 * Intro / preloader shown on every full page load or reload (not on in-app
 * navigation): a dark panel with a 0→100 counter and progress line that
 * follows real loading (fonts + window load), then slides away while the
 * wordmark glides into the header logo position.
 *
 * Phases: "running" → "out" (exit animation) → "done" (overlay removed).
 */
export type IntroPhase = "running" | "out" | "done";

const IntroContext = createContext<IntroPhase>("done");

/** True once the hero may start its entrance animation. */
export function useIntroReady(): boolean {
  return useContext(IntroContext) !== "running";
}

export function useIntroPhase(): IntroPhase {
  return useContext(IntroContext);
}

const MIN_MS_DESKTOP = 900;
const MIN_MS_MOBILE = 700;
const MAX_MS_DESKTOP = 1300;
const MAX_MS_MOBILE = 1000;
const SKIP_EVENTS = ["pointerdown", "keydown", "wheel", "touchstart"] as const;

export function IntroProvider({ children }: { children: ReactNode }) {
  const [runPhase, setPhase] = useState<IntroPhase>("running");
  const reducedMotion = useHydratedReducedMotion();
  // Users who prefer reduced motion never see the intro.
  const phase: IntroPhase = reducedMotion ? "done" : runPhase;
  const [digits, setDigits] = useState<[string, string, string]>(["", "0", "0"]);
  const [progress, setProgress] = useState(0);
  const markRef = useRef<HTMLSpanElement>(null);
  const [markStyle, setMarkStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    if (reducedMotion) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const MIN = mobile ? MIN_MS_MOBILE : MIN_MS_DESKTOP;
    const MAX = mobile ? MAX_MS_MOBILE : MAX_MS_DESKTOP;
    const start = performance.now();
    const signals = new Set<string>();
    let lastHit = start;
    let real = 0;
    let shown = 0;
    let raf = 0;
    let finished = false;
    const timers: number[] = [];

    const hit = (name: string) => {
      if (!signals.has(name)) {
        signals.add(name);
        lastHit = performance.now();
      }
    };
    const checkReady = () => {
      if (document.readyState !== "loading") hit("dom");
      if (document.readyState === "complete") hit("load");
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => hit("fonts"));
    } else {
      hit("fonts");
    }
    document.addEventListener("readystatechange", checkReady);

    const cleanup = () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("readystatechange", checkReady);
      SKIP_EVENTS.forEach((e) => window.removeEventListener(e, skip, true));
    };

    const finish = () => {
      cleanup();
      setPhase("done");
    };

    function skip() {
      timers.forEach(clearTimeout);
      finish();
    }

    const exit = () => {
      // Glide the big wordmark onto the header logo.
      const from = markRef.current?.getBoundingClientRect();
      const to = document.getElementById("site-logo")?.getBoundingClientRect();
      if (from && to && from.width && to.width) {
        setMarkStyle({
          ["--ld-x" as string]: `${to.left - from.left}px`,
          ["--ld-y" as string]: `${to.top + to.height / 2 - (from.top + from.height / 2)}px`,
          ["--ld-s" as string]: (to.width / from.width).toFixed(4),
        });
      }
      setPhase("out");
      timers.push(window.setTimeout(finish, 950));
    };

    const frame = (now: number) => {
      checkReady();
      const elapsed = now - start;
      const total = 3; // dom, load, fonts
      const base = signals.size / total;
      const goal =
        signals.size >= total
          ? 1
          : base + (0.7 / total) * (1 - Math.exp(-(now - lastHit) / 320));
      real += (goal - real) * 0.25;
      if (goal - real < 0.006) real = goal;

      // Never faster than an eased MIN duration…
      const k = Math.min(1, elapsed / MIN);
      const timeCap = 0.5 - 0.5 * Math.cos(Math.PI * k);
      let v = Math.min(real, timeCap);
      // …and never slower than MAX: then run out to 100 quickly.
      if (elapsed > MAX) {
        const j = Math.min(1, (elapsed - MAX) / 180);
        v = Math.max(v, shown + (1 - shown) * j);
      }
      shown = Math.max(shown, v);
      if (shown > 0.997) shown = 1;

      const pct = Math.round(shown * 100);
      setDigits([pct > 99 ? "1" : "", String(Math.floor(pct / 10) % 10), String(pct % 10)]);
      setProgress(shown);

      if (shown < 1) {
        raf = requestAnimationFrame(frame);
      } else if (!finished) {
        finished = true;
        timers.push(window.setTimeout(exit, 120));
      }
    };

    SKIP_EVENTS.forEach((e) =>
      window.addEventListener(e, skip, { capture: true, passive: true })
    );
    raf = requestAnimationFrame(frame);
    // Hard safety net.
    timers.push(window.setTimeout(finish, 4000));

    return () => {
      cleanup();
      timers.forEach(clearTimeout);
    };
  }, [reducedMotion]);

  return (
    <IntroContext.Provider value={phase}>
      {children}
      {phase !== "done" && (
        <div
          id="site-intro"
          className="site-intro"
          data-phase={phase}
          aria-hidden="true"
        >
          <div className="site-intro__panel">
            <span className="site-intro__num">
              <span className="site-intro__mask">
                <span className="site-intro__val">
                  {digits.map((d, i) => (
                    <i key={i}>{d}</i>
                  ))}
                </span>
              </span>
              <span className="site-intro__pct">%</span>
            </span>
            <span className="site-intro__bar">
              <i className="site-intro__fill" style={{ transform: `scaleX(${progress})` }} />
              <i className="site-intro__run" style={{ transform: `translateX(${progress * 100}%)` }}>
                <i className="site-intro__tip" />
              </i>
            </span>
          </div>
          <span ref={markRef} className="site-intro__mark" style={markStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BRAND.logo.darkSrc} alt="" width={BRAND.logo.width} height={BRAND.logo.height} />
          </span>
        </div>
      )}
    </IntroContext.Provider>
  );
}
