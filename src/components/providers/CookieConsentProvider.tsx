"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useIntroPhase } from "@/components/intro/IntroLoader";
import { trapFocusKeyDown } from "@/lib/focus-trap";

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  experience: boolean;
  updatedAt: string;
}

interface CookieConsentContextValue {
  preferences: CookiePreferences | null;
  openPreferencesModal: () => void;
}

const STORAGE_KEY = "crestora_cookie_preferences_v1";

const CookieConsentContext = createContext<CookieConsentContextValue>({
  preferences: null,
  openPreferencesModal: () => {},
});

export function useCookieConsent() {
  return useContext(CookieConsentContext);
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const [preferences, setPreferences] = useState<CookiePreferences | null>(null);
  const [bannerVisible, setBannerVisible] = useState(false);
  // Wait for the intro loader to finish before showing the banner.
  const introDone = useIntroPhase() === "done";
  const [modalOpen, setModalOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const [draftExperience, setDraftExperience] = useState(true);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as CookiePreferences;
          setPreferences(parsed);
          setDraftAnalytics(Boolean(parsed.analytics));
          setDraftExperience(Boolean(parsed.experience));
          setBannerVisible(false);
        } else {
          setBannerVisible(true);
        }
      } catch {
        setBannerVisible(true);
      }
    }, 850);

    return () => window.clearTimeout(timer);
  }, []);

  const persist = useCallback((analytics: boolean, experience: boolean) => {
    const next: CookiePreferences = {
      essential: true,
      analytics,
      experience,
      updatedAt: new Date().toISOString(),
    };
    setPreferences(next);
    setDraftAnalytics(analytics);
    setDraftExperience(experience);
    setBannerVisible(false);
    setModalOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write failures in restricted environments
    }
  }, []);

  const openPreferencesModal = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setDraftAnalytics(preferences?.analytics ?? false);
    setDraftExperience(preferences?.experience ?? true);
    setModalOpen(true);
  }, [preferences]);

  const closePreferencesModal = useCallback(() => {
    setModalOpen(false);
    const opener = previousFocusRef.current;
    previousFocusRef.current = null;
    if (opener && opener.isConnected && typeof opener.focus === "function") {
      window.requestAnimationFrame(() => opener.focus());
    }
  }, []);

  useEffect(() => {
    if (!modalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    pauseScroll();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePreferencesModal();
        return;
      }
      trapFocusKeyDown(event, modalRef.current);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      resumeScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen, closePreferencesModal, pauseScroll, resumeScroll]);

  return (
    <CookieConsentContext.Provider value={{ preferences, openPreferencesModal }}>
      {children}

      {/* Floating Cookie Notice: top-anchored on mobile so navigation stays unobstructed, bottom-right 380px on desktop */}
      <AnimatePresence>
        {bannerVisible && introDone && !modalOpen && (
          <motion.aside
            role="dialog"
            aria-label="Cookie preferences notice"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 top-[74px] z-40 rounded-[2px] border border-white/15 bg-[#0E1B32]/95 p-5 text-white shadow-2xl backdrop-blur-md md:inset-x-auto md:top-auto md:right-6 md:bottom-6 md:w-[384px]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-[#2FBEA0]"
                  aria-hidden="true"
                />
                <span className="text-[14px] font-medium text-[#2FBEA0]">
                  Privacy &amp; Cookies
                </span>
              </div>
              <button
                type="button"
                onClick={() => persist(false, false)}
                aria-label="Close and keep essential cookies only"
                className="rounded p-1 text-[#B8C5D6] transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[#B8C5D6]">
              We use essential cookies to keep this site reliable and optional
              preferences to refine reading and performance. You can adjust your
              choices anytime in the footer.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => persist(true, true)}
                className="inline-flex cursor-pointer items-center justify-center rounded-[2px] bg-[#2FBEA0] px-3.5 py-2 text-[14px] font-medium text-[#0E1B32] transition-colors hover:bg-white"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => persist(false, false)}
                className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-white/25 px-3.5 py-2 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-[#0E1B32]"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={openPreferencesModal}
                className="ml-auto inline-flex cursor-pointer items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#B8C5D6] underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Preferences
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Expandable Cookie Preferences Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091324]/75 p-4 backdrop-blur-sm"
            data-lenis-prevent
            onClick={(event) => {
              if (event.target === event.currentTarget) closePreferencesModal();
            }}
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2px] border border-white/15 bg-[#0E1B32] p-6 text-white shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-[14px] font-medium text-[#2FBEA0]">
                    Cookie Preferences
                  </p>
                  <h2
                    id="cookie-modal-heading"
                    className="mt-1 text-xl font-medium tracking-tight text-white"
                  >
                    Manage Privacy Settings
                  </h2>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePreferencesModal}
                  aria-label="Close cookie preferences"
                  className="cursor-pointer rounded p-1.5 text-[#B8C5D6] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start justify-between gap-4 rounded-[2px] border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Essential Cookies
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8C5D6]">
                      Required for page navigation, inquiry form integrity, and
                      saving your privacy choices. Always active.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-[2px] bg-white/10 px-2.5 py-1 text-[14px] font-medium text-[#2FBEA0]">
                    Active
                  </span>
                </div>

                <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[2px] border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/20">
                  <div>
                    <span className="block text-sm font-medium text-white">
                      Experience Preferences
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#B8C5D6]">
                      Remembers interface settings such as media playback state
                      between visits.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={draftExperience}
                    onChange={(event) => setDraftExperience(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#2FBEA0]"
                  />
                </label>

                <label className="flex cursor-pointer items-start justify-between gap-4 rounded-[2px] border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/20">
                  <div>
                    <span className="block text-sm font-medium text-white">
                      Performance Analytics
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#B8C5D6]">
                      Helps us understand aggregate page readability and
                      navigation clarity without selling personal data.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={draftAnalytics}
                    onChange={(event) => setDraftAnalytics(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#2FBEA0]"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => persist(false, false)}
                  className="cursor-pointer rounded-[2px] border border-white/25 px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-[#0E1B32]"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => persist(draftAnalytics, draftExperience)}
                  className="cursor-pointer rounded-[2px] bg-[#2FBEA0] px-4 py-2.5 text-[14px] font-medium text-[#0E1B32] transition-colors hover:bg-white"
                >
                  Save Preferences
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CookieConsentContext.Provider>
  );
}
