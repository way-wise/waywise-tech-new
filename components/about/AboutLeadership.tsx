import type { ReactNode } from "react";
import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { RollingNumber } from "@/components/motion/RollingNumber";
import { revealOrder } from "@/components/motion/revealOrder";
import { aboutLeadership } from "@/lib/content/about";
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

type Person = (typeof aboutLeadership.people)[number];

/** A leader's card: photo, name, red badge, a quote with a red rule, then the statement. */
function PersonCard({
  person,
  index,
  wide,
}: {
  person: Person;
  index: number;
  wide: boolean;
}) {
  return (
    <article
      aria-labelledby={`about-leader-${index + 1}`}
      style={revealOrder(3 + index)}
      className={`ww-rise h-full rounded-2xl border border-brand/35 bg-linear-to-br from-white to-[#f1e8e3] p-4 sm:p-6 lg:rounded-[calc(var(--u)*16)] lg:p-[calc(var(--u)*26)] ${
        wide
          ? ""
          : "md:grid md:grid-cols-[minmax(0,342fr)_minmax(0,555fr)] md:items-start md:gap-[max(24px,calc(var(--u)*40))] lg:grid-cols-[minmax(0,342fr)_minmax(0,555fr)] lg:items-center"
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-xl lg:rounded-[calc(var(--u)*16)] ${
          wide
            ? "aspect-490/577 lg:aspect-[1796/1152]"
            : "aspect-342/419 md:aspect-[342/228]"
        }`}
      >
        <AssetImage
          src={person.image.src}
          alt={person.image.alt}
          sizes={
            wide
              ? "(min-width: 1024px) 26vw, 100vw"
              : "(min-width: 768px) 18vw, 100vw"
          }
          className="object-cover object-top"
          loading={wide ? "eager" : undefined}
        />
      </div>
      <div
        className={
          wide
            ? "mt-5 lg:mt-[calc(var(--u)*16)]"
            : "mt-5 md:mt-0"
        }
      >
        <div className="lg:flex lg:flex-wrap lg:items-center lg:gap-x-[calc(var(--u)*12)]">
          <h3
            id={`about-leader-${index + 1}`}
            className="text-[32px] leading-[1.15] font-bold tracking-[0.01em] text-black lg:text-[max(22px,calc(var(--u)*30))]"
          >
            {person.name}
          </h3>
          <p className="mt-3 inline-block rounded-md bg-brand px-3 py-1.5 text-[16px] leading-[1.4] text-white lg:mt-0 lg:rounded-[calc(var(--u)*6)] lg:px-[calc(var(--u)*12)] lg:py-[calc(var(--u)*6)] lg:text-[max(11px,calc(var(--u)*14))]">
            <strong className="font-bold">{person.badge.strong}</strong>
            {person.badge.rest}
          </p>
        </div>
        <p className="mt-5 max-w-[12em] border-l-[3px] border-brand pl-5 text-[20px] leading-[1.36] text-ink lg:mt-[calc(var(--u)*10)] lg:max-w-none lg:border-l-2 lg:pl-[calc(var(--u)*16)] lg:text-[max(14px,calc(var(--u)*18))] lg:leading-[1.3]">
          {person.quote}
        </p>
        {person.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-5 text-[16px] leading-[1.45] text-ink lg:mt-[calc(var(--u)*10)] lg:text-[max(12px,calc(var(--u)*14))] lg:leading-[1.34]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}

/**
 * "Leadership Messages" on the About Us page. At desktop widths the compact layout
 * keeps the full team and stats bar within one screen: Firoz's landscape photo sits above his copy,
 * while the other two landscape photos sit beside their copy. Below lg the cards stack; the right
 * cards keep the photo beside the text from md.
 */
export function AboutLeadership() {
  const { heading, description, people, stats } = aboutLeadership;
  const [lead, ...others] = people;

  return (
    <section
      id="about-leadership"
      aria-labelledby="about-leadership-heading"
      className="bg-[#f4f0e9] [--u:0.9px] lg:[--u:clamp(0.6667px,0.05208vw,1px)]"
    >
      <Container className="pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-[calc(var(--u)*44)] lg:pb-[calc(var(--u)*24)]">
        <Reveal each>
          <div className="text-center">
            <SectionHeading id="about-leadership-heading">
              <MaskLine order={1}>
                {`${heading.first} `}
                <span className="text-brand">{heading.accent}</span>
              </MaskLine>
            </SectionHeading>
            <p
              style={revealOrder(2)}
              className="ww-rise mx-auto mt-4 max-w-[27.2em] text-[17px] leading-normal text-ink lg:mt-[calc(var(--u)*10)] lg:text-[max(15px,calc(var(--u)*18))]"
            >
              {description}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:mt-[calc(var(--u)*32)] lg:grid-cols-[minmax(0,543fr)_minmax(0,975fr)] lg:gap-[calc(var(--u)*24)]">
            <PersonCard person={lead} index={0} wide />
            <div className="grid gap-6 lg:grid-rows-2 lg:gap-[calc(var(--u)*24)]">
              {others.map((person, i) => (
                <PersonCard
                  key={person.name}
                  person={person}
                  index={i + 1}
                  wide={false}
                />
              ))}
            </div>
          </div>

          {/*
            overflow-clip: RollingNumber's off-screen digit strips are hidden by clip-path but still
            count towards the page's scrollable height. This bar ends the page, so without the clip
            phones got up to 560px of blank scrolling at the end. Nothing visible extends past the bar.
          */}
          <ul
            style={revealOrder(4)}
            className="ww-rise relative mt-14 grid overflow-clip gap-10 sm:gap-6 rounded-2xl bg-white px-6 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-0 lg:py-0 lg:mt-[calc(var(--u)*20)]"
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
