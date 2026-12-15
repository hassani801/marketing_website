import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import { faqLd, pageMetadata } from "@/lib/seo";
import { FAQ_ITEMS } from "@/data/home";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageEntrance } from "@/components/motion/MotionPrimitives";
import { HomeHero } from "@/components/home/HomeHero";
import { BrandManifestoSection } from "@/components/home/BrandManifestoSection";
import { ServicesSliderSection } from "@/components/home/ServicesSliderSection";
import { ApproachZoomSection } from "@/components/home/ApproachZoomSection";
import { OperationalScopeSection } from "@/components/home/OperationalScopeSection";
import { ProcessScrollytellingSection } from "@/components/home/ProcessScrollytellingSection";
import { ReportingBreakSection } from "@/components/home/ReportingBreakSection";
import { WhyCrestoraSection } from "@/components/home/WhyCrestoraSection";
import { InsightsPreviewSection } from "@/components/home/InsightsPreviewSection";
import { FaqAndCtaSection } from "@/components/home/FaqAndCtaSection";
import { StorySection } from "@/components/home/StorySection";
import { StackSections } from "@/components/motion/StackSections";

export const metadata: Metadata = pageMetadata({
  title: `eBay, TikTok Shop & AdSense Management | ${BRAND.name}`,
  absoluteTitle: true,
  description:
    "Crestora Digital manages eBay stores and TikTok Shops, supports MC011 and MC999 appeals and builds Google AdSense websites, with clear monthly reporting.",
  path: "/",
});

export default function HomePage() {
  return (
    <PageEntrance>
      <JsonLd data={faqLd(FAQ_ITEMS)} />
      {/* Each section slides over the previous one while it recedes. */}
      <StackSections>
        <HomeHero />
        <BrandManifestoSection />
        <StorySection />
        <ServicesSliderSection />
        <ApproachZoomSection />
        <OperationalScopeSection />
        <ProcessScrollytellingSection />
        <ReportingBreakSection />
        <WhyCrestoraSection />
        <InsightsPreviewSection />
        <FaqAndCtaSection />
      </StackSections>
    </PageEntrance>
  );
}
