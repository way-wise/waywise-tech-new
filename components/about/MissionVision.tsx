import { AssetImage } from "@/components/ui/AssetImage";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { MaskLine } from "@/components/motion/MaskLine";
import { Reveal } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/revealOrder";
import { homeMissionVision } from "@/lib/content/home";

const { eyebrow, heading, description, image, cards } = homeMissionVision;

/*
  The Mission & Vision section, on the About page since 2026-11-29 (built for the Homepage in the 2026-11-16 redesign, reference `Frame 2147239025.png`,
  1920x942). At 1920 the content runs from y 100 to 842: on the left the eyebrow, a two-line heading,
  a three-line description and the 750x431.5 image (its corners are in the file), its bottom level
  with the second card's; on the right two 750px white cards, 24px apart, filling the same height.

  Every size is the 1920 value times --u, as in the newer sections: 1px at 1920, scaling with the
  width down to 1280, fixed below. Fonts keep minimums.
*/
const unit = "[--u:0.8px] md:[--u:0.9px] xl:[--u:clamp(0.6667px,0.05208vw,1px)]";

export function MissionVision() {
  return (
    <section
      id="mission-vision"
      aria-labelledby="mission-vision-heading"
      className={`${unit} bg-[#f4f0e9]`}
    >
      <Reveal each>
        {/*
          Side by side from xl. Between lg and xl each column would be about 450px: the heading's
          first line no longer fits and the cards' text runs far taller than the left column, so
          below xl the left column comes first and the cards follow, full width.
        */}
        <Container className="grid gap-10 pt-14 pb-8 md:pt-16 md:pb-10 lg:py-[calc(var(--u)*100)] xl:grid-cols-2 xl:gap-x-[calc(var(--u)*60)]">
          <div className="flex min-w-0 flex-col">
            <SectionEyebrow size="title" className="ww-rise lg:-mt-px">
              {eyebrow}
            </SectionEyebrow>
            <h2
              id="mission-vision-heading"
              className="mt-2 text-[clamp(18px,4.8vw,22px)] leading-[1.3] font-semibold tracking-[-0.008em] text-ink lg:mt-2.5 lg:text-[clamp(21px,1.458vw,28px)]"
            >
              <MaskLine flow order={1}>
                {`${heading.first} `}
                <span className="text-brand">{heading.accent}</span>
              </MaskLine>
              <MaskLine flow order={2}>
                <span className="text-brand">{heading.second}</span>
              </MaskLine>
            </h2>
            <p
              style={revealOrder(2)}
              className="ww-rise mt-4 text-[18px] leading-[1.45] text-ink-muted lg:mt-[calc(var(--u)*26)] xl:mb-[calc(var(--u)*35)] lg:text-[clamp(16px,1.146vw,22px)] lg:leading-[1.318]"
            >
              {description}
            </p>
            {/*
              Its bottom lines up with the second card's: the column stretches to the cards' height and
              the image takes any spare space above it (at least the description's 35px margin).
            */}
            <div
              style={revealOrder(3)}
              className="ww-rise relative mt-8 aspect-[1500/863] w-full xl:mt-auto"
            >
              <AssetImage
                src={image.src}
                alt={image.alt}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-contain"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:gap-[calc(var(--u)*24)] xl:grid-rows-2">
            {cards.map((card, index) => {
              const cardId = `mission-vision-${(card.title.accent || card.title.first || String(index)).toLowerCase().replace(/\s+/g, "-")}`;
              return (
                <article
                  key={cardId}
                  aria-labelledby={cardId}
                  style={revealOrder(index + 1)}
                  className="ww-rise flex flex-col justify-center rounded-[max(12px,calc(var(--u)*16))] bg-white px-6 py-8 md:px-8 lg:px-[calc(var(--u)*32)] lg:py-[calc(var(--u)*36)]"
                >
                  <h3
                    id={cardId}
                    className="text-[24px] leading-[1.2] font-semibold tracking-[-0.015em] text-navy lg:text-[max(24px,calc(var(--u)*32))]"
                  >
                    {card.title.first}
                    {card.title.accent ? (
                      <>
                        {" "}
                        <span className="text-brand">{card.title.accent}</span>
                      </>
                    ) : null}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.6] text-ink-muted lg:mt-[calc(var(--u)*22)] lg:text-[clamp(16px,1.146vw,22px)] lg:leading-[1.318]">
                    {card.text}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
