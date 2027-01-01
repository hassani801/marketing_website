import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { BRAND, CORE_VALUES } from "@/data/brand";
import { REPORTING_PRINCIPLES } from "@/data/home";
import { ABOUT_IMAGES } from "@/data/images";
import { PageHero } from "@/components/pages/PageHero";
import {
  ArcTransition,
  CardAccordion,
  DotProgress,
  LinkRows,
  ParallaxPhoto,
} from "@/components/pages/PageBlocks";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ArrowLink, ButtonLink, DotLink } from "@/components/ui/Button";
import { DisplayHeading, Eyebrow, Lead, SectionContainer } from "@/components/ui/Typography";

export const metadata: Metadata = pageMetadata({
  title: "About Us: eBay, TikTok Shop & AdSense Team",
  description:
    "Crestora Digital Pvt Ltd is an independent team that manages eBay stores and TikTok Shops and builds Google AdSense websites for owners, with clear reporting.",
  path: "/about",
});

const FOCUS_CARDS = [
  {
    image: ABOUT_IMAGES.focusCommerce,
    title: "eBay store operations",
    role: "Active service",
    body: "Listings, orders, account health and reinstatement support, handled with care.",
  },
  {
    image: ABOUT_IMAGES.focusPublishing,
    title: "Google AdSense websites",
    role: "Active service",
    body: "Editorial planning, site upkeep and policy-compliant monetization.",
  },
  {
    image: ABOUT_IMAGES.focusProducts,
    title: "TikTok Shop operations",
    role: "Active service",
    body: "Products, orders, creators and shop health, managed every day.",
  },
  {
    image: ABOUT_IMAGES.focusReporting,
    title: "Clear reporting",
    role: "Ongoing",
    body: "What was done, how the asset is doing, and what comes next.",
  },
];

const ABOUT_FAQ = [
  {
    id: "who",
    question: "Who is behind Crestora Digital?",
    answer: `${BRAND.legalName} is an independent digital asset management company. We connect owners who hold capital with the operating capability needed to run digital assets properly.`,
  },
  {
    id: "what",
    question: "What do you manage today?",
    answer:
      "Three services are active: eBay store management with account reinstatement support, Google AdSense websites and TikTok Shop management. Etsy, YouTube automation and Vinted are coming soon.",
  },
  {
    id: "affiliation",
    question: "Are you affiliated with eBay, Google or TikTok?",
    answer:
      "No. These are third-party platforms that our services run on. We are independent and not affiliated with, endorsed by or an official partner of any of them.",
  },
  {
    id: "guarantees",
    question: "Do you guarantee revenue or profit?",
    answer:
      "No. Commerce and publishing depend on demand, competition and platform rules. We commit to dedicated handling, compliant operations and honest reporting, never to fixed numbers.",
  },
  {
    id: "contact",
    question: "How do I reach you?",
    answer: `Call or WhatsApp ${BRAND.contact.phoneDisplay}, email ${BRAND.contact.email}, or use the form on the contact page.`,
  },
];

