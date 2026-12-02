"use client";

import Link from "next/link";
import { useState } from "react";
import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import { portfolioProjects } from "@/lib/content/portfolio";
import type { PortfolioProjectsContent } from "@/lib/content/our-work-categories";

/**
 * The project grid after the Hero + logos on /our-work (owner's reference, 2026-11-29). At 1920: a
 * centred header (eyebrow, two-line heading, 18px description), a row of seven category buttons
 * (54px tall, the selected one brand red), then six 504px cards in three columns, 24px apart (25px
 * between rows): a 504x360 photo over a white body with two pills, a 28px title and a 20px
 * description. Sizes are the 1920 values times --u. When `categoryRoutes` is provided, each
 * category pill links to its category details page; otherwise the buttons filter cards locally.
 */
export function PortfolioProjects({
  content = portfolioProjects,
  activeCategory,
  categoryRoutes,
}: {
  content?: PortfolioProjectsContent;
  activeCategory?: string;
  categoryRoutes?: Record<string, string>;
} = {}) {
  const { eyebrow, heading, description, categories, filterLabel, projects } =
    content;
  const [selectedState, setSelectedState] = useState(
    activeCategory ?? categories[0],
  );
  const active = activeCategory ?? selectedState;
  const shown = categoryRoutes
    ? projects
    : projects.filter((project) => project.categories.includes(active));

  return (
    <section
      id="portfolio-projects"
      aria-labelledby="portfolio-projects-heading"
      className="bg-[#ebe4df] [--u:0.85px] md:[--u:0.9px] lg:[--u:clamp(0.6667px,0.05208vw,1px)]"
    >
      <Container className="py-14 md:py-20 lg:py-[calc(var(--u)*100)]">
        <Reveal each>
          <div className="flex flex-col items-center text-center">
            <SectionEyebrow
              weight="bold"
              tracking="0.069em"
              className="ww-rise"
            >
              {eyebrow}
            </SectionEyebrow>
            <SectionHeading
              id="portfolio-projects-heading"
              className="mt-2 lg:mt-[calc(var(--u)*10)]"
            >
              <MaskLine order={1}>{heading.first}</MaskLine>
              <MaskLine order={2} className="text-brand">
                {heading.accent}
              </MaskLine>
            </SectionHeading>
            <p
              style={revealOrder(3)}
              className="ww-rise mt-3 text-[17px] leading-[1.45] text-steel lg:mt-[calc(var(--u)*16)] lg:text-[max(15px,calc(var(--u)*18))]"
            >
              {description}
            </p>
          </div>

          <div
            role="group"
            aria-label={filterLabel}
            style={revealOrder(4)}
            className="ww-rise mt-8 flex flex-wrap justify-center gap-3 lg:mt-[calc(var(--u)*46)] lg:gap-[calc(var(--u)*16)]"
          >
            {categories.map((category) => {
              const selected = category === active;
              const routeHref = categoryRoutes?.[category];
              const pillClass = `inline-flex h-11 items-center justify-center rounded-md border px-5 text-[16px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:h-[max(44px,calc(var(--u)*54))] lg:px-[calc(var(--u)*29)] lg:text-[max(15px,calc(var(--u)*20))] ${
                selected
                  ? "border-brand bg-brand text-white"
                  : "border-[#cbbfb4] bg-[#f4efea] text-ink hover:border-ink"
              }`;

              if (routeHref) {
                return (
                  <Link
                    key={category}
                    href={routeHref}
                    aria-current={selected ? "page" : undefined}
                    className={pillClass}
                  >
                    {category}
                  </Link>
                );
              }

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedState(category)}
                  className={pillClass}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-[calc(var(--u)*41)] lg:grid-cols-3 lg:gap-x-[calc(var(--u)*24)] lg:gap-y-[calc(var(--u)*25)]">
            {shown.map((project, index) => (
              <li
                key={project.id}
                style={revealOrder(5 + (index % 3))}
                className="ww-rise"
              >
                <article className="relative flex h-full flex-col overflow-hidden rounded-xl bg-white transition-[translate,box-shadow] duration-300 ease-out focus-within:shadow-[0_8px_20px_rgba(35,31,32,0.1)] hover:shadow-[0_8px_20px_rgba(35,31,32,0.1)] motion-safe:focus-within:-translate-y-1 motion-safe:hover:-translate-y-1">
                  <div className="relative aspect-504/360 overflow-hidden">
                    <AssetImage
                      src={project.image.src}
                      alt={project.image.alt}
                      sizes="(min-width: 1024px) 27vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 px-6 pt-6 pb-7 lg:px-[calc(var(--u)*32)] lg:pt-[calc(var(--u)*32)] lg:pb-[calc(var(--u)*29)]">
                    <ul className="flex flex-wrap gap-2.5" aria-label="Tags">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-[#f1ebe4] px-4 py-1 text-[15px] text-ink-muted lg:px-[calc(var(--u)*16)] lg:text-[max(14px,calc(var(--u)*18))]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <h3 className="mt-3 text-[24px] leading-tight font-semibold text-ink lg:mt-[calc(var(--u)*14)] lg:text-[max(20px,calc(var(--u)*28))]">
                      <Link
                        href={("href" in project && project.href) || "/case-study"}
                        className="outline-none transition-colors hover:text-brand after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-[-3px] focus-visible:after:outline-ink"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[16px] leading-normal text-ink-muted lg:mt-[calc(var(--u)*10)] lg:text-[max(15px,calc(var(--u)*20))]">
                      {project.description}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
