import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import { AssetImage } from "@/components/ui/AssetImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { serviceCards, servicesSection } from "@/lib/content/services";

const { eyebrow, heading, description } = servicesSection;

/*
  The final Services design, used by the Homepage and /services (2026-11-16 redesign; the original
  1080px design was removed 2026-11-23). At 1920 the section fits one 1920x942 frame (eyebrow at
  y 62, cards 493x302 at y 251-880, the section ends at 941.97), the header text sits on the
  heading's bottom line, cards have 8px corners, a 493x192 image and a 24px body with a 20px title
  and a two-line 17px description.
*/
const s = {
  // pb 61.75px, not 62: the fractional heading lines (2 x 61.74px) and images (192.13px at the
  // 493.33px card width) would otherwise end the section at 942.2px, past the 942 frame.
  frame: "mx-auto w-full max-w-[1600px] px-12 py-12 md:px-8 md:py-16 xl:px-5",
  // From lg: the default 942-frame padding, or the roomier padding the Homepage uses (owner, 2026-11-29).
  pad: "lg:pt-[59px] lg:pb-[61.75px]",
  padRoomy:
    "lg:pt-[clamp(72px,5.208vw,100px)] lg:pb-[clamp(72px,5.208vw,100px)]",
  header:
    "grid gap-5 lg:grid-cols-[minmax(0,968fr)_minmax(0,592fr)] lg:items-end lg:gap-0",
  heading:
    "mt-2 text-[clamp(18px,4.8vw,22px)] leading-[1.3] font-semibold tracking-[-0.008em] text-ink lg:mt-2.5 lg:text-[clamp(21px,1.458vw,28px)]",
  button: "mt-4 h-12 px-6 text-[18px]",
  list: "mt-8 grid gap-5 md:grid-cols-2 md:portrait:grid-cols-2 lg:mt-[39.5px] lg:grid-cols-4 lg:gap-y-[25px] xl:gap-x-10",
  // 8px, measured from the reference's anti-aliased corners. The card clips the image (overflow-hidden),
  // so the photo's top corners take this radius and its bottom edge stays square against the body,
  // whatever corners the image file has.
  card: "rounded-[8px]",
  link: "after:rounded-[8px]",
  image: "aspect-[493/230]",
  body: "px-6 pt-[17px] pb-[18px]",
  title: "text-[20px] leading-[26px] font-semibold text-ink",
  text: "mt-[5px] text-[16px] leading-[22px] tracking-[0.025em] text-[#626262] max-[1599px]:text-pretty lg:text-[clamp(15px,0.885vw,17px)]",
};

type ServicesProps = {
  /** The cards to show. Defaults to the six featured cards. */
  services?: typeof serviceCards;
  /** The header button. Defaults to "View All Services"; `null` shows none (the Homepage, since 2026-11-29). */
  action?: { label: string; href: string } | null;
  /** More space above and below (100px at 1920 instead of about 60). The Homepage, since 2026-11-29. */
  roomy?: boolean;
};

export function Services({
  services = serviceCards,
  action = servicesSection.action,
  roomy = false,
}: ServicesProps) {
  return (
    <section
      id="all-services"
      aria-labelledby="services-heading"
      className="bg-sand"
    >
      <Reveal each>
        <div className={`${s.frame} ${roomy ? s.padRoomy : s.pad}`}>
          <div className={s.header}>
            <div className="ww-rise">
              <p className="flex items-center gap-3 text-[clamp(26px,7vw,36px)] leading-[1.15] font-semibold tracking-[-0.015em] text-brand uppercase lg:text-[clamp(32px,2.1875vw,42px)]">
                <span
                  className="h-1 w-6 shrink-0 bg-brand sm:w-8"
                  aria-hidden="true"
                />
                {eyebrow}
              </p>
              <h2 id="services-heading" className={s.heading}>
                {heading.first}{" "}
                {/* One text node ("Scalable "), as before: a separate " " node shifts the red words' sub-pixel rendering. */}
                {`${heading.second} `}
                <span className="text-brand">{heading.accent}</span>
              </h2>
            </div>

            <div style={revealOrder(1)} className="ww-rise">
              <p className="text-[18px] leading-[1.45] text-ink-muted max-[1599px]:text-pretty lg:text-[clamp(17px,1.146vw,22px)]">
                {description}
              </p>
              {action ? (
                <ButtonLink
                  href={action.href}
                  variant="outline"
                  className={s.button}
                >
                  {action.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>

          <ul className={s.list}>
            {services.map((service, index) => (
              <li
                key={service.title}
                style={revealOrder(index % 4)}
                className="ww-rise"
              >
                <article
                  className={`relative flex h-full flex-col overflow-hidden ${s.card} shadow-[0_1px_1.5px_rgba(0,0,0,0.18)] transition-[translate,box-shadow] duration-300 ease-out focus-within:shadow-[0_8px_20px_rgba(35,31,32,0.1)] hover:shadow-[0_8px_20px_rgba(35,31,32,0.1)] motion-safe:focus-within:-translate-y-1 motion-safe:hover:-translate-y-1`}
                >
                  <div className={`relative ${s.image}`}>
                    <AssetImage
                      src={service.image}
                      alt={service.alt}
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {/*
                  The white is on the body, not the card: a white card background behind the photo
                  bled through the anti-aliased rounded clip as a thin white rim at the top corners.
                */}
                  <div className={`flex-1 bg-white ${s.body}`}>
                    <h3 className={s.title}>
                      {/*
                      The title is the link; its ::after covers the whole card, so the card is
                      clickable while the article and its focus-within lift stay as they were.
                    */}
                      <Link
                        href={service.href}
                        className={`outline-none after:absolute after:inset-0 ${s.link} after:outline-offset-[-3px] focus-visible:after:outline-2 focus-visible:after:outline-ink`}
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className={s.text}>{service.description}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
