"use client";

import Image from "next/image";
import { useState } from "react";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  industriesAtAGlance,
  industriesAtAGlanceSection,
} from "@/lib/content/industries";
import "./industries-at-a-glance.css";

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="20"
      height="15"
      viewBox="0 0 23 17"
      fill="none"
      aria-hidden="true"
      className={direction === "left" ? "rotate-180" : undefined}
    >
      <path
        d="M1 8.5h20.5M14.5 1.5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const cardFade = (rgb: string) =>
  `linear-gradient(to bottom, rgb(${rgb} / 0) 28%, rgb(${rgb} / 0.55) 56%, rgb(${rgb} / 0.9) 82%, rgb(${rgb}) 97%)`;

/**
 * "Industries at a Glance" / "Industry We Serve" section on /industries.
 * Layout: header with View All Industries button + prev/next carousel controls, followed by a
 * 3 + 2 grid of industry cards that cycle on arrow click with an ease-in entrance.
 */
export function IndustriesAtAGlance({
  showAction = true,
}: {
  showAction?: boolean;
}) {
  const { eyebrow, heading, description, action } = industriesAtAGlanceSection;
  const [startIndex, setStartIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const count = industriesAtAGlance.length;

  const step = (delta: number) => {
    setStartIndex((current) => (current + delta + count) % count);
    setSlideCount((n) => n + 1);
  };

  const orderedCards = Array.from(
    { length: count },
    (_, offset) => industriesAtAGlance[(startIndex + offset) % count],
  );

  return (
    <section aria-labelledby="industries-glance-heading" className="bg-sand">
      <Reveal each>
        <Container className="py-12 md:py-16 lg:py-20">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,968fr)_minmax(0,592fr)] lg:items-end lg:gap-0">
            <div className="min-w-0">
              <SectionEyebrow size="title" className="ww-rise">
                {eyebrow}
              </SectionEyebrow>
              <SectionHeading
                id="industries-glance-heading"
                tone="ink"
                size="subtitle"
                className="mt-2 lg:mt-2.5"
              >
                <MaskLine flow order={1}>
                  {heading.first}
                </MaskLine>{" "}
                <MaskLine flow order={2} className="text-brand">
                  {heading.accent}
                </MaskLine>
              </SectionHeading>
            </div>

            <div style={revealOrder(1)} className="ww-rise">
              <p className="text-[18px] leading-[1.45] text-ink-muted max-[1599px]:text-pretty lg:text-[clamp(17px,1.146vw,22px)]">
                {description}
              </p>
              <div className="mt-5 flex items-center justify-between gap-4">
                {showAction && (
                  <ButtonLink
                    href={action.href}
                    variant="outline"
                    className="h-12 px-6 text-[17px]"
                  >
                    {action.label}
                  </ButtonLink>
                )}
                <div
                  className={`flex items-center gap-3 ${showAction ? "" : "w-full justify-center"}`}
                >
                  <button
                    type="button"
                    aria-label="Previous industry"
                    onClick={() => step(-1)}
                    className="flex size-10 items-center justify-center rounded-lg border border-brand text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <ArrowIcon direction="left" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next industry"
                    onClick={() => step(1)}
                    className="flex size-10 items-center justify-center rounded-lg border border-brand text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <ArrowIcon direction="right" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <ul
            aria-roledescription="carousel"
            aria-label="Industries"
            className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-6"
          >
            {orderedCards.map((industry, index) => {
              const spanClass =
                index < 3
                  ? "lg:col-span-2"
                  : index === 3
                    ? "lg:col-span-3"
                    : "md:col-span-2 lg:col-span-3";

              return (
                <li
                  key={
                    slideCount > 0
                      ? `${slideCount}-${industry.title}`
                      : industry.title
                  }
                  style={
                    slideCount > 0
                      ? { animationDelay: `${index * 45}ms` }
                      : revealOrder(index % 3)
                  }
                  className={`${slideCount > 0 ? "ig-card-enter" : "ww-rise"} ${spanClass}`}
                >
                  <article className="group relative flex min-h-95 flex-col justify-end overflow-hidden rounded-xl transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 sm:min-h-102 lg:min-h-107.5">
                    <Image
                      src={industry.image.src}
                      alt={industry.image.alt}
                      fill
                      sizes={
                        index < 3
                          ? "(min-width: 1024px) 31vw, (min-width: 768px) 50vw, 100vw"
                          : "(min-width: 1024px) 48vw, 100vw"
                      }
                      className="object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ backgroundImage: cardFade(industry.fade) }}
                    />

                    <div className="relative px-6 pt-10 pb-6 text-white lg:px-7 lg:pb-7">
                      <div className="w-23 rounded-md bg-white px-2.5 pt-2.5 pb-1.5 text-center text-ink shadow-sm">
                        <Image
                          src={industry.qr.src}
                          alt={industry.qr.alt}
                          width={industry.qr.width}
                          height={industry.qr.height}
                          unoptimized
                          className="h-auto w-full [image-rendering:pixelated]"
                        />
                        <p className="-mx-1.5 mt-1.5 text-[9px] leading-none font-semibold whitespace-nowrap uppercase">
                          {industry.qr.caption.title}
                        </p>
                        <p className="-mx-1.5 mt-1 text-[7.5px] leading-none whitespace-nowrap text-ink-muted">
                          {industry.qr.caption.text}
                        </p>
                      </div>

                      <h3 className="mt-3.5 text-[22px] leading-[1.2] font-semibold lg:text-[clamp(22px,1.458vw,28px)]">
                        {industry.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-[1.35] text-white/90 lg:text-[clamp(14px,0.9375vw,17px)]">
                        {industry.description}
                      </p>

                      <ButtonLink
                        href={industry.action.href}
                        className="mt-4 h-10 gap-2 rounded-md! px-4 text-[14px] font-semibold"
                      >
                        {industry.action.label}
                        <svg
                          width="7"
                          height="11"
                          viewBox="0 0 8 13"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="m1.5 1.5 5 5-5 5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </ButtonLink>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </Container>
      </Reveal>
    </section>
  );
}
