"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Sticky "Contents" list whose dot follows the section currently being read. */
export function ArticleToc({ sections }: { sections: Array<{ id: string; heading: string }> }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Contents" className="text-[13px]">
      <p className="text-[#5B6678]">Contents</p>
      <ol className="mt-4 space-y-3">
        {sections.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "flex items-start gap-2.5 leading-[1.4] transition-colors",
                  on ? "font-medium text-[#0E1B32]" : "text-[#5B6678] hover:text-[#0E1B32]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-[5px] h-[7px] w-[7px] shrink-0 rounded-full",
                    on ? "border border-[#1A9D8D] bg-[#2FBEA0]" : "border border-[#5B6678]/70"
                  )}
                />
                {s.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
