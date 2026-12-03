import { AssetImage } from "@/components/ui/AssetImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { assets } from "@/lib/assets";
import { homeHero } from "@/lib/content/home";
import "./hero-head.css";

const {
  eyebrow,
  heading,
  description,
  primaryAction,
  secondaryAction,
  features,
} = homeHero;

// Entrance animations are CSS only, so content never depends on JavaScript to appear.
const textEnter = "animate-hero-text motion-reduce:animate-hero-fade";
const imageEnter = "animate-hero-image motion-reduce:animate-hero-fade";

// Presentation for each grid image, in the content's order: grid placement, entrance delay,
// loading priority and responsive sizes. The images themselves come from lib/content/home.ts.
const imageLayout = [
  {
    className: "row-span-2 [animation-delay:150ms]",
    priority: true,
    sizes: "(min-width: 1024px) 23vw, 58vw",
  },
  {
    className: "[animation-delay:270ms]",
    priority: false,
    sizes: "(min-width: 1024px) 16vw, 40vw",
  },
  {
    className: "[animation-delay:390ms]",
    priority: false,
    sizes: "(min-width: 1024px) 16vw, 40vw",
  },
];

const images = homeHero.images.map((image, index) => ({
  ...image,
  ...imageLayout[index],
}));

export function Hero() {
  return (
    // At least one screen tall (owner, 2026-11-25), content centred in it. min-h, not h, so the
    // content is never cut off on a screen shorter than it. Below lg its natural height (owner,
    // 2026-11-30): a full-screen Hero left empty bands above and below the content on phones.
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-[#dbc3ad] max-lg:min-h-0 portrait:min-h-0">
      {/* Below lg the section is much taller than the artwork, so cover scales it by height. */}
      <AssetImage
        src={assets.heroBackground}
        alt=""
        sizes="(max-width: 1023px) 600vw, 100vw"
        priority
        className="object-cover"
      />

      {/*
          The floating Navbar overlays the top of this section (Homepage redesign, 2026-11-16), so
          the top padding is the bar's height (76px, 100px from xl) plus the gap below it: at 1920
          the image grid starts 80px under the bar, at y 180.
        */}
      {/*
          Phones (below sm) follow the mobile reference (mobile-version.png, 2026-11-23): everything
          centred, a slimmer one-line eyebrow (smaller below 375px so it never wraps), full-width stacked buttons, no feature checklist,
          and the photo grid 16px under the buttons with 28px below it. sm and up are unchanged.
        */}
      <div className="relative mx-auto grid w-full max-w-[1600px] flex-1 content-center gap-10 px-5 pt-29 pb-12 max-sm:gap-4 max-sm:pt-30.5 max-sm:pb-11 md:px-8 md:pt-31 md:pb-16 lg:grid-cols-[minmax(0,800fr)_minmax(0,760fr)] lg:items-center lg:gap-0 lg:pt-[calc(76px+clamp(40px,4.167vw,80px))] lg:pb-[clamp(56px,5.208vw,100px)] portrait:grid-cols-1 portrait:gap-8 portrait:pt-31 portrait:pb-14 xl:px-5 xl:pt-[calc(100px+clamp(40px,4.167vw,80px))]">
        <div className="min-w-0 max-sm:text-center lg:pr-6 portrait:pr-0">
          <p
            className={`${textEnter} inline-flex items-center gap-1.5 rounded-full border border-black bg-white/10 px-3 py-1.25 max-sm:inline-block max-sm:rounded-[14px] text-[11px] leading-4.75 font-medium tracking-[0.078em] text-black uppercase max-sm:py-0.75 max-sm:text-[12px] max-sm:leading-4.5 max-sm:tracking-wider sm:pr-3.25 sm:pl-3.5 sm:text-[14px]`}
          >
            {/* Hidden on phones (owner, 2026-11-30), where the label wraps to two lines. */}
            <span
              className="size-1.5 shrink-0 rounded-full bg-brand max-sm:hidden"
              aria-hidden="true"
            />
            {eyebrow}
          </p>

          <h1
            className={`${textEnter} mt-6 text-[clamp(28px,8.8vw,58px)] leading-[1.04] font-semibold tracking-[-0.005em] text-ink [animation-delay:80ms] max-sm:mt-2.5 max-sm:text-[clamp(25px,7.4vw,36px)] max-sm:leading-[1.18] lg:text-[clamp(38px,3.021vw,58px)]`}
          >
            {heading.first}
            <br />
            {/* One text node ("Around "), as before: a separate " " node shifts the red words' sub-pixel rendering. */}
            {heading.second ? `${heading.second} ` : null}
            <span className="text-brand">{heading.accent}</span>
          </h1>

          <p
            className={`${textEnter} mt-6.25 max-w-[26.5em] text-[18px] leading-[1.385] text-ink [animation-delay:160ms] max-sm:mx-auto max-sm:mt-2 max-sm:text-[clamp(14px,3.85vw,17px)] max-sm:leading-tight lg:max-w-[36em] lg:text-[clamp(16px,1.042vw,20px)] lg:leading-[1.636] lg:tracking-[0.042em]`}
          >
            {description}
          </p>

          <div
            className={`${textEnter} mt-5.75 flex flex-wrap items-center gap-3 [animation-delay:240ms] max-sm:mt-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-3.5`}
          >
            <ButtonLink
              href={primaryAction.href}
              className="px-6 py-4 xl:min-w-55.25 text-[18px] max-sm:h-11 max-sm:text-[16px]"
            >
              {primaryAction.label}
            </ButtonLink>
            <ButtonLink
              href={secondaryAction.href}
              variant="secondary"
              className="px-6 py-4 xl:min-w-61.25 text-[18px] max-sm:h-11 max-sm:text-[16px]"
            >
              {secondaryAction.label}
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

        <div
          className="grid aspect-760/562 w-full grid-cols-[440fr_300fr] grid-rows-2 gap-x-[2.63%] gap-y-[3.56%]" //3 images
        >
          {images.map((image, index) => (
            <div
              key={image.alt}
              className={`${imageEnter} relative overflow-hidden rounded-2xl ${image.className} ${index === 0 ? "@container-size" : ""}`}
            >
              <AssetImage
                src={image.src}
                alt={image.alt}
                sizes={image.sizes}
                priority={image.priority}
                className="object-cover"
              />
              {index === 0 && (
                /*
                    The floating head (hero-head.css) over the headless 440x520 background (owner,
                    2026-11-30). This box repeats object-cover for that background (as wide as the
                    larger of the tile width and the tile height x 440/520,
                    centred), so the head keeps its place on the background (58.75% wide, its neck on
                    the floor line) whatever the tile's crop.
                  */
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 aspect-440/520 w-[max(100cqw,calc(100cqh*440/520))] -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="hero-head absolute top-[17%] left-[21.136%] aspect-259/280 w-[58.75%]">
                    <AssetImage
                      src={assets.heroAiHead}
                      alt=""
                      sizes="(min-width: 1024px) 14vw, 34vw"
                      priority
                      className="object-contain"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
