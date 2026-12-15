import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { INSIGHT_ARTICLES, INSIGHT_CATEGORIES } from "@/data/insights";
import { InsightsIndexClient } from "@/components/insights/InsightsIndexClient";
import { DotProgress } from "@/components/pages/PageBlocks";
import { Reveal, SplitTextReveal } from "@/components/motion/MotionPrimitives";
import { ButtonLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/Typography";

export const metadata: Metadata = pageMetadata({
  title: "eBay, TikTok Shop & AdSense Guides",
  description:
    "Practical guides on eBay account restrictions, negative feedback, wholesale and dropshipping, starting a TikTok Shop and Google AdSense approval.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <div className="bg-[#F2F4F7]">
      <section data-surface="light" className="pt-32 pb-16 sm:pt-40">
        <SectionContainer>
          <h1 className="text-[clamp(2.7rem,6.2vw,5.6rem)] text-[#0E1B32]">
            <span className="display-sans block">
              <SplitTextReveal text="Guides for eBay, TikTok Shop" immediate delay={0.05} />
            </span>
            <span className="display-serif mt-[0.04em] block text-[1.04em]">
              <SplitTextReveal text="and AdSense owners" immediate delay={0.18} />
              <span className="ml-1 inline-block h-3 w-3 rounded-full border border-[#1A9D8D] bg-[#2FBEA0] align-baseline" aria-hidden="true" />
            </span>
          </h1>

          <div className="mt-10 flex items-center" aria-hidden="true">
            <span className="h-px flex-1 border-t border-dotted border-[#0E1B32]/50" />
            <span className="h-3 w-3 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" />
          </div>

          <Reveal className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="max-w-[560px] text-[17px] leading-[1.55] text-[#5B6678]">
                Plain-spoken articles on marketplace fulfilment, publishing assets and the routines
                behind sustainable online businesses.
              </p>
              <div className="mt-6 flex items-end gap-8">
                <div>
                  <p className="text-[34px] leading-none font-medium tracking-[-0.03em] text-[#0E1B32]">{INSIGHT_ARTICLES.length}</p>
                  <p className="mt-1 text-[12px] text-[#5B6678]">Articles</p>
                </div>
                <div>
                  <p className="text-[34px] leading-none font-medium tracking-[-0.03em] text-[#0E1B32]">{INSIGHT_CATEGORIES.length - 1}</p>
                  <p className="mt-1 text-[12px] text-[#5B6678]">Topics</p>
                </div>
                <div className="pb-1">
                  <DotProgress total={8} filled={INSIGHT_ARTICLES.length} />
                  <p className="mt-2 text-[12px] text-[#5B6678]">Written by the Crestora team</p>
                </div>
              </div>
            </div>
            <ButtonLink href="/contact" variant="primary-light" size="sm" showArrow={false}>
              Start a conversation
            </ButtonLink>
          </Reveal>
        </SectionContainer>
      </section>

      <section data-surface="light" className="pb-28 sm:pb-36">
        <SectionContainer>
          <InsightsIndexClient />
        </SectionContainer>
      </section>
    </div>
  );
}
