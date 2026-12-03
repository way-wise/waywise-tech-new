import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  howWeWorkEngagement,
  type EngagementModelIcon,
} from "@/lib/content/how-we-work";

const modelIcons: Record<EngagementModelIcon, ReactNode> = {
  layers: (
    <>
      <path d="m12 4 8 4.2-8 4.2-8-4.2L12 4Z" />
      <path d="m4 12 8 4.2 8-4.2" />
      <path d="m4 15.8 8 4.2 8-4.2" />
    </>
  ),
  team: (
    <>
      <path d="M7.2 6.6a6.8 6.8 0 0 1 9.6 0" />
      <path d="M7.2 17.4a6.8 6.8 0 0 0 9.6 0" />
      <circle cx="12" cy="9.2" r="2.1" />
      <path d="M8.8 15.2c.8-1.5 1.9-2.2 3.2-2.2s2.4.7 3.2 2.2" />
      <circle cx="5.2" cy="12" r="1.9" />
      <circle cx="18.8" cy="12" r="1.9" />
    </>
  ),
  sync: (
    <>
      <path d="M18.5 9.5A7 7 0 0 0 6.8 6.8L5 8.5" />
      <path d="M5 4.8v3.7h3.7" />
      <path d="M5.5 14.5a7 7 0 0 0 11.7 2.7l1.8-1.7" />
      <path d="M19 19.2v-3.7h-3.7" />
    </>
  ),
};

/**
 * "Our Engagement Models" section on /how-we-work.
 * All copy and model cards come from `howWeWorkEngagement` in `lib/content/how-we-work.ts`.
 */
export function EngagementModels() {
  const { eyebrow, heading, description, models } = howWeWorkEngagement;

  return (
    <section
      id="engagement-models"
      aria-labelledby="engagement-models-heading"
      className="bg-[#f4f0e9]"
    >
      <Reveal each>
        {/* Below lg a 16px top padding (owner, 2026-11-30): with the section above's bottom padding the gap is 64px on phones, 80px on tablets. */}
        <Container className="pt-4 pb-16 md:pt-4 md:pb-20 lg:py-24">
          <div className="ww-rise text-center">
            <SectionEyebrow
              size="title"
              className="justify-center"
            >
              {eyebrow}
            </SectionEyebrow>
            <SectionHeading
              id="engagement-models-heading"
              tone="navy"
              size="subtitle"
              className="mt-2 lg:mt-2.5"
            >
              {heading.first}{" "}
              <span className="text-brand">{heading.accent}</span>
            </SectionHeading>
            <p className="mx-auto mt-3 max-w-2xl text-[18px] leading-[1.45] text-ink-muted lg:text-[clamp(17px,1.146vw,22px)]">
              {description}
            </p>
          </div>

          <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14 lg:gap-7">
            {models.map((model, index) => (
              <li
                key={model.title}
                style={revealOrder(index)}
                className="ww-rise"
              >
                <article className="flex h-full flex-col items-center rounded-2xl border border-black/8 bg-white px-7 py-10 text-center shadow-[0_2px_10px_rgba(13,29,68,0.03)] transition-[background-color,translate,box-shadow,border-color] duration-300 ease-out hover:border-[#e5c9c4] hover:bg-[#fbefee] hover:shadow-[0_8px_20px_rgba(35,31,32,0.1)] motion-safe:hover:-translate-y-1 lg:px-9 lg:py-12">
                  <span
                    aria-hidden="true"
                    className="flex size-19 items-center justify-center rounded-full bg-[#E6D5BC] text-ink"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-9"
                    >
                      {modelIcons[model.icon]}
                    </svg>
                  </span>
                  <h3 className="mt-6 text-[20px] leading-6.5 font-semibold text-navy lg:text-[22px]">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 max-w-[26ch] text-[16px] leading-5.5 tracking-[0.02em] text-ink-muted lg:text-[clamp(15px,0.885vw,17px)]">
                    {model.description}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </Reveal>
    </section>
  );
}
