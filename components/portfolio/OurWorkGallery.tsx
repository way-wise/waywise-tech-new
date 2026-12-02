import type { ReactNode } from "react";
import Link from "next/link";
import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import {
  ourWorkGallery,
  type OurWorkGalleryIcon,
} from "@/lib/content/our-work-gallery";

const categoryIcons: Record<OurWorkGalleryIcon, ReactNode> = {
  mobile: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  web: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 9.5h17M3.5 14.5h17M12 3a13 13 0 0 0 0 18M12 3a13 13 0 0 1 0 18" />
    </>
  ),
  blockchain: (
    <>
      <path d="M12 3 4.5 7.2v9.6L12 21l7.5-4.2V7.2L12 3Z" />
      <path d="M4.5 7.2 12 11.5l7.5-4.3M12 11.5V21" />
    </>
  ),
  software: (
    <>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5.5l-3 13" />
    </>
  ),
  ai: (
    <>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
  devops: (
    <>
      <rect x="3.5" y="4.5" width="17" height="6" rx="1.5" />
      <rect x="3.5" y="13.5" width="17" height="6" rx="1.5" />
      <path d="M7 7.5h.01M7 16.5h.01M14 7.5h3M14 16.5h3" />
    </>
  ),
  uiux: (
    <>
      <path d="M12 3.5 3.5 8l8.5 4.5L20.5 8 12 3.5Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" />
    </>
  ),
  marketing: (
    <>
      <path d="M4 17 9.5 11.5 13.5 15 20 8" />
      <path d="M15 8h5v5" />
    </>
  ),
};

export function OurWorkGallery() {
  const { eyebrow, heading, description, actionLabel, groups } = ourWorkGallery;

  return (
    <section
      id="portfolio-projects"
      aria-labelledby="portfolio-projects-heading"
      className="bg-sand"
    >
      <Container className="py-14 md:py-20 lg:py-24">
        <Reveal each>
          <div className="flex flex-col items-center text-center">
            <SectionEyebrow
              weight="bold"
              tracking="0.069em"
              className="ww-rise text-[15px]! sm:text-[16px]! lg:text-[18px]!"
            >
              {eyebrow}
            </SectionEyebrow>
            <SectionHeading
              id="portfolio-projects-heading"
              className="mt-2 text-[clamp(28px,8vw,42px)]! lg:text-[42px]!"
            >
              <MaskLine order={1}>
                {heading.first}{" "}
                <span className="text-brand">{heading.accent}</span>
              </MaskLine>
            </SectionHeading>
            <p
              style={revealOrder(3)}
              className="ww-rise mt-3 max-w-[38em] text-[16px] leading-normal text-steel sm:text-[17px] lg:text-[18px]"
            >
              {description}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-6 sm:mt-10 sm:gap-7 md:mt-12 lg:gap-8.5">
            {groups.map((group, groupIndex) => {
              const isLightText = group.textTone === "light";
              return (
                <section
                  key={group.id}
                  aria-labelledby={`${group.id}-heading`}
                  style={{
                    backgroundColor: group.background,
                    ...revealOrder(4 + Math.min(groupIndex, 4)),
                  }}
                  className="ww-rise rounded-2xl p-4 sm:p-5 md:p-6 lg:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                    <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/85 text-ink shadow-xs sm:size-11 lg:size-13"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-5 sm:size-6 lg:size-7"
                        >
                          {categoryIcons[group.icon]}
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-[12px] font-semibold tracking-[0.06em] uppercase sm:text-[14px] lg:text-[16px] ${
                            isLightText ? "text-white/85" : "text-ink/70"
                          }`}
                        >
                          {group.eyebrow}
                        </p>
                        <h3
                          id={`${group.id}-heading`}
                          className={`text-[22px] leading-tight font-semibold sm:text-[26px] lg:text-[36px] ${
                            isLightText ? "text-white" : "text-ink"
                          }`}
                        >
                          {group.title}
                        </h3>
                      </div>
                    </div>

                    <Link
                      href={group.href}
                      className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-white px-4 text-[14px] font-semibold text-ink shadow-xs transition-colors duration-200 hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-11 sm:text-[16px] lg:h-13 lg:px-5 lg:text-[18px]"
                    >
                      {actionLabel}
                    </Link>
                  </div>

                  <ul className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {group.projects.map((project) => (
                      <li key={project.id}>
                        <article className="relative flex h-full flex-col overflow-hidden rounded-xl bg-white p-1 shadow-[0_2px_10px_rgba(35,31,32,0.06)] transition-[translate,box-shadow] duration-300 ease-out focus-within:shadow-[0_10px_24px_rgba(35,31,32,0.12)] hover:shadow-[0_10px_24px_rgba(35,31,32,0.12)] motion-safe:focus-within:-translate-y-1 motion-safe:hover:-translate-y-1">
                          <div className="relative aspect-504/330 overflow-hidden rounded-lg">
                            <AssetImage
                              src={project.image.src}
                              alt={project.image.alt}
                              sizes="(min-width: 1024px) 27vw, (min-width: 768px) 46vw, 100vw"
                              className="object-cover"
                            />
                          </div>
                          <div className="flex flex-1 flex-col px-4 pt-3.5 pb-3 sm:px-6 sm:pt-4 sm:pb-2.5 lg:px-8 lg:pb-2">
                            <ul
                              className="flex flex-wrap gap-1.5 sm:gap-2"
                              aria-label="Tags"
                            >
                              {project.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="rounded-full bg-[#f1ebe4] px-3 py-0.5 text-[14px] font-medium text-ink-muted sm:text-[15px] lg:px-3.5 lg:py-1 lg:text-[18px]"
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>
                            <h4 className="mt-2.5 text-[20px] leading-snug font-semibold text-ink sm:mt-3 sm:text-[22px] lg:text-[28px] lg:leading-7">
                              <Link
                                href={project.href}
                                className="outline-none transition-colors hover:text-brand after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-[-3px] focus-visible:after:outline-ink"
                              >
                                {project.title}
                              </Link>
                            </h4>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted sm:text-[17px] lg:text-[20px] lg:leading-7.5">
                              {project.description}
                            </p>
                          </div>
                        </article>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
