import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { BRAND } from "@/data/brand";
import { SERVICE_CATEGORIES } from "@/data/services";
import { INSIGHT_ARTICLES } from "@/data/insights";
import type { VideoId } from "@/data/videos";
import { PageHero } from "@/components/pages/PageHero";
import { ArcTransition, ScrollStatement } from "@/components/pages/PageBlocks";
import { WorkWall } from "@/components/pages/WorkWall";
import { ProcessScrollytellingSection } from "@/components/home/ProcessScrollytellingSection";
import { ContactForm } from "@/components/contact/ContactForm";
import { VideoPlaceholder } from "@/components/media/VideoPlaceholder";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ButtonLink } from "@/components/ui/Button";
import { DisplayHeading, Lead, SectionContainer } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "eBay, TikTok Shop & AdSense Services",
  description:
    "Compare our services: eBay store management, MC011 and MC999 appeal support, feedback and TDR reviews, TikTok Shop management and Google AdSense websites.",
  path: "/services",
});

const SITUATIONS: Array<{ situation: string; fit: string; href: string }> = [
  { situation: "I own an eBay store but have no time to run it daily", fit: "eBay Store Management", href: "#ebay" },
  { situation: "My eBay account is restricted or suspended (MC011 / MC999)", fit: "eBay Reinstatement Support", href: "/services/ebay-account-reinstatement" },
  { situation: "Negative feedback is hurting my seller reputation", fit: "eBay Negative Feedback Removal", href: "/services/ebay-negative-feedback-removal" },
  { situation: "My transaction defect rate is too high", fit: "eBay TDR & Seller Performance", href: "/services/ebay-tdr-removal" },
  { situation: "I want to open a TikTok Shop or hand over the one I have", fit: "TikTok Shop Management", href: "#tiktok" },
  { situation: "My listings, suppliers and orders lack structure", fit: "eBay Store Management", href: "#ebay" },
  { situation: "I want a new website built to earn with AdSense", fit: "Google AdSense Website Monetization", href: "#adsense" },
  { situation: "My publishing site needs SEO content and technical upkeep", fit: "Google AdSense Website Monetization", href: "#adsense" },
  { situation: "I am interested in Etsy, YouTube automation or Vinted", fit: "Upcoming Services (coming soon)", href: "#upcoming" },
];

const SERVICE_VIDEO: Record<(typeof SERVICE_CATEGORIES)[number]["id"], VideoId> = {
  ebay: "SERVICES_EBAY_VIDEO",
  adsense: "SERVICES_ADSENSE_VIDEO",
  tiktok: "HOME_EBAY_COMMERCE_VIDEO",
  upcoming: "SERVICES_UPCOMING_VIDEO",
};

