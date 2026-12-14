import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import {
  contactOverview,
  type ContactOverviewIcon,
} from "@/lib/content/contact";

/** Icons matched to the four Client Overview channels (Call Us, Email Us, Live Chat, Meeting). */
function Icon({ name }: { name: ContactOverviewIcon }) {
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-full">
      {name === "phone" && (
        <path
          {...stroke}
          d="M15.4 10.5h4.2l2.1 5.6-2.7 2.2a16.5 16.5 0 0 0 8.7 8.7l2.2-2.7 5.6 2.1v4.2a2.8 2.8 0 0 1-3 2.8A23.5 23.5 0 0 1 12.6 13.5a2.8 2.8 0 0 1 2.8-3Z"
        />
      )}
      {name === "mail" && (
        <>
          <rect {...stroke} x="9" y="13" width="30" height="22" rx="2.5" />
          <path {...stroke} d="m10 14.5 14 11 14-11" />
        </>
      )}
      {name === "chat" && (
        <>
          <path {...stroke} d="M10 11h28v20H18l-8 6V11Z" />
          <path {...stroke} d="M17 19h14M17 24h9" />
        </>
      )}
      {name === "calendar" && (
        <>
          <rect {...stroke} x="10" y="12" width="28" height="25" rx="2.5" />
          <path {...stroke} d="M17 8.5V15M31 8.5V15M10 19.5h28" />
          <path {...stroke} d="m19.5 27.5 3.2 3.2 6.3-6.4" />
        </>
      )}
    </svg>
  );
}

/**
 * "Client Overview" on the Contact Us page, from Frame 2147239128.png. At 1920: the text beside a
 * 750x272 image (its rounded corners are in the file, and it has no stroke, in the file or in the
 * reference), then four 765x188 cards, two across, 30px apart. Below lg everything stacks.
 */
export function ContactOverview() {
  const { eyebrow, heading, description, image, channels } = contactOverview;
  return (
    <section
      aria-labelledby="contact-overview-heading"
      className="bg-[#eee9e1]"
    >
      <Container className="py-12 md:py-16 lg:py-[clamp(56px,5.938vw,114px)]">
        <Reveal
          each
          className="grid gap-8 lg:grid-cols-[minmax(0,810fr)_minmax(0,750fr)] lg:items-start lg:gap-0"
        >
          <div className="min-w-0">
            <SectionEyebrow size="title" className="ww-rise">
              {eyebrow}
            </SectionEyebrow>
            <h2
              id="contact-overview-heading"
              className="mt-2 text-[clamp(18px,4.8vw,22px)] leading-[1.3] font-semibold tracking-[-0.008em] text-navy lg:mt-2.5 lg:text-[clamp(21px,1.458vw,28px)]"
            >
              <MaskLine flow order={1}>
                {heading.first}{" "}
              </MaskLine>
              <MaskLine flow order={2} className="text-brand">
                {heading.second}
              </MaskLine>
            </h2>
            <p
              style={revealOrder(3)}
              className="ww-rise mt-6 max-w-[25em] text-[18px] leading-[1.45] text-navy lg:mt-[clamp(20px,1.615vw,31px)] lg:max-w-[28em] lg:text-[clamp(16px,1.146vw,22px)] lg:leading-[1.4545]"
            >
              {description}
            </p>
          </div>

          <div
            style={revealOrder(2)}
            // The owner's image (2026-11-29), shown whole at its own 751x211 shape; its rounded corners
            // are in the file.
            className="ww-rise relative aspect-[751/211] w-full"
          >
            <AssetImage
              src={image.src}
              alt={image.alt}
              sizes="(min-width: 1600px) 750px, (min-width: 1024px) 48vw, 100vw"
              className="object-contain"
            />
          </div>
        </Reveal>

        <Reveal
          each
          className="mt-10 grid gap-5 lg:mt-[clamp(32px,3.073vw,59px)] lg:grid-cols-2 lg:gap-[clamp(20px,1.563vw,30px)]"
        >
          {channels.map((channel, index) => (
            <article
              key={channel.title}
              style={revealOrder(index)}
              className="ww-rise flex items-center gap-5 rounded-lg bg-white p-5 sm:p-8 lg:gap-[clamp(16px,1.25vw,24px)] lg:p-[clamp(24px,2.083vw,40px)]"
            >
              <span
                style={{ backgroundColor: channel.tone }}
                className="grid size-16 shrink-0 place-items-center self-start rounded-full text-ink sm:size-20 lg:size-[clamp(72px,5.417vw,104px)]"
              >
                <span className="block size-[56%]">
                  <Icon name={channel.icon} />
                </span>
              </span>
              <div className="min-w-0">
                <h3 className="text-[22px] leading-[1.15] font-medium text-ink lg:text-[clamp(22px,1.458vw,28px)] lg:leading-[1.2]">
                  {channel.title}
                </h3>
                <p className="mt-3 text-[17px] leading-[1.4] tracking-[0.034em] text-steel lg:mt-[clamp(8px,0.781vw,15px)] lg:text-[clamp(16px,1.146vw,22px)] lg:leading-[1.3636]">
                  {channel.description}
                </p>
              </div>
            </article>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
