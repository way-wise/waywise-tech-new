import type { CSSProperties } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clientLogos } from "@/lib/assets";
import { ClientLogosTiming } from "./ClientLogosTiming";
import "./client-logos.css";

/**
 * Nominal marquee speed, CSS px per second: the durations below are each set's exact width / SPEED.
 * ClientLogosTiming then scales them (--cl-rate) so the strip moves a whole number of device pixels
 * per frame on the actual screen (pixel ratio and refresh rate), which keeps the logos from shimmering.
 */
const SPEED = 60;

/** Logo height and gap per width (base, md, lg): the sizes used in client-logos.css. */
const sizes = [
  { height: 24, gap: 48 },
  { height: 28, gap: 64 },
  { height: 34, gap: 88 },
];

/**
 * One set's exact width: each logo's rendered width (its ratio at that height, rounded down to the
 * browser's 1/64px layout unit, as measured) plus one gap per logo. The animation moves the track by
 * exactly this distance, so its duration is distance / SPEED.
 */
function loopDistance(height: number, gap: number) {
  return clientLogos.reduce(
    (sum, logo) =>
      sum + Math.floor(((logo.width * height) / logo.height) * 64) / 64 + gap,
    0,
  );
}

const stripVars = Object.fromEntries(
  sizes.flatMap(({ height, gap }, index) => [
    [`--cl-h${index}`, `${height}px`],
    [`--cl-gap${index}`, `${gap}px`],
    [
      `--cl-duration${index}`,
      `${(loopDistance(height, gap) / SPEED).toFixed(4)}s`,
    ],
  ]),
) as CSSProperties;

const paddings = {
  default: "py-10 md:py-12 lg:py-14",
  compact: "py-8 md:py-10 lg:py-12",
};

type ClientLogosProps = {
  height?: keyof typeof paddings;
  eyebrow?: string;
  headingFirst?: string;
  headingAccent?: string;
};

type LogoSetProps = {
  /** The repeat copy that closes the loop: hidden from assistive technology, with empty alt text. */
  duplicate?: boolean;
};

function LogoSet({ duplicate = false }: LogoSetProps) {
  return (
    <ul
      className="cl-set flex shrink-0 items-center"
      aria-hidden={duplicate || undefined}
    >
      {clientLogos.map((logo) => (
        <li key={logo.name} className="cl-logo shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo.src}
            alt={duplicate ? "" : logo.name}
            width={logo.width}
            height={logo.height}
            decoding="async"
            className="h-(--cl-h) w-auto max-w-none"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * The shared Client Logo Strip: a continuous, seamless marquee of every client logo (motion and
 * reduced-motion behaviour in client-logos.css). Within the usual 1560px content frame.
 */
export function ClientLogos({
  height = "default",
  eyebrow = "Our Popular Clients",
  headingFirst = "Trusted by Businesses",
  headingAccent = "Across Industries",
}: ClientLogosProps) {
  return (
    <section aria-labelledby="client-logos-heading" className="bg-white">
      <div
        className={`cl-strip mx-auto flex w-full max-w-[1600px] flex-col items-center gap-5 px-5 md:px-8 xl:px-5 ${paddings[height]}`}
        style={stripVars}
      >
        <div className="text-center">
          <SectionEyebrow size="title" className="justify-center">
            {eyebrow}
          </SectionEyebrow>
          <SectionHeading
            id="client-logos-heading"
            size="subtitle"
            className="mt-2 lg:mt-2.5"
          >
            {headingFirst} <span className="text-brand">{headingAccent}</span>
          </SectionHeading>
        </div>

        <ClientLogosTiming />
        <noscript>
          <style>{".cl-track{animation-play-state:running!important}"}</style>
        </noscript>
        <div className="cl-viewport mt-6 w-full overflow-hidden md:mt-8 lg:mt-9">
          <div className="cl-track flex w-max">
            <LogoSet />
            <LogoSet duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
