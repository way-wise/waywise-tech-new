import type { ReactNode } from "react";
import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { RollingNumber } from "@/components/motion/RollingNumber";
import { revealOrder } from "@/components/motion/revealOrder";
import { aboutStory } from "@/lib/content/about";
import type { IndustryStatIcon } from "@/lib/content/industries";

/*
  The stats bar is the Industries trust section's bar, drawn the same way (IndustriesTrust.tsx keeps
  its markup private, and that section is not part of this task). Keep the two in step: icons,
  sizes, dividers and paddings.
*/
const icons: Record<IndustryStatIcon, ReactNode> = {
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
      <path d="M15 4.8a3.5 3.5 0 0 1 0 6.4M17.5 13.9c2.4.9 4 3.2 4 6.1" />
    </>
  ),
  building: (
    <>
      <path d="M3.5 20.5h17M5.5 20.5V4.5h9v16M14.5 10.5h4v10" />
      <path d="M8.5 8h3M8.5 11.5h3M8.5 15h3M16.5 14h0M16.5 17h0" />
    </>
  ),
  star: (
    <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />
  ),
  growth: (
    <>
      <path d="M3.5 3.5v17h17" />
      <path d="m7 15 4-4.5 3 3 5.5-6M15.5 7.5h4v4" />
    </>
  ),
};

/** Left padding of each stat inside its quarter, as in the Industries bar: 38, 39, 41 and 44px. */
const statPadding = [
  "lg:pl-[clamp(22px,1.979vw,38px)]",
  "lg:pl-[clamp(23px,2.031vw,39px)]",
  "lg:pl-[clamp(24px,2.135vw,41px)]",
  "lg:pl-[clamp(26px,2.292vw,44px)]",
];

/** The outlined map pin on each location label, drawn to the reference. */
function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="size-[clamp(18px,1.25vw,24px)] shrink-0 text-brand"
    >
      <path d="M12 21.5c-1.9-1.7-7.5-6.6-7.5-11.5a7.5 7.5 0 0 1 15 0c0 4.9-5.6 9.8-7.5 11.5Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.75" />
    </svg>
  );
}

/**
 * "Our Story" on the About Us page, from Frame 2147239133.png, fitted to the 942 frame on 2026-11-17
 * (Frame 2147239036.png: same design, less padding). At 1920 the section is 942px tall
 * on sand: the text on the left (eyebrow, two-line heading, three paragraphs) and, on the right, a
 * 730px row of two 353x448 portrait photo cards (owner's reference, 2026-11-29; the 706x573 files
 * cropped by object-cover, 16px corners), 24px apart, each with a white location label in its
 * top-right corner. Below lg the text comes first, then the two cards side by side.
 */
export function AboutStory() {
  const { eyebrow, heading, paragraphs, locations, stats } = aboutStory;

  return (
    <section aria-labelledby="about-story-heading" className="bg-sand">
      <Container className="py-14 md:py-20 lg:py-[clamp(60px,5vw,96px)]">
        <Reveal each>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,830fr)_minmax(0,730fr)] lg:items-center lg:gap-0">
          {/* The 942 reference (2026-11-17): 11px more between eyebrow and heading than before, with the eyebrow where it was; the smaller bottom padding keeps it there. */}
          <div className="min-w-0 lg:pr-[clamp(24px,3.125vw,60px)] lg:pb-[clamp(7px,0.677vw,13px)]">
            <SectionEyebrow size="title" className="ww-rise">
              {eyebrow}
            </SectionEyebrow>

            <SectionHeading id="about-story-heading" size="subtitle" className="mt-2 lg:mt-2.5">
              <MaskLine flow order={1}>{heading.first}</MaskLine>{" "}
              <MaskLine flow order={2}>
                {heading.second}{" "}
                {/* The reference leaves a wider gap before the red words. */}
                <span className="ml-[0.18em] text-brand">{heading.accent}</span>
              </MaskLine>
            </SectionHeading>

            <div className="mt-6 lg:mt-[clamp(15px,1.406vw,27px)]">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  style={revealOrder(3 + index)}
                  className="ww-rise mt-5 max-w-[35em] text-[18px] leading-[1.45] text-ink first:mt-0 lg:mt-[clamp(16px,1.51vw,29px)] lg:text-[clamp(16px,1.146vw,22px)] lg:leading-[1.318] lg:first:mt-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-3 lg:gap-[clamp(14px,1.25vw,24px)]">
            {locations.map((location, index) => (
              <li
                key={location.image.src}
                style={revealOrder(2 + index)}
                className="group/card ww-rise relative aspect-[353/449]"
              >
                {/*
                  Hover zooms the photo only, inside a frame with 16px rounded corners. The card, its
                  size and its label never move. hover: applies only on devices that can hover, and
                  motion-safe: drops the zoom for reduced motion.
                */}
                <div className="absolute inset-0 isolate overflow-hidden rounded-[clamp(10px,0.833vw,16px)]">
                  <AssetImage
                    src={location.image.src}
                    alt={location.image.alt}
                    sizes="(min-width: 1024px) 19vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover/card:scale-[1.03]"
                  />
                </div>
                <p className="absolute top-[clamp(8px,0.521vw,10px)] right-[clamp(8px,0.521vw,10px)] flex h-[clamp(30px,1.823vw,35px)] items-center gap-[clamp(4px,0.339vw,6.5px)] rounded-[clamp(6px,0.417vw,8px)] bg-white pr-[clamp(9px,0.625vw,12px)] pl-[clamp(8px,0.599vw,11.5px)] text-[clamp(14px,0.833vw,16px)] leading-none font-medium whitespace-nowrap text-navy">
                  <PinIcon />
                  {location.label}
                </p>
              </li>
            ))}
          </ul>
          </div>

          <ul
            style={revealOrder(4)}
            className="ww-rise relative mt-14 grid overflow-clip gap-10 sm:gap-6 rounded-2xl bg-white px-6 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-0 lg:py-0 lg:mt-[clamp(28px,2.5vw,48px)]"
          >
            {stats.map((stat, index) => (
              <li
                key={stat.label}
                className={`flex flex-col items-center text-center sm:flex-row sm:text-left gap-[clamp(16px,1.563vw,30px)] lg:h-[clamp(100px,6.927vw,133px)] ${statPadding[index]} ${
                  index > 0
                    ? "lg:relative lg:before:absolute lg:before:top-1/2 lg:before:left-0 lg:before:h-[60%] lg:before:w-0.5 lg:before:-translate-x-1/2 lg:before:-translate-y-1/2 lg:before:bg-[#e7e0d5]"
                    : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#faeddc] text-brand lg:size-[clamp(52px,3.75vw,72px)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-8 lg:size-[clamp(28px,1.875vw,36px)]"
                  >
                    {icons[stat.icon]}
                  </svg>
                </span>
                <span className="min-w-0">
                  <RollingNumber
                    value={stat.value}
                    className="block text-[36px] leading-[1.1] font-semibold text-navy lg:text-[clamp(32px,2.5vw,48px)] lg:leading-[0.85]"
                  />
                  <span className="mt-1 block text-[17px] leading-6 text-ink-muted lg:mt-[clamp(8px,0.833vw,16px)] lg:text-[clamp(15px,1.146vw,22px)]">
                    {stat.label}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
