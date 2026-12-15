"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightArticle,
  type InsightCategory,
} from "@/data/insights";
import { contactHref } from "@/data/contact";
import { cn } from "@/lib/cn";

function Dot({ active }: { active?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-[7px] w-[7px] shrink-0 rounded-full",
        active ? "border border-[#1A9D8D] bg-[#2FBEA0]" : "border border-[#0E1B32]/60"
      )}
    />
  );
}

function ArticleCard({ article }: { article: InsightArticle }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex h-full flex-col rounded-[2px] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-34px_rgba(14,27,50,0.35)] sm:p-7"
    >
      <div className="flex items-center justify-between gap-3 text-[13px]">
        <span className="flex items-center gap-2 font-medium text-[#0E1B32]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0E1B32]" aria-hidden="true" />
          {article.category}
        </span>
        <span className="text-[#5B6678]">{article.readTime}</span>
      </div>
      <h3 className="mt-4 text-[22px] leading-[1.2] font-medium tracking-[-0.02em] text-[#0E1B32]">
        {article.title}
      </h3>
      <p className="mt-3 text-[14px] leading-[1.6] text-[#5B6678]">{article.excerpt}</p>
      <div className="mt-auto flex items-center justify-between pt-8 text-[13px] text-[#5B6678]">
        <span className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0E1B32] text-[10px] font-medium text-white" aria-hidden="true">
            C
          </span>
          {article.editorialByline}
        </span>
        <ArrowRight className="h-4 w-4 text-[#0E1B32] transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden="true" />
      </div>
    </Link>
  );
}

function TopicsCta() {
  const topics = ["eBay Store Management", "TikTok Shop Management", "Google AdSense Website"];
  return (
    <div className="col-span-full flex flex-col gap-6 rounded-[2px] bg-white p-7 sm:flex-row sm:items-center sm:gap-10 sm:p-9">
      <div aria-hidden="true" className="relative hidden h-24 w-20 shrink-0 sm:block">
        <span className="absolute inset-0 translate-x-2 -translate-y-1 rotate-6 rounded-[2px] border border-[#0E1B32]/15 bg-white" />
        <span className="absolute inset-0 rounded-[2px] border border-[#0E1B32]/20 bg-white p-3">
          <span className="block h-1 w-8 bg-[#0E1B32]" />
          <span className="mt-2 block h-0.5 w-10 bg-[#0E1B32]/25" />
          <span className="mt-1 block h-0.5 w-9 bg-[#0E1B32]/25" />
          <span className="mt-1 block h-0.5 w-10 bg-[#0E1B32]/25" />
          <span className="absolute right-2.5 bottom-3 h-2.5 w-2.5 rounded-full border border-[#1A9D8D] bg-[#2FBEA0]" />
        </span>
      </div>
      <div>
        <p className="text-[clamp(1.3rem,2vw,1.6rem)] font-medium tracking-[-0.02em] text-[#0E1B32]">
          Your asset, discussed in one conversation.
        </p>
        <p className="mt-1.5 text-[15px] text-[#5B6678]">
          Free, without obligation, and in plain language. Pick the topic that fits:
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {topics.map((t) => (
            <Link
              key={t}
              href={contactHref(t)}
              className="rounded-[2px] border border-[#0E1B32] px-4 py-2 text-[14px] text-[#0E1B32] transition-colors hover:bg-[#0E1B32] hover:text-white"
            >
              {t}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function InsightsIndexClient() {
  const [category, setCategory] = useState<"All" | InsightCategory>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map = new Map<string, number>([["All", INSIGHT_ARTICLES.length]]);
    INSIGHT_ARTICLES.forEach((a) => map.set(a.category, (map.get(a.category) ?? 0) + 1));
    return map;
  }, []);

  const filtered = INSIGHT_ARTICLES.filter((a) => {
    const inCat = category === "All" || a.category === category;
    const q = query.trim().toLowerCase();
    const inQuery = !q || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(q);
    return inCat && inQuery;
  });

  const [featured, ...others] = INSIGHT_ARTICLES;

  return (
    <div>
      {/* Featured + side list */}
      <span className="inline-block rounded-[2px] bg-[#0E1B32]/8 px-3 py-1.5 text-[13px] text-[#0E1B32]">
        Fundamentals
      </span>
      <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Link href={`/insights/${featured.slug}`} className="group block">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] bg-white">
            <Image
              src={featured.cover}
              alt=""
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <p className="mt-6 flex items-center gap-2 text-[13px] text-[#5B6678]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0E1B32]" aria-hidden="true" />
            {featured.category}
          </p>
          <h2 className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.12] font-medium tracking-[-0.03em] text-[#0E1B32]">
            {featured.title}
          </h2>
          <p className="mt-3 max-w-[620px] text-[16px] leading-[1.6] text-[#5B6678]">{featured.subtitle}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-[#0E1B32]">
            Read article, {featured.readTime.replace(" read", "")}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.6} aria-hidden="true" />
          </span>
        </Link>

        <ul className="space-y-8 lg:pt-2">
          {others.map((a) => (
            <li key={a.slug}>
              <Link href={`/insights/${a.slug}`} className="group block">
                <p className="flex items-center gap-2 text-[13px] text-[#5B6678]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0E1B32]" aria-hidden="true" />
                  {a.category}
                </p>
                <p className="mt-1.5 text-[19px] leading-[1.3] font-medium tracking-[-0.015em] text-[#0E1B32] group-hover:underline">
                  {a.title}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* All articles */}
      <span className="mt-24 inline-block rounded-[2px] bg-[#0E1B32]/8 px-3 py-1.5 text-[13px] text-[#0E1B32]">
        All articles
      </span>

      <label className="mt-5 flex w-full max-w-[460px] items-center gap-3 rounded-[2px] border border-[#0E1B32]/20 bg-white px-4 py-3">
        <Search className="h-4 w-4 text-[#5B6678]" aria-hidden="true" />
        <span className="sr-only">Search articles</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a topic, e.g. dropshipping"
          className="w-full bg-transparent text-[15px] text-[#0E1B32] outline-none placeholder:text-[#5B6678]/80"
        />
      </label>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
        {INSIGHT_CATEGORIES.map((c) => {
          const active = category === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-[2px] border px-3.5 py-2 text-[14px] transition-colors",
                active
                  ? "border-[#0E1B32] bg-white text-[#0E1B32]"
                  : "border-[#0E1B32]/20 bg-transparent text-[#0E1B32]/80 hover:border-[#0E1B32]/60"
              )}
            >
              <Dot active={active} />
              {c}
              <span className="text-[#5B6678]">{counts.get(c) ?? 0}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 3).map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
        <TopicsCta />
        {filtered.slice(3).map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-10 text-[15px] text-[#5B6678]">
            No article matches yet. Try another word or topic.
          </p>
        )}
      </div>
    </div>
  );
}
