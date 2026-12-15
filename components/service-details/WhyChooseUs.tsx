import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import type {
  ReasonIcon,
  WhyChooseUsContent,
} from "@/lib/content/service-details";

/** Icons traced from the reference on a 48px grid centred in the circle. Stroke 3, as drawn there. */
function Icon({ name }: { name: ReasonIcon }) {
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-full">
      {name === "lightbulb" && (
        <>
          <path
            {...stroke}
            d="M18.6 34c0-3-3.2-4.4-5.6-7.3a13.8 13.8 0 1 1 22 0c-2.4 2.9-5.6 4.3-5.6 7.3"
          />
          <path
            fillRule="evenodd"
            fill="currentColor"
            d="M16.6 34h14.8v8.4a2.6 2.6 0 0 1-2.6 2.6h-9.6a2.6 2.6 0 0 1-2.6-2.6Zm3 6v1.2h8.8V40Z"
          />
          <rect x="22.2" y="25" width="3.6" height="10" fill="currentColor" />
        </>
      )}
      {name === "team" && (
        <g {...stroke} strokeWidth={2.6}>
          <circle cx="23.9" cy="15.1" r="4.6" />
          <circle cx="14" cy="21.9" r="2.6" />
          <circle cx="33.8" cy="21.9" r="2.6" />
          <path d="M17.9 39.5v-8.7a6.45 6.45 0 0 1 12.9 0v8.7" />
          <path d="M10.2 39.5v-8.9a3.3 3.3 0 0 1 3.3-3.3" />
          <path d="M37.7 39.5v-8.9a3.3 3.3 0 0 0-3.3-3.3" />
        </g>
      )}
      {name === "laptop" && (
        <g {...stroke} strokeWidth={2.9}>
          <rect x="12.45" y="9.2" width="27.1" height="19.35" />
          <path d="M9.1 33.3h33.8" />
        </g>
      )}
      {name === "chat-check" && (
        <g {...stroke} strokeWidth={2.9}>
          <path d="M12.55 35.6V9.2h26.9v21.25H16.6Z" />
          <path d="m19.3 18.7 5.6 5 8.1-8.1" />
        </g>
      )}
      {name === "search" && (
        <>
          <circle {...stroke} cx="21.5" cy="21.5" r="10.5" />
          <path {...stroke} d="m29 29 9 9" />
        </>
      )}
      {name === "layers" && (
        <>
          <path {...stroke} d="m24 9 15 7.5L24 24 9 16.5 24 9Z" />
          <path {...stroke} d="m9 24 15 7.5L39 24M9 31.5 24 39l15-7.5" />
        </>
      )}
      {name === "palette" && (
        <>
          <path
            {...stroke}
            d="M24 9a15 15 0 1 0 0 30c2.2 0 3.5-1.5 3.5-3.3 0-1-.4-1.8-.9-2.5-.5-.7-.9-1.4-.9-2.2 0-1.7 1.3-3 3-3h3.3a7 7 0 0 0 7-7C39 14.2 32.3 9 24 9Z"
          />
          <circle cx="17" cy="20" r="1.8" fill="currentColor" />
          <circle cx="24" cy="16" r="1.8" fill="currentColor" />
          <circle cx="31" cy="20" r="1.8" fill="currentColor" />
          <circle cx="16.5" cy="27.5" r="1.8" fill="currentColor" />
        </>
      )}
      {name === "rocket" && (
        <>
          <path
            {...stroke}
            d="M24 9c5.5 3.5 8 9 8 15.5l-4 4.5h-8l-4-4.5C16 18 18.5 12.5 24 9Z"
          />
          <circle {...stroke} cx="24" cy="19" r="2.5" />
          <path {...stroke} d="m16 24.5-4.5 4.5v5l4.5-2M32 24.5l4.5 4.5v5L32 32M21 34l3 5 3-5" />
        </>
      )}
      {name === "smartphone" && (
        <>
          <rect {...stroke} x="14.5" y="8.5" width="19" height="31" rx="3" />
          <path {...stroke} d="M21.5 13h5M23 34.5h2" />
        </>
      )}
      {name === "refresh" && (
        <>
          <path {...stroke} d="M36.5 18.5A13.5 13.5 0 0 0 13 15.5M11.5 29.5A13.5 13.5 0 0 0 35 32.5" />
          <path {...stroke} d="M37 11.5v7h-7M11 36.5v-7h7" />
        </>
      )}
      {name === "code" && (
        <>
          <path {...stroke} d="m17 16-8 8 8 8M31 16l8 8-8 8M26.5 12l-5 24" />
        </>
      )}
      {name === "gauge" && (
        <>
          <path {...stroke} d="M10.5 32.5a15 15 0 1 1 27 0" />
          <path {...stroke} d="m24 27 6.5-8.5" />
          <circle cx="24" cy="27" r="2.2" fill="currentColor" />
        </>
      )}
      {name === "wrench" && (
        <path
          {...stroke}
          d="M29.5 11.5a7.5 7.5 0 0 0-8.8 9.6L11 30.8a2.8 2.8 0 0 0 4 4l9.7-9.7a7.5 7.5 0 0 0 9.6-8.8l-4.5 4.5-4.8-1.2-1.2-4.8 4.5-4.5Z"
        />
      )}
      {name === "shield" && (
        <>
          <path {...stroke} d="M24 9 11.5 14v10c0 8 5.4 13.4 12.5 15.5C31.1 37.4 36.5 32 36.5 24V14L24 9Z" />
          <path {...stroke} d="m18.5 24.5 3.8 3.8 7.5-7.6" />
        </>
      )}
      {name === "sparkles" && (
        <>
          <path {...stroke} d="m24 9 3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" />
          <path {...stroke} d="m35.5 10 1.2 3.3L40 14.5l-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2 1.2-3.3Z" />
        </>
      )}
      {name === "brain" && (
        <>
          <path
            {...stroke}
            d="M24 12.5a5.5 5.5 0 0 0-10.5 2 5 5 0 0 0-2 9.2A5.5 5.5 0 0 0 15 33.5a5 5 0 0 0 9 2V12.5Zm0 0a5.5 5.5 0 0 1 10.5 2 5 5 0 0 1 2 9.2 5.5 5.5 0 0 1-3.5 9.8 5 5 0 0 1-9 2"
          />
        </>
      )}
      {name === "cloud" && (
        <path
          {...stroke}
          d="M15.5 35h18a7 7 0 0 0 1.4-13.8A9.5 9.5 0 0 0 16.5 19a7.5 7.5 0 0 0-1 16Z"
        />
      )}
      {name === "workflow" && (
        <>
          <rect {...stroke} x="9.5" y="10.5" width="10" height="10" rx="2" />
          <rect {...stroke} x="28.5" y="10.5" width="10" height="10" rx="2" />
          <rect {...stroke} x="19" y="28.5" width="10" height="10" rx="2" />
          <path {...stroke} d="M19.5 15.5h9M14.5 20.5v4h9.5v4M33.5 20.5v4H24" />
        </>
      )}
      {name === "megaphone" && (
        <>
          <path {...stroke} d="m11 22 22-8v18l-22-8v-2Z" />
          <path {...stroke} d="M16 24.5 18.5 35h4.5l-2-9.2M36.5 19v8" />
        </>
      )}
      {name === "chart" && (
        <>
          <path {...stroke} d="M10 11v26h28" />
          <path {...stroke} d="m16 30 7-8 5 4.5 8-9.5M31.5 17H36v4.5" />
        </>
      )}
      {name === "blocks" && (
        <>
          <rect {...stroke} x="10" y="10" width="11" height="11" rx="2" />
          <rect {...stroke} x="27" y="10" width="11" height="11" rx="2" />
          <rect {...stroke} x="10" y="27" width="11" height="11" rx="2" />
          <path {...stroke} d="M21 15.5h6M15.5 21v6M27 32.5h11M32.5 27v11" />
        </>
      )}
    </svg>
  );
}