/** Capital (filled dots) meets Capability (outlined dots); Crestora is the overlap. */
function CapitalCapabilityGraphic() {
  const r = 165;
  const L = { x: 330, y: 200 };
  const R = { x: 570, y: 200 };
  const dots: Array<{ x: number; y: number; side: "L" | "R" }> = [];
  for (let x = 150; x <= 750; x += 15) {
    for (let y = 30; y <= 370; y += 15) {
      const inL = (x - L.x) ** 2 + (y - L.y) ** 2 <= r * r;
      const inR = (x - R.x) ** 2 + (y - R.y) ** 2 <= r * r;
      if (inL && !inR) dots.push({ x, y, side: "L" });
      else if (inR && !inL) dots.push({ x, y, side: "R" });
    }
  }
  return (
    <svg viewBox="0 0 900 400" className="h-auto w-full" role="img" aria-label="Capital and capability overlap in Crestora Digital">
      <defs>
        <clipPath id="cc-left">
          <circle cx={L.x} cy={L.y} r={r} />
        </clipPath>
      </defs>
      {dots.map((d, i) =>
        d.side === "L" ? (
          <circle key={i} cx={d.x} cy={d.y} r={4.6} fill="#0E1B32" />
        ) : (
          <circle key={i} cx={d.x} cy={d.y} r={4} fill="none" stroke="#0E1B32" strokeWidth={1.3} />
        )
      )}
      <circle cx={R.x} cy={R.y} r={r} fill="#0E1B32" clipPath="url(#cc-left)" />
      <text x="450" y="208" textAnchor="middle" fill="#fff" fontSize="22" fontFamily="var(--font-sans)" fontWeight="500">
        Crestora
      </text>
      <circle cx="450" cy="236" r="4" fill="#2FBEA0" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        videoId="ABOUT_HERO_VIDEO"
        label="About Crestora Digital"
        lead="Crestora Digital,"
        accent="your asset's operating team."
        actions={
          <ButtonLink href="/contact" variant="primary-dark" size="md" showArrow={false}>
            Start a conversation
          </ButtonLink>
        }
        aside={
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>eBay stores</span>
            <span className="text-white/40">·</span>
            <span>TikTok Shops</span>
            <span className="text-white/40">·</span>
            <span>Google AdSense websites</span>
            <span className="text-white/40">·</span>
            <span>Plain-language reporting</span>
          </span>
        }
      >
        Store operations, publishing, compliance and reporting in one team. You speak directly
        with the people who run your asset.
      </PageHero>

      <ArcTransition from="#0E1B32" to="#F2F4F7" surface="dark" />

      {/* Who is behind */}
      <section data-surface="light" className="bg-[#F2F4F7] pb-28 sm:pb-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="Who is behind" accent="Crestora Digital?" />
          </Reveal>
          <Reveal delay={0.06}>
            <Lead className="mt-8">
              {BRAND.legalName} is an independent digital asset management company. We connect
              owners who hold capital with the daily operating capability their digital assets
              need.
            </Lead>
            <DotLink href="/services" className="mt-6 !text-[16px]">
              Read more
            </DotLink>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {FOCUS_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-white">
                  <Image
                    src={card.image.src}
                    alt={card.image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover grayscale-[35%] transition-[filter] duration-500 hover:grayscale-0"
                  />
                </div>
                <p className="mt-4 flex items-center gap-2 text-[15px] font-medium text-[#0E1B32]">
                  <span className="h-2 w-2 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" aria-hidden="true" />
                  {card.title}
                </p>
                <p className="mt-0.5 text-[14px] text-[#5B6678]">{card.role}</p>
                <p className="mt-3 max-w-[300px] text-[14px] leading-[1.55] text-[#0E1B32]/85">{card.body}</p>
              </Reveal>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* Values */}
      <section data-surface="light" className="bg-[#F2F4F7] pb-28 sm:pb-36">
        <SectionContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <DisplayHeading lead="What do we" accent="believe in?" size="card" />
            </Reveal>
            <dl className="space-y-10">
              {CORE_VALUES.map((v, i) => (
                <Reveal key={v.id} delay={i * 0.04}>
                  <div className="group grid grid-cols-1 gap-2 sm:grid-cols-[240px_1fr] sm:gap-8">
                    <dt className="topic-heading !text-[clamp(1.2rem,1.5vw,1.4rem)]">{v.title}</dt>
                    <dd className="text-[15px] leading-[1.6] text-[#5B6678]">{v.summary}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </SectionContainer>
      </section>

      {/* Gallery */}
      <section data-surface="light" className="overflow-hidden bg-white py-28 sm:py-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="How does it" accent="look at work?" />
          </Reveal>
          <div className="mt-20 grid grid-cols-2 gap-5 lg:grid-cols-4">
            <ParallaxPhoto src={ABOUT_IMAGES.gallery1.src} alt={ABOUT_IMAGES.gallery1.alt} className="aspect-[4/5]" strength={20} />
            <ParallaxPhoto src={ABOUT_IMAGES.gallery2.src} alt={ABOUT_IMAGES.gallery2.alt} className="aspect-[4/5] lg:mt-10" strength={50} />
            <ParallaxPhoto src={ABOUT_IMAGES.gallery3.src} alt={ABOUT_IMAGES.gallery3.alt} className="aspect-[4/5] lg:mt-16" strength={35} />
            <ParallaxPhoto src={ABOUT_IMAGES.gallery4.src} alt={ABOUT_IMAGES.gallery4.alt} className="aspect-[4/5] lg:mt-6" strength={60} />
          </div>
        </SectionContainer>
      </section>

      {/* Capital meets capability */}
      <section data-surface="light" className="bg-white pb-28 sm:pb-40">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="Capital means owners." accent="Capability means operators." />
          </Reveal>
          <Reveal delay={0.06}>
            <Lead className="mt-8">
              Owners bring the asset and the capital. We bring the routines, the compliance habits
              and the reporting that keep it healthy. Crestora Digital sits where both meet.
            </Lead>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_minmax(0,720px)_1fr]">
              <div className="text-center lg:text-right">
                <p className="display-sans text-[clamp(2.4rem,4vw,3.6rem)] text-[#0E1B32]">Capital</p>
                <p className="display-serif text-[20px] text-[#0E1B32]">owners</p>
              </div>
              <CapitalCapabilityGraphic />
              <div className="text-center lg:text-left">
                <p className="display-sans text-[clamp(2.4rem,4vw,3.6rem)] text-[#0E1B32]">Capability</p>
                <p className="display-serif text-[20px] text-[#0E1B32]">operators</p>
              </div>
            </div>
          </Reveal>
        </SectionContainer>
      </section>

      {/* Commitments, honest numbers only */}
      <section data-surface="light" className="bg-white pb-10">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="What do we" accent="commit to?" />
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2">
            <Reveal>
              <p className="serif-upright text-[clamp(5rem,10vw,8.5rem)] leading-[0.9] text-[#0E1B32]">3</p>
              <p className="mt-4 text-[15px] text-[#0E1B32]">Active services</p>
              <div className="mt-3"><DotProgress total={12} filled={12} /></div>
              <p className="mt-3 text-[14px] text-[#5B6678]">eBay stores, TikTok Shops and Google AdSense websites. Nothing we cannot run properly.</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="serif-upright text-[clamp(5rem,10vw,8.5rem)] leading-[0.9] text-[#0E1B32]">0</p>
              <p className="mt-4 text-[15px] text-[#0E1B32]">Guaranteed-profit promises</p>
              <div className="mt-3"><DotProgress total={12} filled={1} /></div>
              <p className="mt-3 text-[14px] text-[#5B6678]">We report what is real, including what did not work.</p>
            </Reveal>
          </div>
        </SectionContainer>
      </section>

      <ArcTransition from="#FFFFFF" to="#0E1B32" surface="light" />

      {/* Reporting principles on dark */}
      <section data-surface="dark" className="bg-[#0E1B32] pt-6 pb-28 text-white sm:pb-36">
        <SectionContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <DisplayHeading lead="How do owners" accent="stay informed?" size="card" surface="dark" />
              <Lead surface="dark" className="mt-6 !text-[17px]">
                Dedicated handling takes the daily routine off your desk. Structured reporting keeps
                you in control of it.
              </Lead>
            </Reveal>
            <dl className="space-y-10">
              {REPORTING_PRINCIPLES.map((p, i) => (
                <Reveal key={p.label} delay={i * 0.04}>
                  <div className="group grid grid-cols-1 gap-2 sm:grid-cols-[240px_1fr] sm:gap-8">
                    <dt className="topic-heading topic-heading-dark !text-[clamp(1.2rem,1.5vw,1.4rem)]">{p.label}</dt>
                    <dd className="text-[15px] leading-[1.6] text-white/65">{p.description}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </SectionContainer>
      </section>

      {/* Start small */}
      <section data-surface="light" className="bg-[#F2F4F7] py-28 sm:py-36">
        <SectionContainer>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
            <Reveal>
              <Eyebrow>How we start</Eyebrow>
              <DisplayHeading
                lead="Scope first,"
                accent="commitment second."
                size="card"
                className="mt-4"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[2px] bg-white p-7 sm:p-9">
                <p className="flex items-center gap-2 text-[14px] text-[#5B6678]">
                  <span className="h-2 w-2 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" aria-hidden="true" />
                  First conversation
                </p>
                <p className="mt-2 text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium tracking-[-0.02em] text-[#0E1B32]">
                  A plain-spoken look at your asset, before anything is signed.
                </p>
                <div className="mt-8"><DotProgress total={12} filled={12} /></div>
                <div className="mt-3 flex justify-between text-[13px] text-[#5B6678]">
                  <span>Conversation</span>
                  <span>Written scope</span>
                </div>
                <p className="mt-6 max-w-[560px] text-[15px] leading-[1.6] text-[#5B6678]">
                  We discuss your goals, the current state of the store or site, and what dedicated
                  handling would cover. You decide with a written scope in hand.
                </p>
                <ArrowLink href="/contact" className="mt-6 text-[15px]">
                  Start a conversation
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </SectionContainer>
      </section>

      {/* Reach us */}
      <section data-surface="light" className="bg-white py-28 sm:py-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="Where can you" accent="reach us?" />
          </Reveal>
          <Reveal delay={0.06}>
            <Lead className="mt-8">We work remotely with owners. Phone and email reach the team directly.</Lead>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              { label: "Phone", value: BRAND.contact.phoneDisplay, href: BRAND.contact.phoneHref, cta: "Call us" },
              { label: "Email", value: BRAND.contact.email, href: BRAND.contact.emailHref, cta: "Write to us" },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-[2px] bg-[#F2F4F7]">
                  <div
                    aria-hidden="true"
                    className="relative h-44 sm:h-52"
                    style={{
                      backgroundImage: "radial-gradient(circle, rgba(14,27,50,0.22) 1.2px, transparent 1.4px)",
                      backgroundSize: "18px 18px",
                    }}
                  >
                    <span
                      className="absolute h-3 w-3 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]"
                      style={{ left: i === 0 ? "38%" : "62%", top: "42%" }}
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <p className="text-[14px] text-[#5B6678]">{c.label}</p>
                    <p className="mt-2 text-[19px] text-[#0E1B32]">
                      <a href={c.href} className="u-link">{c.value}</a>
                    </p>
                    <p className="mt-5">
                      <a href={c.href} className="inline-flex items-center gap-2 text-[15px] text-[#0E1B32]">
                        <span className="u-link">{c.cta}</span> <span aria-hidden="true">→</span>
                      </a>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* What next */}
      <section data-surface="light" className="bg-[#F2F4F7] py-28 sm:py-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="What happens next?" accent="Talk to us or read on." />
          </Reveal>
          <div className="mt-16">
            <LinkRows
              items={[
                { label: "Start a conversation", href: "/contact" },
                { label: "Explore our services", href: "/services" },
                { label: "Read our insights", href: "/insights" },
                { label: `Call ${BRAND.contact.phoneDisplay}`, href: BRAND.contact.phoneHref, external: true },
              ]}
            />
          </div>
        </SectionContainer>
      </section>

      {/* FAQ */}
      <section data-surface="light" className="bg-[#F2F4F7] pb-28 sm:pb-36">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead="Who we are," accent="briefly answered." />
          </Reveal>
          <div className="mt-14 max-w-[720px]">
            <CardAccordion items={ABOUT_FAQ} />
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
