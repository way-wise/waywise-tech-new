import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import { aboutLeadership } from "@/lib/content/about";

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
          ? "md:grid md:grid-cols-[minmax(0,342fr)_minmax(0,555fr)] md:items-stretch md:gap-[max(24px,calc(var(--u)*40))] lg:block"
          : "md:grid md:grid-cols-[minmax(0,342fr)_minmax(0,555fr)] md:items-stretch md:gap-[max(24px,calc(var(--u)*40))] lg:grid-cols-[minmax(0,342fr)_minmax(0,555fr)] lg:items-center"
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-xl lg:rounded-[calc(var(--u)*16)] ${
          wide
            ? "aspect-490/577 md:aspect-auto md:h-full lg:h-auto lg:aspect-[1796/1152]"
            : "aspect-342/419 md:aspect-auto md:h-full lg:h-auto lg:aspect-[342/228]"
        }`}
      >
        <AssetImage
          src={person.image.src}
          alt={person.image.alt}
          sizes={
            wide
              ? "(min-width: 1024px) 26vw, (min-width: 768px) 38vw, 100vw"
              : "(min-width: 768px) 38vw, 100vw"
          }
          className="object-cover object-top"
          loading={wide ? "eager" : undefined}
        />
      </div>
      <div
        className={
          wide
            ? "mt-5 md:mt-0 lg:mt-[calc(var(--u)*16)]"
            : "mt-5 md:mt-0"
        }
      >
        <div className="lg:flex lg:flex-wrap lg:items-center lg:gap-x-[calc(var(--u)*12)]">
          <h3
            id={`about-leader-${index + 1}`}
            className="text-[32px] leading-[1.15] font-bold tracking-[0.01em] text-ink lg:text-[max(22px,calc(var(--u)*30))]"
          >
            {person.name}
          </h3>
          <p className="mt-3 inline-block rounded-md bg-brand px-3 py-1.5 text-[16px] leading-[1.4] text-white lg:mt-0 lg:rounded-[calc(var(--u)*6)] lg:px-[calc(var(--u)*12)] lg:py-[calc(var(--u)*6)] lg:text-[max(11px,calc(var(--u)*14))]">
            <strong className="font-bold">{person.badge.strong}</strong>
            {person.badge.rest}
          </p>
        </div>
        <p className="mt-5 max-w-[12em] border-l-[3px] border-brand pl-5 text-[20px] leading-[1.36] text-ink lg:mt-[calc(var(--u)*10)] lg:max-w-none lg:border-l-2 lg:pl-[calc(var(--u)*16)] lg:text-[max(14px,calc(var(--u)*18))] lg:leading-[1.3] font-semibold">
          {person.quote}
        </p>
        {person.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-5 text-[16px] leading-[1.45] text-ink lg:mt-[calc(var(--u)*10)] lg:text-[16px] lg:leading-[1.45]"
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
  const { heading, description, people } = aboutLeadership;
  const [lead, ...others] = people;

  return (
    <section
      id="about-leadership"
      aria-labelledby="about-leadership-heading"
      className="bg-[#f4f0e9] [--u:0.9px] lg:[--u:clamp(0.6667px,0.05208vw,1px)]"
    >
      <Container className="pt-8 pb-14 md:pt-10 md:pb-20 lg:py-[calc(var(--u)*44)]">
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
              className="ww-rise mx-auto mt-4 max-w-[50em] text-[17px] leading-[1.45] text-ink lg:mt-[calc(var(--u)*10)] lg:text-[clamp(16px,1.146vw,22px)] lg:leading-[1.318]"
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
        </Reveal>
      </Container>
    </section>
  );
}
