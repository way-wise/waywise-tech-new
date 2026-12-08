import { AssetImage } from "@/components/ui/AssetImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MaskLine } from "@/components/motion/MaskLine";
import { StaggerText } from "@/components/motion/StaggerText";
import { assets } from "@/lib/assets";
import { servicesHero } from "@/lib/content/services";
import Link from "next/link";

const {
  eyebrow,
  heading,
  description,
  primaryAction,
  secondaryAction,
  features,
} = servicesHero;

// Entrance animations are CSS only, so content never depends on JavaScript to appear.
const textEnter = "animate-hero-text motion-reduce:animate-hero-fade";

export function ServicesHero() {
  return (
    <section
      id="services-hero"
      className="relative flex min-h-svh flex-col overflow-hidden bg-[#eedac2] max-lg:min-h-0 portrait:min-h-0"
    >
      {/*
        Homepage Hero standard (owner, 2026-11-18): the frame of components/home/Hero.tsx, as on the
        other inner pages. From lg the content sits in the Homepage's two-column grid with its top
        padding (bar height plus clamp(40px, 4.167vw, 80px)) and bottom padding (clamp(56px, 5.208vw,
        100px)); the right column is an empty 760/562 box in place of the Homepage photo grid, so the
        Hero is 842px at 1920 and the text is centred against it. The artwork covers the whole area.
        From lg the artwork fills the section. Below that it sits under the text, cropped to the devices.
      */}
      <div className="absolute inset-0 hidden lg:block">
        <AssetImage
          src={assets.serviceListHero}
          alt=""
          sizes="(min-width: 1024px) 100vw, 1px"
          priority
          className="object-cover"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1600px] flex-1 content-center px-5 pt-[116px] pb-12 md:px-8 md:pt-[124px] md:pb-16 lg:grid-cols-[minmax(0,800fr)_minmax(0,760fr)] lg:items-center lg:pt-[calc(76px+clamp(40px,4.167vw,80px))] lg:pb-[clamp(56px,5.208vw,100px)] xl:px-5 xl:pt-[calc(100px+clamp(40px,4.167vw,80px))]">
        <div className="min-w-0 lg:pr-6">
          <nav aria-label="Breadcrumb" className={textEnter}>
            <ol className="flex flex-wrap items-center gap-x-[0.3em] text-[16px] leading-5 font-semibold tracking-[0.003em] text-brand uppercase lg:text-[clamp(14px,0.9375vw,18px)]">
              <li aria-hidden="true"></li>
              <li>
                <Link
                  href="/"
                  className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">•</li>
              <li aria-current="page">Services</li>
            </ol>
          </nav>

          <h1 className="mt-[23px] text-[min(calc((100vw-40px)/10.3),64px)] leading-[1.04] font-[660] tracking-[-0.0096em] text-ink lg:text-[clamp(38px,3.75vw,72px)] lg:whitespace-nowrap">
            <MaskLine onLoad order={1}>
              {heading.first}
            </MaskLine>{" "}
            <MaskLine onLoad order={2} className="text-brand">
              {heading.accent}
            </MaskLine>
          </h1>

          <p
            className={`${textEnter} mt-[25px] max-w-[26.5em] text-[18px] leading-[1.367] text-ink [animation-delay:260ms] lg:text-[clamp(18px,1.354vw,26px)]`}
          >
            {description}
          </p>

          <div
            className={`${textEnter} mt-6 flex flex-wrap items-center gap-3 [animation-delay:340ms]`}
          >
            {/* No destinations in the design yet. */}
            <ButtonLink
              href={primaryAction.href}
              className="h-[60px] px-6 pt-px text-[20px] font-medium! lg:h-[clamp(48px,3.125vw,60px)] lg:px-[clamp(16px,1.25vw,24px)] lg:text-[clamp(16px,1.042vw,20px)] gap-2.5 lg:gap-[clamp(7px,0.521vw,10px)] lg:min-w-[min(12.97vw,249px)]"
            >
              <StaggerText text={primaryAction.label} />
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                className="mr-0.5"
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
              className="h-[60px] px-6 pt-0.5 text-[20px] font-semibold! tracking-[-0.001em]! lg:h-[clamp(48px,3.125vw,60px)] lg:px-[clamp(16px,1.25vw,24px)] lg:text-[clamp(16px,1.042vw,20px)] border-[#a59788]! hover:border-ink! lg:min-w-[min(12.92vw,248px)]"
            >
              <StaggerText text={secondaryAction.label} />
            </ButtonLink>
          </div>

          {/*
              The checklist in aligned columns: 2x3 balanced grid so larger labels never collide
              with the right-side photo grid at any desktop width. Hidden on phones below sm.
            */}
          <ul
            className={`${textEnter} mt-7 flex flex-wrap gap-x-6 gap-y-3 [animation-delay:320ms] max-sm:hidden sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-3 lg:grid-cols-[repeat(2,minmax(0,max-content))] lg:gap-x-[clamp(20px,2vw,38px)] lg:gap-y-3.5`}
          >
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2.5 text-[18px] leading-snug font-medium text-ink lg:text-[clamp(16px,1.094vw,21px)]"
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="size-4.5 shrink-0 lg:size-[clamp(16px,1.042vw,20px)]"
                >
                  <path
                    d="m2 8.5 4 4 8-9"
                    stroke="#eb5a20"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* The Homepage photo grid's box (760x562 at 1920), left empty: the artwork shows through. */}
        <div
          aria-hidden="true"
          className="hidden aspect-[760/562] w-full lg:block"
        />
      </div>

      {/* Below lg no artwork (owner, 2026-11-30): the stacked banner under the text looked bad on phones and tablets. */}
    </section>
  );
}
