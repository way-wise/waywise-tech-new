import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LegalToc } from "@/components/legal/LegalToc";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LegalPolicyContent } from "@/lib/content/legal";

/**
 * Shared layout for /privacy-policy, /terms-of-service and /cookie-policy.
 * Uses the project's warm sand header band, SectionHeading (`as="h1"`), navy/steel/ink-muted
 * palette and responsive Outfit typography scale.
 */
export function LegalPolicyPage({ policy }: { policy: LegalPolicyContent }) {
  return (
    <>
      <SiteHeader showBanner={false} variant="floating" />
      <main>
        <section className="border-b border-black/6 bg-[#f4f0e9]">
          <Container className="pt-29 pb-12 md:pt-33 md:pb-14 lg:pt-37 lg:pb-16">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-[0.4em] text-[16px] leading-5 font-semibold tracking-[0.003em] text-brand uppercase lg:text-[clamp(14px,0.9375vw,18px)]">
                <li>
                  <Link
                    href="/"
                    className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">•</li>
                <li aria-current="page">{policy.breadcrumb}</li>
              </ol>
            </nav>

            <SectionHeading as="h1" tone="navy" className="mt-4">
              {policy.title}
            </SectionHeading>
            <p className="mt-4 max-w-3xl text-[18px] leading-[1.45] text-ink-muted lg:text-[clamp(17px,1.146vw,22px)]">
              {policy.description}
            </p>
            <p className="mt-4 text-[14px] leading-5 tracking-[0.02em] text-ink-muted lg:text-[15px]">
              {policy.statusNote}
            </p>
          </Container>
        </section>

        <section className="bg-white py-12 md:py-16 lg:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-20">
              <aside className="lg:sticky lg:top-29 lg:self-start">
                <p className="text-[18px] leading-6 font-semibold text-navy lg:text-[20px]">
                  On this page
                </p>
                <LegalToc
                  sections={policy.sections.map(({ id, number, title }) => ({
                    id,
                    number,
                    title,
                  }))}
                />

                <div className="mt-8 border-t border-black/8 pt-5 text-[14px] leading-[1.55] text-ink-muted">
                  <p className="font-semibold text-navy">
                    {policy.sidebarNote.title}
                  </p>
                  <p className="mt-1.5">{policy.sidebarNote.text}</p>
                </div>
              </aside>

              <div className="max-w-195 space-y-10 lg:space-y-12">
                {policy.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-heading`}
                    className="scroll-mt-29"
                  >
                    <h2
                      id={`${section.id}-heading`}
                      className="text-[22px] leading-tight font-semibold tracking-[-0.015em] text-navy lg:text-[clamp(22px,1.458vw,28px)]"
                    >
                      {section.number}. {section.title}
                    </h2>
                    <div className="mt-3 space-y-3 text-[17px] leading-[1.55] text-steel lg:text-[clamp(16px,1.042vw,19px)]">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {section.bullets && (
                        <ul className="list-disc space-y-2 pl-5">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                      {section.afterBullets?.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {section.subsections?.map((sub) => (
                        <div key={sub.title} className="mt-5 space-y-3">
                          <h3 className="text-[19px] leading-snug font-semibold text-navy lg:text-[clamp(18px,1.2vw,22px)]">
                            {sub.title}
                          </h3>
                          {sub.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                          {sub.bullets && (
                            <ul className="list-disc space-y-2 pl-5">
                              {sub.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                              ))}
                            </ul>
                          )}
                          {sub.afterBullets?.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
