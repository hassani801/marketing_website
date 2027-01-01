import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { VideoId } from "@/data/videos";
import { VideoPlaceholder } from "@/components/media/VideoPlaceholder";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { DisplayHeading, Lead, SectionContainer } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";

const SCOPES: Array<{
  id: VideoId;
  label: string;
  tag: string;
  href: string;
  offset: string;
}> = [
  {
    id: "HOME_EBAY_COMMERCE_VIDEO",
    label: "eBay Store Management",
    tag: "Active service",
    href: "/services/ebay-store-management",
    offset: "lg:mt-0",
  },
  {
    id: "HOME_ADSENSE_PUBLISHING_VIDEO",
    label: "Google AdSense Websites",
    tag: "Active service",
    href: "/services/google-adsense",
    offset: "lg:mt-14",
  },
  {
    id: "SERVICES_EBAY_VIDEO",
    label: "TikTok Shop Management",
    tag: "Active service",
    href: "/services/tiktok-shop-management",
    offset: "lg:mt-5",
  },
  {
    id: "SERVICES_HERO_VIDEO",
    label: "Etsy, YouTube & Vinted",
    tag: "Coming soon",
    href: "/services/upcoming-assets",
    offset: "lg:mt-20",
  },
];

export function OperationalScopeSection() {
  return (
    <section id="operational-scope" data-surface="light" className="bg-white py-28 sm:py-36 lg:py-44">
      <SectionContainer>
        <Reveal>
          <DisplayHeading lead="Where do we" accent="operate?" />
        </Reveal>
        <Reveal delay={0.08}>
          <Lead className="mt-8">
            Every platform has its own measure of health: seller level on eBay, shop score on
            TikTok Shop, content quality on a publishing website. We agree on what matters for yours before work begins.
          </Lead>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {SCOPES.map((scope, i) => (
            <Reveal key={scope.id} delay={i * 0.08} className={cn(scope.offset)}>
              <Link href={scope.href} className="group block">
                <div data-tilt data-cursor-label="View" className="relative overflow-hidden rounded-[2px]">
                  <div className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]">
                    <VideoPlaceholder id={scope.id} aspectRatio="4:5" overlay="card" />
                  </div>
                  <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-[2px] bg-[#0E1B32]/85 px-3 py-1.5 text-[14px] font-medium text-white">
                    <span className="h-2 w-2 rounded-full bg-[#2FBEA0]" aria-hidden="true" />
                    {scope.tag}
                  </span>
                </div>
                <span className="mt-5 flex items-center justify-between gap-3">
                  <span className="topic-heading !text-[clamp(1.2rem,1.4vw,1.35rem)]">{scope.label}</span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#0E1B32] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#1A9D8D]" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
