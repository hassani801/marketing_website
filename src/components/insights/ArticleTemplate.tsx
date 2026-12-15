import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { InsightArticle } from "@/data/insights";
import type { ServicePageContent } from "@/data/service-pages";
import { ArticleToc } from "@/components/insights/ArticleToc";
import { ButtonLink } from "@/components/ui/Button";
import { DisplayHeading, SectionContainer } from "@/components/ui/Typography";

interface ArticleTemplateProps {
  article: InsightArticle;
  relatedArticles: InsightArticle[];
  relatedServices: ServicePageContent[];
}

function InlineCta() {
  return (
    <aside className="my-14 flex flex-col gap-6 rounded-[2px] bg-white p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="flex items-start gap-6">
        <div aria-hidden="true" className="relative hidden h-20 w-16 shrink-0 sm:block">
          <span className="absolute inset-0 translate-x-1.5 -translate-y-1 rotate-6 rounded-[2px] border border-[#0E1B32]/15 bg-white" />
          <span className="absolute inset-0 rounded-[2px] border border-[#0E1B32]/20 bg-white p-2.5">
            <span className="block h-1 w-6 bg-[#0E1B32]" />
            <span className="mt-2 block h-0.5 w-8 bg-[#0E1B32]/25" />
            <span className="mt-1 block h-0.5 w-7 bg-[#0E1B32]/25" />
            <span className="absolute right-2 bottom-2.5 h-2 w-2 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" />
          </span>
        </div>
        <div>
          <p className="text-[20px] leading-[1.25] font-medium tracking-[-0.02em] text-[#0E1B32]">
            First conversation: what does your asset need?
          </p>
          <p className="mt-2 max-w-[360px] text-[14px] leading-[1.55] text-[#5B6678]">
            Free and without obligation. We look at your store or site and tell you honestly
            whether dedicated handling makes sense.
          </p>
        </div>
      </div>
      <Link
        href="/contact"
        className="inline-flex shrink-0 items-center gap-2.5 rounded-[2px] bg-[#0E1B32] px-5 py-3 text-[15px] text-white transition-colors hover:bg-[#1B3052]"
      >
        <span className="h-2 w-2 rounded-full bg-[#2FBEA0]" aria-hidden="true" />
        Start a conversation
        <ArrowDown className="h-4 w-4 -rotate-90" strokeWidth={1.6} aria-hidden="true" />
      </Link>
    </aside>
  );
}

