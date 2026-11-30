import { ClientLogos } from "@/components/sections/ClientLogos";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Faq } from "@/components/sections/Faq";
import { OurProcess } from "@/components/sections/our-process/OurProcess";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { homeOurWork } from "@/lib/content/home";
import { type ServiceDetails } from "@/lib/content/service-details";
import { OurWork } from "@/components/sections/OurWork";
import { ServiceDetailsHero } from "./ServiceDetailsHero";
import { WhyChoose } from "./WhyChoose";
import { WhyChooseUs } from "./WhyChooseUs";

/*
  The Service Details layout, shared by every service page; the UI/UX & Product Design page is its
  master design. Hero, Why Choose and Why Choose Us take the service's content. Client Logos, Our
  Work Process, FAQ and the Footer are the same on every page (Recent Projects was removed from
  these pages by the owner on 2026-11-29). As on /services, each
  section holds while the next rises over it, ending with the Footer.

  Global rule (owner, 2026-11-16): the same shared Navbar and Footer as the Homepage: the floating
  Navbar, and the combined Footer (Final CTA + footer), which replaces FinalCta + SiteFooter.
*/
/**
 * `process`: which process section the page shows. "work-process" (default; owner, 2026-11-29: every
 * Service Details page) is the Our Work Process section from the Homepage, with this route's own ids,
 * since visited pages stay mounted. "our-process" is the earlier shared Our Process (with the
 * service's own `process` content where it has one), kept as an option.
 */
export function ServiceDetailsPage({
  service,
  process = "work-process",
}: {
  service: ServiceDetails;
  process?: "our-process" | "work-process";
}) {
  return (
    <>
      <SiteHeader showBanner={false} variant="floating" />
      {/* data-service makes the FAQ cap below unique to this route (visited pages stay mounted). */}
      <main data-service={service.slug}>
        {/* Hero + Client Logo strip standard: one combined section, pinned as one unit. */}
        <PinnedSection>
          <ServiceDetailsHero {...service.hero} />
          <ClientLogos height="compact" />
        </PinnedSection>
        {/* A 942 frame since 2026-11-17: it rests in view for 30svh before Our Work rises. */}
        <PinnedSection hold="30svh">
          <WhyChoose {...service.whyChoose} />
        </PinnedSection>
        {/*
          Our Work (owner, 2026-11-29): the Homepage card stack with this service's portfolio. Not
          pinned (it keeps its own card stacking); positioned, so it paints over Why Choose, and
          Why Choose Us rises over the finished stack.
        */}
        <div className="relative">
          <OurWork
            content={
              service.ourWork ??
              (service.portfolio ? { ...homeOurWork, projects: service.portfolio } : homeOurWork)
            }
            idPrefix={`${service.slug}-our-work`}
          />
        </div>
        {/*
          A 942 frame since 2026-11-17: it rests in view for 30svh before the process section rises.
          The relative wrapper makes it paint over the Our Work stack above (its sticky cards are
          positioned), also while the site's scroll effects are off and pin wrappers are static.
        */}
        <div className="relative">
          <PinnedSection hold="30svh">
            <WhyChooseUs {...service.whyChooseUs} />
          </PinnedSection>
        </div>
        {/* The process section, before the FAQ since 2026-11-29 (owner); it rests 30svh before the FAQ rises. */}
        <PinnedSection hold="var(--op-hold, 30svh)">
          {process === "work-process" ? (
            <WorkProcess
              idPrefix={`${service.slug}-work-process`}
              content={service.workProcess}
            />
          ) : (
            <OurProcess content={service.process} />
          )}
        </PinnedSection>
        {/* The /services section, reused exactly as it is. */}
        {/* Capped at this page's Footer, so the FAQ pin never adds empty scrolling past it. */}
        <PinnedSection limitCoverTo={`main[data-service="${service.slug}"] + footer`} hold="30svh">
          <Faq />
        </PinnedSection>
      </main>
      {/* The shared combined Footer (Final CTA + footer). */}
      <Footer />
    </>
  );
}
