"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS, type FaqItem } from "@/data/home";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";
import { DisplayHeading, SectionContainer } from "@/components/ui/Typography";
import { cn } from "@/lib/cn";

type Filter = "All" | FaqItem["category"];
const FILTERS: Filter[] = ["All", "General", "Operations", "Services"];

export function FaqAndCtaSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const items = FAQ_ITEMS.filter((f) => filter === "All" || f.category === filter);

  return (
    <section id="faq" data-surface="light" className="bg-white pt-10 pb-28 sm:pb-36 lg:pb-44">
      <SectionContainer>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[410px_1fr] lg:gap-8">
          <div>
            <DisplayHeading lead="What do owners ask" accent="before we start?" size="card" className="!text-[clamp(2.2rem,3.6vw,3.2rem)]" />
            <ul className="mt-10 space-y-1" aria-label="Filter questions">
              {FILTERS.map((f) => {
                const count = f === "All" ? FAQ_ITEMS.length : FAQ_ITEMS.filter((i) => i.category === f).length;
                const active = filter === f;
                return (
                  <li key={f}>
                    <button
                      type="button"
                      onClick={() => setFilter(f)}
                      aria-pressed={active}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between py-2.5 text-left text-[16px] transition-colors",
                        active ? "font-medium text-[#0E1B32]" : "text-[#5B6678] hover:text-[#0E1B32]"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-2 w-2 rounded-full",
                            active ? "border border-[#1A9D8D] bg-[#2FBEA0]" : "border border-[#5B6678]/60"
                          )}
                        />
                        {f === "All" ? "All questions" : f}
                      </span>
                      <span className="text-[14px]">{count}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <ul className="space-y-2">
            {items.map((item) => {
              const isOpen = open === item.id;
              return (
                <li key={item.id} className="rounded-[2px] bg-[#F2F4F7]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${item.id}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 px-7 py-6 text-left"
                  >
                    <span className="text-[19px] font-medium tracking-[-0.015em] text-[#0E1B32] sm:text-[21px]">
                      {item.question}
                    </span>
                    <Plus
                      className={cn("h-5 w-5 shrink-0 text-[#0E1B32] transition-transform duration-300", isOpen && "rotate-45")}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[720px] px-7 pb-7 text-[16px] leading-[1.6] text-[#5B6678]">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </SectionContainer>
    </section>
  );
}
