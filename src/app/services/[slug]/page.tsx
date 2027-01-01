import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServicePage, SERVICE_PAGES } from "@/data/service-pages";
import { SERVICE_CATEGORIES } from "@/data/services";
import { contactHref } from "@/data/contact";
import { getInsightBySlug } from "@/data/insights";
import { breadcrumbLd, faqLd, ORGANIZATION_ID, pageMetadata, SITE_URL } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { CardAccordion } from "@/components/pages/PageBlocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { DisplayHeading, SectionContainer } from "@/components/ui/Typography";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/services/${page.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  const service = SERVICE_CATEGORIES.find((s) => s.id === page?.serviceId);
  if (!page || !service) notFound();

  const parent = page.parentSlug ? getServicePage(page.parentSlug) : undefined;
  const related = page.related.flatMap((s) => getServicePage(s) ?? []);
  const articles = page.articles.flatMap((s) => getInsightBySlug(s) ?? []);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    ...(parent ? [{ name: parent.navLabel, path: `/services/${parent.slug}` }] : []),
    { name: page.navLabel, path: `/services/${page.slug}` },
  ];

  return (
    <>
      {service.availability === "active" && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.navLabel,
            serviceType: page.navLabel,
            description: page.metaDescription,
            url: `${SITE_URL}/services/${page.slug}`,
            provider: { "@id": ORGANIZATION_ID },
          }}
        />
      )}
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(page.faqs)} />

      <section data-surface="light" className="bg-white pt-28 pb-20 sm:pt-36 sm:pb-28">
        <SectionContainer>
          <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B6678]">
            <ol className="flex flex-wrap gap-x-1.5">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex gap-x-1.5">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path} className="hover:text-[#0E1B32]">{c.name}</Link>
                  ) : (
                    <span aria-current="page">{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="flex items-center gap-2 text-[14px] text-[#5B6678]">
                <span className="h-2 w-2 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" aria-hidden="true" />
                {service.availabilityLabel}
              </p>
              <DisplayHeading
                as="h1"
                lead={page.h1}
                accent={page.h1Accent}
                className="mt-5 !text-[clamp(2.4rem,5vw,4.6rem)]"
              />
              <p className="mt-8 max-w-[640px] text-[17px] leading-[1.6] text-[#5B6678] sm:text-[19px]">{page.intro}</p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <ButtonLink href="#inquiry" variant="primary-light" size="md" showArrow={false}>
                  {service.availability === "active" ? "Start a conversation" : "Register interest"}
                </ButtonLink>
                <ArrowLink href="#scope" className="text-[16px]">See what is included</ArrowLink>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] lg:aspect-auto lg:h-[560px]">
              <Image
                src={page.image.src}
                alt={page.image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </SectionContainer>
      </section>

      <section data-surface="light" className="bg-white pb-24 sm:pb-32">
        <SectionContainer>
          <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#0E1B32]">This service fits if</h2>
          <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {page.fit.map((f) => (
              <li key={f} className="rounded-[2px] bg-[#F2F4F7] p-7 text-[18px] leading-[1.4] font-medium tracking-[-0.01em] text-[#0E1B32]">
                {f}
              </li>
            ))}
          </ul>
        </SectionContainer>
      </section>

      <section id="scope" data-surface="light" className="scroll-mt-16 bg-[#F2F4F7] py-24 sm:py-32">
        <SectionContainer>
          <Reveal>
            <DisplayHeading lead={page.groupsHeading[0]} accent={page.groupsHeading[1]} />
          </Reveal>
          <div className="mt-12">
            {page.groups.map((group) => (
              <div
                key={group.heading}
                className="grid grid-cols-1 gap-8 border-t border-[#0E1B32]/10 py-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16"
              >
                <div>
                  <h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.2] font-medium tracking-[-0.02em] text-[#0E1B32]">
                    {group.heading}
                  </h3>
                  <p className="mt-3 max-w-[420px] text-[16px] leading-[1.6] text-[#5B6678]">{group.summary}</p>
                  {group.href && (
                    <Link href={group.href} className="u-link mt-5 text-[15px] text-[#0E1B32]">
                      {getServicePage(group.href.split("/").pop() ?? "")?.navLabel} in detail
                    </Link>
                  )}
                </div>
                <ul className="grid grid-cols-1 content-start gap-x-8 gap-y-3 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-[1.55] text-[#0E1B32]">
                      <span aria-hidden="true" className="mt-[8px] h-2 w-2 shrink-0 rounded-full bg-[#2FBEA0]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[760px] text-[13px] leading-[1.6] text-[#5B6678]">{service.governanceNote}</p>
        </SectionContainer>
      </section>

      {page.steps && page.stepsHeading && (
        <section data-surface="dark" className="bg-[#0E1B32] py-24 text-white sm:py-32">
          <SectionContainer>
            <Reveal>
              <DisplayHeading lead={page.stepsHeading[0]} accent={page.stepsHeading[1]} surface="dark" />
            </Reveal>
            <ol className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((s, i) => (
                <li key={s.title} className="group">
                  <span className="serif-upright text-[44px] leading-none text-white/55">{i + 1}</span>
                  <h3 className="topic-heading topic-heading-dark mt-4 block !text-[clamp(1.25rem,1.6vw,1.5rem)]">{s.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-white/70">{s.body}</p>
                </li>
              ))}
            </ol>
          </SectionContainer>
        </section>
      )}

      <section data-surface="light" className="bg-[#F2F4F7] py-24 sm:py-32">
        <SectionContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <DisplayHeading lead="Questions," accent="answered plainly." />
            <CardAccordion items={page.faqs} />
          </div>
        </SectionContainer>
      </section>

      <section id="inquiry" data-surface="light" className="scroll-mt-10 bg-white py-24 sm:py-32">
        <SectionContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <DisplayHeading lead={page.closing[0]} accent={page.closing[1]} />
              <p className="mt-8 max-w-[440px] text-[17px] leading-[1.6] text-[#5B6678]">
                The first conversation is free and without obligation. We tell you what we would do, and
                also when we are not the right fit.
              </p>
            </div>
            <ContactForm initialSubject={page.topic} />
          </div>
        </SectionContainer>
      </section>

      <section data-surface="light" className="bg-[#F2F4F7] py-24 sm:py-32">
        <SectionContainer>
          <DisplayHeading lead="Related services" accent="and guides." />
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <ul>
              {related.map((r) => (
                <li key={r.slug} className="border-t border-[#0E1B32]/10">
                  <Link href={`/services/${r.slug}`} className="group -mx-3 block rounded-[4px] px-3 py-6 transition-colors duration-300 hover:bg-white/70">
                    <span className="topic-heading !text-[clamp(1.25rem,1.6vw,1.5rem)]">
                      {r.navLabel}
                    </span>
                    <span className="mt-2 block text-[15px] leading-[1.55] text-[#5B6678]">{r.groups[0].summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {articles.map((a) => (
                <Link key={a.slug} href={`/insights/${a.slug}`} className="group block">
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-[2px] bg-white">
                    <Image src={a.cover} alt="" fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover" />
                  </span>
                  <span className="mt-4 block text-[13px] text-[#5B6678]">Guide · {a.readTime}</span>
                  <span className="topic-heading mt-1.5 !text-[clamp(1.15rem,1.4vw,1.35rem)]">
                    {a.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-12 text-[14px] text-[#5B6678]">
            Looking for something else?{" "}
            <Link href={contactHref("General Inquiry")} className="u-link text-[#0E1B32]">Ask us directly</Link>
          </p>
        </SectionContainer>
      </section>
    </>
  );
}
