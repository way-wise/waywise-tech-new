"use client";

import { useEffect, useState } from "react";
import type { LegalSection } from "@/lib/content/legal";

type LegalTocProps = {
  sections: Pick<LegalSection, "id" | "number" | "title">[];
};

/**
 * Sticky "On this page" table of contents with scroll-spy and click highlighting.
 */
export function LegalToc({ sections }: LegalTocProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-120px 0px -65% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Table of contents" className="mt-4">
      <ul className="space-y-2.5 text-[15px] leading-[1.45] lg:text-[16px]">
        {sections.map((section) => {
          const isActive = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(section.id)}
                className={`flex items-baseline gap-2.5 border-l-2 pl-3 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                  isActive
                    ? "border-brand font-semibold text-navy"
                    : "border-transparent text-ink-muted"
                }`}
              >
                <span
                  className={`shrink-0 tabular-nums ${
                    isActive ? "text-brand" : "text-ink-muted/80"
                  }`}
                >
                  {section.number}
                </span>
                <span>{section.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