const START_STEPS = [
  { when: "Today", title: "Send a short inquiry", body: "Tell us which asset you own and what you want from it. Two minutes is enough." },
  { when: "Next", title: "An honest first assessment", body: "We look at your situation and tell you which service fits, or that none does." },
  { when: "Then", title: "A written scope", body: "Responsibilities, routines and reporting rhythm, agreed before any work begins." },
  { when: "Ongoing", title: "Dedicated handling", body: "We run the daily operations and report in plain language." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        videoId="SERVICES_HERO_VIDEO"
        label="Services"
        lead="eBay, TikTok Shop and AdSense,"
        accent="one team instead of many."
        actions={
          <ButtonLink href="/contact" variant="primary-dark" size="md" showArrow={false}>
            Start a conversation
          </ButtonLink>
        }
      >
        Store operations, publishing, compliance and reporting from one hand. Each asset is scoped
        on its own.
      </PageHero>

      {/* Which service do I need */}
      <section data-surface="light" className="bg-white pt-28 pb-24 sm:pt-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="Which service" accent="do I need?" />
          </Reveal>
          <Reveal delay={0.06}>
            <Lead className="mt-8">
              {BRAND.name} runs three active services. Find the situation closest to yours; the
              rest we clarify in a first conversation.
            </Lead>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-14 rounded-[2px] bg-[#F2F4F7] px-6 py-6 sm:px-8">
              <div className="hidden grid-cols-[1.1fr_1fr] gap-8 pb-3 text-[13px] text-[#5B6678] sm:grid">
                <span>Your situation</span>
                <span>What fits</span>
              </div>
              <ul>
                {SITUATIONS.map((row) => (
                  <li key={row.situation}>
                    <Link
                      href={row.href}
                      className="group grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[1.1fr_1fr] sm:gap-8"
                    >
                      <span className="text-[16px] font-medium text-[#0E1B32]">{row.situation}</span>
                      <span className="text-[15px] text-[#0E1B32]/80 group-hover:underline">{row.fit}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-[14px] text-[#5B6678]">Not sure? A first conversation shows which service fits.</p>
            <ButtonLink href="/contact" variant="primary-light" size="sm" showDot={false} className="mt-6">
              Start a conversation
            </ButtonLink>
          </Reveal>
        </SectionContainer>
      </section>

      {/* Statement */}
      <section data-surface="light" className="bg-white py-24 sm:py-32">
        <SectionContainer>
          <ScrollStatement
            segments={[
              { text: "Store operations, publishing and reporting from" },
              { text: "one team.", strong: true },
              { text: "One point of contact," },
              { text: "one plan,", strong: true },
              { text: "and a report you can" },
              { text: "actually read.", strong: true },
            ]}
          />
        </SectionContainer>
      </section>

      {/* Work wall */}
      <section data-surface="light" className="overflow-hidden bg-white pt-16 pb-28 sm:pb-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="What does our work" accent="look like?" />
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="serif-upright text-[clamp(2.2rem,3.4vw,3rem)] leading-none text-[#0E1B32]">3</span>
              <span className="text-[14px] text-[#5B6678]">active services, run day to day</span>
            </p>
          </Reveal>
        </SectionContainer>
        <div className="mt-6 px-6 sm:px-10 lg:px-16">
          <WorkWall />
        </div>
      </section>

      {/* What each service covers */}
      <section data-surface="light" className="bg-[#F2F4F7] py-28 sm:py-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="What does" accent="each service cover?" />
          </Reveal>
          <ul className="mt-16">
            {SERVICE_CATEGORIES.map((s) => (
              <li key={s.id} className="border-t border-[#0E1B32]/10 first:border-t-0">
                <Link
                  href={`#${s.id}`}
                  className="group -mx-4 flex flex-col gap-3 rounded-[4px] px-4 py-8 transition-colors duration-300 hover:bg-white/70 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="max-w-[600px]">
                    <p className="topic-heading">
                      {s.title} {s.italicAccent}
                    </p>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5B6678]">{s.shortDescription}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="serif-upright text-[clamp(2rem,3.4vw,3rem)] leading-none text-[#0E1B32]">
                      {s.availability === "active" ? `${s.pillars.length} areas` : "Planned"}
                    </p>
                    <p className="mt-1 text-[13px] text-[#5B6678]">
                      {s.availability === "active" ? "Active service" : "Not offered yet"}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </SectionContainer>
      </section>

      {/* Service detail sections */}
      {SERVICE_CATEGORIES.map((service) => {
        const dark = service.availability === "planned";
        return (
          <section
            key={service.id}
            id={service.id}
            data-surface={dark ? "dark" : "light"}
            className={cn("scroll-mt-16 py-28 sm:py-36", dark ? "bg-[#0E1B32] text-white" : "bg-white")}
          >
            <SectionContainer>
              <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
                <div>
                  <div className="lg:sticky lg:top-28">
                    <Reveal>
                      <p className={cn("flex items-center gap-2 text-[14px]", dark ? "text-white/70" : "text-[#5B6678]")}>
                        <span className="h-2 w-2 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" aria-hidden="true" />
                        {service.index} · {service.availabilityLabel}
                      </p>
                      <DisplayHeading
                        lead={service.title}
                        accent={service.italicAccent}
                        size="card"
                        surface={dark ? "dark" : "light"}
                        className="mt-4 !text-[clamp(2.3rem,4vw,3.6rem)]"
                      />
                      <p className={cn("mt-7 max-w-[540px] text-[17px] leading-[1.6]", dark ? "text-white/85" : "text-[#0E1B32]/85")}>
                        {service.editorialLead}
                      </p>
                      {service.overview.map((p) => (
                        <p key={p} className={cn("mt-4 max-w-[540px] text-[15px] leading-[1.65]", dark ? "text-white/60" : "text-[#5B6678]")}>
                          {p}
                        </p>
                      ))}
                      <ButtonLink
                        href={service.ctaHref}
                        variant={dark ? "primary-dark" : "primary-light"}
                        size="md"
                        className="mt-9"
                      >
                        {service.ctaLabel}
                      </ButtonLink>
                      <p className="mt-5">
                        <Link href={service.pageHref} className="u-link text-[15px]">
                          View all {service.title} {service.italicAccent} details
                        </Link>
                      </p>
                    </Reveal>
                  </div>
                </div>

                <div>
                  <Reveal>
                    <div className="overflow-hidden rounded-[2px]">
                      <VideoPlaceholder
                        id={SERVICE_VIDEO[service.id]}
                        aspectRatio="4:5"
                        overlay="none"
                        className="aspect-[4/5] sm:aspect-[5/4]"
                      />
                    </div>
                  </Reveal>
                  <ol className="mt-12">
                    {service.pillars.map((pillar, idx) => (
                      <Reveal key={pillar.title} delay={idx * 0.04}>
                        <li className={cn("group grid grid-cols-[48px_1fr] gap-4 border-t py-7 transition-colors duration-300", dark ? "border-white/12 hover:bg-white/[0.03]" : "border-[#0E1B32]/10 hover:bg-[#F2F4F7]/50")}>
                          <span className={cn("pt-1 text-[14px] font-medium", dark ? "text-white/50" : "text-[#5B6678]")}>0{idx + 1}</span>
                          <div>
                            <h3 className={cn("topic-heading !text-[clamp(1.25rem,1.65vw,1.5rem)]", dark && "topic-heading-dark")}>
                              {pillar.title}
                            </h3>
                            <p className={cn("mt-2 text-[15px] leading-[1.6]", dark ? "text-white/60" : "text-[#5B6678]")}>
                              {pillar.description}
                            </p>
                          </div>
                        </li>
                      </Reveal>
                    ))}
                  </ol>
                  <p className={cn("mt-4 text-[13px] leading-[1.6]", dark ? "text-white/45" : "text-[#5B6678]/80")}>
                    {service.governanceNote}
                  </p>
                </div>
              </div>
            </SectionContainer>
          </section>
        );
      })}

      <ProcessScrollytellingSection />

      <ArcTransition from="#FFFFFF" to="#F2F4F7" surface="light" className="!h-[40vh]" />

      {/* How does it start */}
      <section data-surface="light" className="bg-[#F2F4F7] pb-28 sm:pb-36">
        <SectionContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <DisplayHeading lead="How does working" accent="together start?" size="card" />
            </Reveal>
            <ol className="space-y-9">
              {START_STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.05}>
                  <li className="grid grid-cols-[90px_1fr] gap-6">
                    <span className="pt-1.5 text-right text-[13px] font-medium text-[#5B6678]">{s.when}</span>
                    <div>
                      <h3 className="text-[clamp(1.3rem,2vw,1.6rem)] font-medium tracking-[-0.02em] text-[#0E1B32]">{s.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-[1.6] text-[#5B6678]">{s.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </SectionContainer>
      </section>

      {/* Which service fits — form */}
      <section data-surface="light" className="bg-[#F2F4F7] pb-28 sm:pb-36">
        <SectionContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <Reveal>
              <DisplayHeading lead="Which service" accent="fits you?" />
              <ul className="mt-10 space-y-3 text-[15px] text-[#0E1B32]">
                <li className="flex items-start gap-3">
                  <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" aria-hidden="true" />
                  A personal answer from the team, no ticket system.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" aria-hidden="true" />
                  The first conversation is free and without obligation.
                </li>
              </ul>
              <p className="mt-8 text-[14px] text-[#5B6678]">
                Prefer to write? <a href={BRAND.contact.emailHref} className="u-link text-[#0E1B32]">{BRAND.contact.email}</a>
              </p>
              <p className="mt-1 text-[14px] text-[#5B6678]">
                Or call <a href={BRAND.contact.phoneHref} className="u-link text-[#0E1B32]">{BRAND.contact.phoneDisplay}</a>
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </SectionContainer>
      </section>

      {/* Where to next */}
      <section data-surface="light" className="bg-white py-28 sm:py-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="Where to" accent="next?" />
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { kicker: "Page", title: "About Crestora Digital", body: "Who we are, what we believe in and how we work with owners.", href: "/about" },
              ...INSIGHT_ARTICLES.slice(0, 2).map((a) => ({
                kicker: a.category,
                title: a.title,
                body: a.excerpt,
                href: `/insights/${a.slug}`,
              })),
            ].map((c, i) => (
              <Reveal key={c.href} delay={i * 0.05}>
                <Link href={c.href} className="group flex h-full flex-col rounded-[2px] bg-[#F2F4F7] p-7">
                  <span className="text-[13px] text-[#5B6678]">{c.kicker}</span>
                  <span className="mt-3 text-[22px] leading-[1.2] font-medium tracking-[-0.02em] text-[#0E1B32] group-hover:underline">
                    {c.title}
                  </span>
                  <span className="mt-3 text-[14px] leading-[1.55] text-[#5B6678]">{c.body}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] text-[#0E1B32]">
                    Read <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
