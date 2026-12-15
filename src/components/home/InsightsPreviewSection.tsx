import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INSIGHT_ARTICLES } from "@/data/insights";
import Image from "next/image";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ArrowLink } from "@/components/ui/Button";
import { DisplayHeading, SectionContainer } from "@/components/ui/Typography";

export function InsightsPreviewSection() {
  return (
    <section id="insights-preview" data-surface="light" className="bg-white py-28 sm:py-36 lg:py-44">
      <SectionContainer>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <DisplayHeading lead="Guides for sellers" accent="and website owners." />
          </Reveal>
          <ArrowLink href="/insights" className="text-[18px]">
            All articles
          </ArrowLink>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {INSIGHT_ARTICLES.slice(-4).map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.06}>
              <Link href={`/insights/${article.slug}`} className="group block">
                <div data-tilt data-cursor-label="Read" className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[#F2F4F7]">
                  <Image
                    src={article.cover}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-5 text-[14px] text-[#5B6678]">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-2 text-[21px] leading-[1.25] font-medium tracking-[-0.02em] text-[#0E1B32]">
                  {article.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-[#0E1B32]">
                  Read
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