export function ArticleTemplate({ article, relatedArticles, relatedServices }: ArticleTemplateProps) {
  return (
    <div className="bg-[#F2F4F7]">
      <article data-surface="light" className="pt-28 pb-24 text-[#0E1B32] sm:pt-36">
        <SectionContainer>
          {/* Header, offset like the reference */}
          <header className="mx-auto max-w-[840px]">
            <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B6678]">
              <Link href="/" className="hover:text-[#0E1B32]">Home</Link>
              <span className="mx-1.5">/</span>
              <Link href="/insights" className="hover:text-[#0E1B32]">Insights</Link>
              <span className="mx-1.5">/</span>
              <span>{article.title}</span>
            </nav>

            <span className="mt-6 inline-flex items-center gap-2 rounded-[2px] bg-[#0E1B32]/8 px-3 py-1.5 text-[13px] font-medium text-[#0E1B32]">
              <span className="h-2 w-2 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" aria-hidden="true" />
              {article.category}
            </span>

            <h1 className="mt-5 text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.06] font-medium tracking-[-0.035em]">
              {article.title}
            </h1>
            <p className="mt-5 text-[18px] leading-[1.55] text-[#5B6678]">{article.subtitle}</p>

            <div className="mt-7 flex items-center gap-3 text-[13px] text-[#5B6678]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E1B32] text-[13px] font-medium text-white" aria-hidden="true">
                C
              </span>
              <span>
                by <span className="font-medium text-[#0E1B32]">{article.editorialByline}</span>
                <br />
                {article.readTime}
              </span>
            </div>

            <ButtonLink href="/contact" variant="secondary-light" size="sm" showArrow={false} className="mt-6">
              Start a conversation
            </ButtonLink>

            <div className="mt-10 rounded-[2px] bg-[#0E1B32] p-7 text-white sm:p-9">
              <p className="flex items-center gap-2 text-[13px] text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2FBEA0]" aria-hidden="true" />
                In short
              </p>
              <ul className="mt-4 space-y-3">
                {article.keyTakeaways.map((t) => (
                  <li key={t} className="text-[17px] leading-[1.5] font-medium text-white sm:text-[19px]">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[2px] bg-white">
              <Image src={article.cover} alt="" fill preload sizes="(min-width: 1024px) 840px, 100vw" className="object-cover" />
            </div>
          </header>

          {/* Body with sticky contents */}
          <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-[220px_minmax(0,720px)] lg:justify-center lg:gap-16">
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <ArticleToc sections={article.sections.map((s) => ({ id: s.id, heading: s.heading }))} />
              </div>
            </aside>

            <div>
              {article.sections.map((section, i) => (
                <Fragment key={section.id}>
                  <section id={section.id} className="scroll-mt-28 pb-14">
                    <h2 className="text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.15] font-medium tracking-[-0.025em]">
                      {section.heading}
                    </h2>
                    <div className="mt-5 space-y-5">
                      {section.paragraphs.map((p) => (
                        <p key={p} className="text-[16px] leading-[1.75] text-[#0E1B32]/90 sm:text-[17px]">
                          {p}
                        </p>
                      ))}
                    </div>

                    {section.bulletPoints && section.bulletPoints.length > 0 && (
                      <ol className="mt-6 space-y-3">
                        {section.bulletPoints.map((point, idx) => (
                          <li key={point} className="grid grid-cols-[34px_1fr] text-[15px] leading-[1.6] sm:text-[16px]">
                            <span className="text-[13px] text-[#5B6678]">0{idx + 1}</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {section.callout && (
                      <aside className="mt-8 rounded-[2px] bg-white p-6 sm:p-7">
                        <p className="flex items-center gap-2 text-[13px] text-[#5B6678]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2FBEA0]" aria-hidden="true" />
                          {section.callout.label}
                        </p>
                        <p className="mt-3 text-[18px] leading-[1.5] font-medium">{section.callout.text}</p>
                      </aside>
                    )}
                  </section>
                  {i === 1 && <InlineCta />}
                </Fragment>
              ))}

              {relatedServices.length > 0 && (
                <div className="mb-10 rounded-[2px] bg-white p-6 sm:p-7">
                  <p className="text-[13px] text-[#5B6678]">We can do this for you</p>
                  <ul className="mt-3 space-y-2">
                    {relatedServices.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="u-link text-[18px] font-medium">
                          {s.navLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="border-t border-[#0E1B32]/10 pt-6 text-[13px] leading-[1.6] text-[#5B6678]">
                {article.closingNote}
              </p>
            </div>
          </div>
        </SectionContainer>
      </article>

      {relatedArticles.length > 0 && (
        <section data-surface="light" className="bg-white py-28 sm:py-36">
          <SectionContainer>
            <DisplayHeading lead="Where to" accent="next?" />
            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedArticles.slice(0, 3).map((r) => (
                <Link key={r.slug} href={`/insights/${r.slug}`} className="group flex flex-col rounded-[2px] bg-[#F2F4F7] p-7">
                  <span className="text-[13px] text-[#5B6678]">{r.category}</span>
                  <span className="mt-3 text-[22px] leading-[1.2] font-medium tracking-[-0.02em] text-[#0E1B32] group-hover:underline">
                    {r.title}
                  </span>
                  <span className="mt-3 text-[14px] leading-[1.55] text-[#5B6678]">{r.excerpt}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] text-[#0E1B32]">
                    Read
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </SectionContainer>
        </section>
      )}
    </div>
  );
}