/**
 * "Why Choose Us" on the Service Details pages: heading and description beside the image card,
 * then four reason cards. Two columns from lg; stacked below. One shared design for every Service
 * Details page (only the content differs).
 *
 * From lg, a 942 frame at 1920 (2026-11-17, reference `Frame 2147238937.png`): 901 / 659 header
 * columns, a 53.5px naturally wrapping heading, a 659×272
 * image card (cover, 13px corners, a 1px warm outline), then four 768×223 cards 40px below, 25px apart.
 */
export function WhyChooseUs({
  id,
  eyebrow,
  heading,
  description,
  image,
  reasons,
}: WhyChooseUsContent & { id?: string }) {
  // Keep the accent inline so the full heading wraps to the available width.
  const [accentFirst, ...accentRest] = heading.second.split(" ");
  return (
    <section
      id={id}
      aria-labelledby="why-choose-us-heading"
      className="bg-[#f4f0e9]"
    >
      <Container className="py-12 md:py-16 lg:pt-[clamp(48px,4.063vw,78px)] lg:pb-[clamp(48px,4.167vw,80px)]">
        <Reveal
          each
          className="grid gap-8 lg:grid-cols-[minmax(0,901fr)_minmax(0,659fr)] lg:items-start lg:gap-0"
        >
          <div className="min-w-0">
            <SectionEyebrow size="title" className="ww-rise">
              {eyebrow}
            </SectionEyebrow>
            <h2
              id="why-choose-us-heading"
              className="mt-2 text-[clamp(18px,4.8vw,22px)] leading-[1.3] font-semibold tracking-[-0.008em] text-navy lg:mt-2.5 lg:text-[clamp(21px,1.458vw,28px)]"
            >
              <MaskLine flow order={1}>
                {`${heading.first} `}
                <span className="text-brand">
                  {accentFirst} {accentRest.join(" ")}
                </span>
              </MaskLine>
            </h2>
            <p
              style={revealOrder(3)}
              className="ww-rise mt-6 max-w-[25em] text-[18px] leading-[1.45] text-navy lg:mt-[clamp(16px,1.25vw,24px)] lg:max-w-[27em] lg:text-[clamp(16px,1.146vw,22px)] lg:leading-[1.4545] lg:tracking-[-0.005em]"
            >
              {description}
            </p>
          </div>

          <div
            style={{
              ...revealOrder(2),
              aspectRatio: `${image.width} / ${image.height}`,
            }}
            className="ww-rise relative w-full lg:mt-px lg:aspect-659/272! lg:overflow-hidden lg:rounded-[13px] lg:after:pointer-events-none lg:after:absolute lg:after:inset-0 lg:after:rounded-[inherit] lg:after:border lg:after:border-[#ceb8b1]"
          >
            <AssetImage
              src={image.src}
              alt={image.alt}
              sizes="(min-width: 1600px) 659px, (min-width: 1024px) 42vw, 100vw"
              loading="eager"
              className="object-contain lg:object-cover"
            />
          </div>
        </Reveal>

        <Reveal
          each
          className="mt-10 grid gap-5 lg:mt-[clamp(28px,2.031vw,39px)] lg:grid-cols-2 lg:gap-x-[clamp(20px,1.25vw,24px)] lg:gap-y-[clamp(20px,1.25vw,24px)]"
        >
          {reasons.map((reason, index) => (
            <article
              key={reason.title.join(" ")}
              style={revealOrder(index)}
              className="ww-rise flex items-center gap-5 rounded-lg bg-white p-5 sm:p-8 lg:min-h-[clamp(180px,11.667vw,224px)] lg:items-start lg:rounded-[10px] lg:gap-[clamp(16px,1.25vw,24px)] lg:px-[clamp(24px,2.083vw,40px)] lg:pt-[clamp(24px,2.031vw,39px)] lg:pb-[clamp(24px,2.031vw,39px)]"
            >
              <span
                style={{ backgroundColor: reason.tone }}
                className="grid size-16 shrink-0 place-items-center rounded-full text-ink sm:size-20 lg:size-[clamp(72px,5.417vw,104px)]"
              >
                <span className="block size-[56%]">
                  <Icon name={reason.icon} />
                </span>
              </span>
              <div className="min-w-0">
                <h3 className="text-[22px] leading-[1.15] font-medium text-ink lg:mt-0.5 lg:text-[clamp(22px,1.458vw,28px)] lg:leading-tight">
                  {reason.title[0]}
                  <br />
                  {reason.title[1]}
                </h3>
                <p className="mt-3 text-[17px] leading-[1.4] tracking-[0.034em] text-steel lg:mt-[clamp(8px,0.677vw,13px)] lg:text-[clamp(16px,1.042vw,20px)] lg:leading-normal lg:tracking-[0.045em]">
                  {reason.description}
                </p>
              </div>
            </article>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
