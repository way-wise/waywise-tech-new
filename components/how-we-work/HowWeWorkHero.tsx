import { MaskLine } from "@/components/motion/MaskLine";
import { StaggerText } from "@/components/motion/StaggerText";
import { AssetImage } from "@/components/ui/AssetImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { howWeWorkHero } from "@/lib/content/how-we-work";

const textEnter = "animate-hero-text motion-reduce:animate-hero-fade";

/**
 * The /how-we-work Hero, following the ServiceDetailsHero / Homepage Hero frame.
 * All copy, links and artwork come from `howWeWorkHero` in `lib/content/how-we-work.ts`.
 */
export function HowWeWorkHero() {
  const {
    eyebrow,
    heading,
    description,
    primaryAction,
    secondaryAction,
    image,
  } = howWeWorkHero;

  return (
    <section className="relative flex min-h-[calc(100svh-88px)] flex-col overflow-hidden bg-[#ebe0d8] md:min-h-[calc(100svh-100px)] lg:min-h-[calc(100svh-130px)]">
      <div className="absolute inset-0 hidden lg:block">
        <AssetImage
          src={image.src}
          alt=""
          sizes="100vw"
          priority
          className="object-cover"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1600px] flex-1 content-center px-5 pt-29 pb-12 md:px-8 md:pt-31 md:pb-16 lg:grid-cols-[minmax(0,800fr)_minmax(0,760fr)] lg:items-center lg:pt-[calc(76px+clamp(40px,4.167vw,80px))] lg:pb-[clamp(56px,5.208vw,100px)] xl:px-5 xl:pt-[calc(100px+clamp(40px,4.167vw,80px))]">
        <div className="min-w-0 lg:pr-6">
          <div className={textEnter}>
            <SectionEyebrow size="md" tracking="0.078em">
              {eyebrow}
            </SectionEyebrow>
          </div>

          <h1 className="mt-5.75 text-[min(calc((100vw-40px)/8.9),64px)] leading-[1.04] font-[630] tracking-[-0.008em] text-ink lg:mt-[clamp(14px,1.2vw,23px)] lg:text-[clamp(38px,3.75vw,72px)]">
            <MaskLine onLoad order={1}>
              {heading}
            </MaskLine>
          </h1>

          <p
            className={`${textEnter} mt-6 max-w-[24.5em] text-[18px] leading-[1.385] tracking-[0.022em] text-ink [animation-delay:260ms] lg:mt-[clamp(14px,1.25vw,24px)] lg:text-[clamp(16px,1.354vw,26px)]`}
          >
            {description}
          </p>

          <div
            className={`${textEnter} mt-6 flex flex-wrap items-center gap-x-5.5 gap-y-3 [animation-delay:340ms] lg:mt-[clamp(16px,1.25vw,24px)] lg:gap-x-[clamp(14px,1.146vw,22px)]`}
          >
            <ButtonLink
              href={primaryAction.href}
              className="h-14.75 gap-2.5 px-7 text-[20px] lg:h-[clamp(44px,3.073vw,59px)] lg:gap-[clamp(7px,0.521vw,10px)] lg:px-[clamp(18px,1.458vw,28px)] lg:text-[clamp(16px,1.042vw,20px)]"
            >
              <StaggerText text={primaryAction.label} />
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
              variant="outline"
              className="h-14.75 border-ink/25! px-7 text-[20px] text-ink! hover:border-ink! hover:bg-ink! hover:text-white! lg:h-[clamp(44px,3.073vw,59px)] lg:px-[clamp(18px,1.458vw,28px)] lg:text-[clamp(16px,1.042vw,20px)]"
            >
              <StaggerText text={secondaryAction.label} />
            </ButtonLink>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hidden aspect-760/562 w-full lg:block"
        />
      </div>

      <div className="relative aspect-7/5 mask-[linear-gradient(to_bottom,transparent,black_48px)] md:aspect-19/10 lg:hidden">
        <AssetImage
          src={image.src}
          alt=""
          sizes="100vw"
          className="object-contain"
        />
      </div>
    </section>
  );
}
