import { AssetImage } from "@/components/ui/AssetImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroBreadcrumb } from "@/components/ui/HeroBreadcrumb";
import { MaskLine } from "@/components/motion/MaskLine";
import { assets } from "@/lib/assets";
import { portfolioHero } from "@/lib/content/portfolio";
import type { PortfolioHeroContent } from "@/lib/content/our-work-categories";

// Entrance animations are CSS only, so content never depends on JavaScript to appear.
const textEnter = "animate-hero-text motion-reduce:animate-hero-fade";

/**
 * The Our Portfolio page Hero (reference `Homepage.png`, 2026-11-17, which shows this page). From lg
 * it follows the Homepage Hero standard, as on About, FAQ, Contact and Insights: the Homepage Hero's
 * grid, top and bottom padding and an empty 760/562 right column, so the Hero is 842px at 1920 and
 * the compact strip completes the 942 frame. The artwork (3840x1616) and its left fade cover the
 * whole area, with the text centred vertically on the left. Below lg the text comes first and the whole artwork follows,
 * its top edge faded, as on the Service Details Hero.
 */
export function PortfolioHero({
  content = portfolioHero,
}: {
  content?: PortfolioHeroContent;
} = {}) {
  const {
    eyebrow,
    heading,
    description,
    primaryAction,
    secondaryAction,
    imageSrc = assets.portfolioHero,
    imageAlt: heroImageAlt,
  } = content;

  const [parentLabel, subLabel] = eyebrow.includes(" • ")
    ? eyebrow.split(" • ", 2)
    : [null, eyebrow];

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-[#ecdac4] max-lg:min-h-0 portrait:min-h-0">
      <div className="absolute inset-0 hidden lg:block">
        <AssetImage
          src={imageSrc}
          alt={heroImageAlt}
          sizes="(min-width: 1024px) 100vw, 1px"
          priority
          className="object-cover"
        />
        {/*
          The design's gradient layer at 80% opacity, measured against the export at 1920: left to
          right, solid #ffeed3 across the left 30.2% (behind the text), fading linearly to a
          transparent rgb(204 190 173) at 60.4%, the same from top to bottom. Figma fades colour and
          opacity separately, so the colour darkens as it fades; CSS would keep it cream, so the
          in-between stops are spelled out. The image covers the section, so the fade spans the
          same width.
        */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_238_211/1)_30.2%,rgb(242_226_202/0.75)_37.75%,rgb(230_214_192/0.5)_45.3%,rgb(217_202_183/0.25)_52.85%,rgb(204_190_173/0)_60.4%)] opacity-80"
        />
      </div>

      {/* Below lg the text starts under the shared floating Navbar card, as on the Homepage Hero. */}
      <div className="relative mx-auto grid w-full max-w-[1600px] flex-1 content-center px-5 pt-29 pb-12 md:px-8 md:pt-31 md:pb-16 lg:grid-cols-[minmax(0,800fr)_minmax(0,760fr)] lg:items-center lg:pt-[calc(76px+clamp(40px,4.167vw,80px))] lg:pb-[clamp(56px,5.208vw,100px)] xl:px-5 xl:pt-[calc(100px+clamp(40px,4.167vw,80px))]">
        <div className="min-w-0">
          <HeroBreadcrumb
            current={subLabel}
            parents={
              parentLabel
                ? [{ label: parentLabel, href: "/our-work" }]
                : undefined
            }
            className={textEnter}
          />

          <h1 className="mt-5.75 text-[clamp(28px,8.8vw,64px)] leading-[1.04] font-[630] tracking-[-0.008em] text-ink lg:mt-[clamp(14px,1.2vw,23px)] lg:text-[clamp(38px,3.75vw,72px)]">
            <MaskLine onLoad order={1}>
              {heading.first}{" "}
            </MaskLine>
            <MaskLine onLoad order={2} className="text-brand">
              {heading.accent}
            </MaskLine>
          </h1>

          <p
            className={`${textEnter} mt-6 max-w-[24.8em] text-[18px] leading-[1.385] tracking-[0.015em] text-ink [animation-delay:260ms] lg:mt-[clamp(14px,1.25vw,24px)] lg:text-[clamp(16px,1.354vw,26px)]`}
          >
            {description}
          </p>

          <div
            className={`${textEnter} mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 [animation-delay:340ms] lg:mt-[clamp(16px,1.25vw,24px)] lg:gap-x-[clamp(12px,1.042vw,20px)]`}
          >
            {/* No destinations in the design yet. */}
            <ButtonLink
              href={primaryAction.href}
              className="h-14.75 gap-2.5 px-7 text-[20px] lg:h-[clamp(44px,3.073vw,59px)] lg:gap-[clamp(7px,0.521vw,10px)] lg:px-[clamp(18px,1.458vw,28px)] lg:text-[clamp(16px,1.042vw,20px)]"
            >
              {primaryAction.label}
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9h14M10.5 3.5 16 9l-5.5 5.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </ButtonLink>
            <ButtonLink
              href={secondaryAction.href}
              variant="secondary"
              // As in the Industries Hero: the reference's outline label is heavier than semibold, and
              // an inline weight wins over ButtonLink's class without !important. Outfit is variable.
              style={{ fontWeight: 650 }}
              className="h-14.75 px-7 text-[20px] lg:h-[clamp(44px,3.073vw,59px)] lg:px-[clamp(18px,1.458vw,28px)] lg:text-[clamp(16px,1.042vw,20px)]"
            >
              {secondaryAction.label}
            </ButtonLink>
          </div>
        </div>

        {/* The Homepage photo grid's box (760x562 at 1920), left empty: the artwork shows through. */}
        <div
          aria-hidden="true"
          className="hidden aspect-760/562 w-full lg:block"
        />
      </div>

      {/* Below lg no artwork (owner, 2026-11-30): the stacked banner under the text looked bad on phones and tablets. */}
    </section>
  );
}
