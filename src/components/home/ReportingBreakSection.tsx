import { REPORTING_PRINCIPLES } from "@/data/home";
import { BRAND } from "@/data/brand";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";

/** Illustrative report layout — skeleton only, deliberately shows no figures. */
function ReportMock() {
  const nav = ["Overview", "Store health", "Listings", "Publishing", "Reports", "Next steps"];
  return (
    <div className="overflow-hidden rounded-[4px] border border-white/12 bg-[#0A1426] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
      <div className="grid grid-cols-[170px_1fr] max-sm:grid-cols-1">
        <aside className="hidden border-r border-white/10 p-5 sm:block">
          <p className="text-[14px] font-medium text-white">{BRAND.name}</p>
          <p className="text-[12px] text-white/50">Owner report</p>
          <ul className="mt-6 space-y-1 text-[13px] text-white/70">
            {nav.map((n, i) => (
              <li
                key={n}
                className={cn("rounded-[2px] px-2.5 py-1.5", i === 0 && "bg-white/8 font-medium text-white")}
              >
                {i === 0 && <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#2FBEA0] align-middle" />}
                {n}
              </li>
            ))}
          </ul>
        </aside>
        <div className="p-5 sm:p-6">
          <p className="text-[11px] tracking-[0.16em] text-white/50 uppercase">Sample layout · illustrative</p>
          <p className="mt-1 text-[22px] font-medium text-white">
            Monthly <span className="display-serif">review</span>
          </p>
          <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-[2px] bg-white/10">
            {["Executed", "Health", "Priorities"].map((k) => (
              <div key={k} className="bg-[#0A1426] p-4">
                <p className="text-[12px] text-white/60">{k}</p>
                <span className="mt-3 block h-4 w-3/4 rounded-[2px] bg-white/15" />
                <span className="mt-2 block h-2 w-1/2 rounded-[2px] bg-[#2FBEA0]/40" />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-[2px] border border-white/10 p-4">
            <p className="text-[11px] tracking-[0.16em] text-white/50 uppercase">Activity over time</p>
            <svg viewBox="0 0 400 110" className="mt-3 h-auto w-full" aria-hidden="true">
              <path d="M0 70 C 60 72, 100 80, 160 84 S 260 70, 300 50 S 370 30, 400 22 L400 110 L0 110 Z" fill="rgba(255,255,255,0.06)" />
              <path d="M0 70 C 60 72, 100 80, 160 84 S 260 70, 300 50 S 370 30, 400 22" fill="none" stroke="#fff" strokeWidth="1.5" />
              <circle cx="400" cy="22" r="4" fill="#2FBEA0" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReportingBreakSection() {
  return (
    <section data-surface="dark" aria-label="Reporting" className="bg-[#0E1B32] py-28 text-white sm:py-36">
      <SectionContainer>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <h2 className="text-[clamp(2.2rem,3.8vw,3.4rem)]">
              <span className="display-sans block">“I never know</span>
              <span className="display-serif block text-[1.06em]">how my asset is really doing.”</span>
            </h2>
            <p className="mt-7 max-w-[460px] text-[17px] leading-[1.65] text-white/75">
              With us, you do. Every period you receive a plain-language review: what was executed,
              how the asset is doing, and what comes next. No inflated forecasts, no noise.
            </p>
            <ul className="mt-6 space-y-2 text-[15px] text-white/80">
              {REPORTING_PRINCIPLES.slice(0, 3).map((p) => (
                <li key={p.label} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2FBEA0]" aria-hidden="true" />
                  {p.label}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink href="/about" variant="primary-dark" showDot={false}>
                How we report
              </ButtonLink>
              <ArrowLink href="/contact" surface="dark" className="text-[17px]">
                Ask a question
              </ArrowLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ReportMock />
          </Reveal>
        </div>
      </SectionContainer>
    </section>
  );
}
