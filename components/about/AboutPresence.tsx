import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import { aboutPresence, type AboutOfficeIcon } from "@/lib/content/about";
import "./about-presence.css";

/** The small red arrow in each list item's circle, drawn to the reference. */
function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[clamp(10px,0.625vw,12px)]"
    >
      <path d="M1.5 6h8.5M6.5 2.5 10 6l-3.5 3.5" />
    </svg>
  );
}

/** The office icons (line icons on a 24 grid, red on a cream circle). */
function OfficeIcon({ name }: { name: AboutOfficeIcon }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "size-[calc(var(--u)*30)]",
  };
  if (name === "gear") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="9" cy="8" r="3.2" />
      <circle cx="16.5" cy="9.5" r="2.5" />
      <path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
      <path d="M15 14.4c2.6-.4 4.8 1.1 5.5 3.9" />
    </svg>
  );
}

/**
 * "Our Global Presence" on the About Us page. Redesigned 2026-11-29 from the owner's reference
 * (1920x942): the eyebrow and a one-line heading on the left, the description top-aligned on the
 * right, then two 765px office cards 30px apart (x 180-945 and 975-1740, y 230-830). Each card is a
 * 765x310 photo with a white body overlapping it with 16px rounded top corners: a 60px cream icon
 * circle beside the office name (32px) and its role (18px), then six operations in two columns,
 * 46px apart, each with a red arrow in a cream circle. Sizes are the 1920 values times --u. Below
 * lg the header stacks; below md the cards run one per row; the operations are two columns from xl and below sm (side by side cards between md and xl take one column).
 */
export function AboutPresence() {
  const { eyebrow, heading, description, offices } = aboutPresence;

  return (
    // overflow-x-clip: cards entering from the sides (about-presence.css) never widen the page.
    <section
      id="about-presence"
      aria-labelledby="about-presence-heading"
      className="overflow-x-clip bg-[#d0d0c8] [--u:0.9px] lg:[--u:clamp(0.6667px,0.05208vw,1px)]"
    >
      <Container className="py-14 md:py-20 lg:py-[calc(var(--u)*112)]">
        <Reveal each>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            <div className="min-w-0">
              <SectionEyebrow weight="bold" tracking="0.069em" className="ww-rise">
                {eyebrow}
              </SectionEyebrow>
              <SectionHeading id="about-presence-heading" tone="navy" className="mt-2 lg:mt-[calc(var(--u)*10)]">
                {/* One line, as drawn: both parts in one mask (MaskLine is a block). */}
                <MaskLine order={1}>
                  {`${heading.first} `}
                  <span className="text-brand">{heading.second}</span>
                </MaskLine>
              </SectionHeading>
            </div>
            <p
              style={revealOrder(3)}
              className="ww-rise max-w-[31em] text-[17px] leading-[1.45] text-ink-muted lg:mr-[calc(var(--u)*32)] lg:w-[calc(var(--u)*560)] lg:max-w-none lg:shrink-0 lg:pt-[calc(var(--u)*3)] lg:text-[max(15px,calc(var(--u)*18))] lg:leading-[1.444] lg:tracking-[0.03em]"
            >
              {description}
            </p>
          </div>

          <ul className="wp-presence-row mt-8 grid gap-6 md:grid-cols-2 lg:mt-[calc(var(--u)*36)] lg:gap-[calc(var(--u)*30)]">
            {offices.map((office, index) => (
              <li
                key={office.title}
                style={revealOrder(2 + index)}
                // wp-presence-card: the scroll-linked convergence in about-presence.css (off while the
                // site's scroll effects are off).
                className="wp-presence-card ww-rise"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                  {/* overflow-hidden clips the photo's settling zoom to the card. */}
                  <div className="wp-presence-card__media relative aspect-[765/326] overflow-hidden">
                    <AssetImage
                      src={office.image.src}
                      alt={office.image.alt}
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {/* The body overlaps the photo by 16px, so its rounded top corners show the photo behind. */}
                  <div className="relative -mt-4 flex-1 rounded-t-2xl bg-white px-6 pt-7 pb-8 lg:px-[calc(var(--u)*40)] lg:pt-[calc(var(--u)*40)] lg:pb-[calc(var(--u)*41)]">
                    <div className="flex items-center gap-4 lg:gap-[calc(var(--u)*25)]">
                      <span
                        aria-hidden="true"
                        className="flex size-[54px] shrink-0 items-center justify-center rounded-full bg-[#faeddc] text-brand lg:size-[calc(var(--u)*60)]"
                      >
                        <OfficeIcon name={office.icon} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[24px] leading-[1.25] font-semibold text-ink lg:text-[max(22px,calc(var(--u)*32))] lg:leading-[1.15]">
                          {office.title}
                        </h3>
                        <p className="mt-1 text-[16px] leading-[1.3] text-ink-muted lg:mt-[calc(var(--u)*2)] lg:leading-[1.2] lg:text-[max(15px,calc(var(--u)*18))]">
                          {office.subtitle}
                        </p>
                      </div>
                    </div>
                    {/* Column by column, as the design reads: three rows, then the next column. */}
                    <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3 md:grid-flow-row md:grid-cols-1 md:grid-rows-none lg:mt-[calc(var(--u)*33)] xl:grid-flow-col xl:grid-rows-3 xl:grid-cols-[minmax(0,364fr)_minmax(0,321fr)] xl:gap-x-0 lg:gap-y-[calc(var(--u)*22)]">
                      {office.operations.map((operation) => (
                        <li
                          key={operation}
                          className="flex items-center gap-3 text-[16px] leading-6 tracking-[0.02em] text-steel lg:gap-[calc(var(--u)*15)] lg:text-[max(15px,calc(var(--u)*18))]"
                        >
                          <span
                            aria-hidden="true"
                            className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#faeddc] text-brand lg:size-[max(20px,calc(var(--u)*24))]"
                          >
                            <ArrowIcon />
                          </span>
                          {operation}
                        </li>
                      ))}
                    </ul>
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
