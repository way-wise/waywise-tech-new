import type { Metadata } from "next";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { Industries } from "@/components/sections/industries/Industries";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { Services } from "@/components/sections/Services";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Faq } from "@/components/sections/Faq";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { OurWork } from "@/components/sections/OurWork";
import { servicesPageOurWork } from "@/lib/content/service-details";
import { ServicesHero } from "@/components/services/ServicesHero";
import { homeIndustryCards, servicesPageCards } from "@/lib/content/home";
import { servicesSection } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Services | Way-Wise Tech",
  description:
    "We help businesses design, build, and grow with modern technology. Explore our services and find the right solution for your business.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Global rule (owner, 2026-11-16): the same shared Navbar and Footer as the Homepage. */}
      <SiteHeader showBanner={false} variant="floating" />
      <main>
        {/* Hero + Client Logo strip standard: one combined section, pinned as one unit. */}
        <PinnedSection>
          <ServicesHero />
          <ClientLogos height="compact" />
        </PinnedSection>
        {/*
          The hold keeps Services still, fully revealed, for 30svh of scrolling before the next section
          (Industries since 2026-11-29) starts to rise. Without it the hand-off began at the exact scroll position where the third row
          finished revealing, so with ~100px wheel steps Our Process was already sliding in (9px at
          1920x942) before Services had come to rest. Same fix as the Homepage sections.
        */}
        <PinnedSection hold="30svh">
          {/* All eight services in the shared Services design (Section.png, 2026-11-16): two rows fill the 942 frame,
              the third row follows in normal scrolling. The header button leads to /contact. */}
          <Services services={servicesPageCards} action={servicesSection.pageAction} />
        </PinnedSection>
        {/*
          The Homepage Industries section exactly (owner, 2026-11-16): same variant and cards, so the two
          are identical. Hold as above, so the next section does not peek into its 942 frame.
        */}
        <PinnedSection hold="30svh">
          <Industries variant="compact" cards={homeIndustryCards} />
        </PinnedSection>
        {/*
          Our Work Process (owner, 2026-11-29: in place of Our Process, which sat after Services),
          before the FAQ, with this page's own ids (visited pages stay mounted).
        */}
        {/*
          Our Work (owner, 2026-11-29): the Homepage card stack, with the Service Details heading and a
          "View All Projects" button. Not pinned (its own card stacking); positioned, so it paints
          over Industries.
        */}
        <div className="relative">
          <OurWork content={servicesPageOurWork} idPrefix="services-our-work" />
        </div>
        {/* The relative wrapper makes it paint over the Our Work stack's sticky cards. */}
        <div className="relative">
          <PinnedSection hold="30svh">
            <WorkProcess idPrefix="services-work-process" />
          </PinnedSection>
        </div>
        {/* Capped at this page's Footer (942px at 1920), so the FAQ pin never adds empty scrolling past it. */}
        <PinnedSection limitCoverTo="main:has(#services-hero) + footer" hold="30svh">
          {/* The 1920x942 frame (frame adjustment only, 2026-11-16). Other pages keep the default. */}
          <Faq />
        </PinnedSection>
      </main>
      {/* The shared combined Footer (Final CTA + footer) replaces FinalCta + SiteFooter. */}
      <Footer />
    </>
  );
}
