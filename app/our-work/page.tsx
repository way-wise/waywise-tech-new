import type { Metadata } from "next";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { IndustriesTrust } from "@/components/sections/IndustriesTrust";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioProjects } from "@/components/portfolio/PortfolioProjects";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { Faq } from "@/components/sections/Faq";
import { ourWorkCategoryRoutes } from "@/lib/content/our-work-categories";

export const metadata: Metadata = {
  title: "Our Portfolio | Way-Wise Tech",
  description:
    "We create intuitive, user-focused designs that turn ideas into beautiful digital products and make every interaction simple and engaging.",
};

/*
  The Our Portfolio page, at the Navbar's "Our Work" item. The Hero and Client Logo strip (from
  "our protfolio.png") form one combined section. Then the project grid (PortfolioProjects), then shared sections, reused exactly with their
  existing data and animations: the Industries trust section, Our Work Process and the FAQ, then
  the shared Footer. The project showcase (PortfolioShowcase), Recent Projects and the testimonial carousel were
  removed from this page by the owner on 2026-11-29.
*/
export default function OurPortfolioPage() {
  return (
    <>
      {/* The shared floating Homepage Navbar. */}
      <SiteHeader showBanner={false} variant="floating" />
      <main>
        {/* Hero + Client Logo strip, one combined section, pinned as one unit. */}
        <PinnedSection>
          <PortfolioHero />
          {/* The Homepage's 100px strip: Hero (842) + strip fill the 1920x942 frame. */}
          <ClientLogos height="compact" />
        </PinnedSection>
        {/* The project grid (owner, 2026-11-29), held while the trust section rises over it. */}
        <PinnedSection hold="30svh">
          <PortfolioProjects categoryRoutes={ourWorkCategoryRoutes} />
        </PinnedSection>
        {/*
          As on the Industries page: held for an extra 70svh so its stats finish rolling. Capped at
          the next section's height, so the pin never adds empty scrolling at the end on tall
          screens. That section's ids are this page's own (idPrefix), so the selector is unique.
        */}
        <PinnedSection
          hold="70svh"
          limitCoverTo="#our-work-process"
        >
          <IndustriesTrust />
        </PinnedSection>
        {/*
          The Homepage's Our Work Process section (owner, 2026-11-29: in place of Our Process here),
          with its own ids. After a 30svh rest it holds while the FAQ rises over it.
        */}
        <PinnedSection hold="30svh">
          <WorkProcess idPrefix="our-work-process" />
        </PinnedSection>
        {/*
          The shared FAQ (owner, 2026-11-29), as on /services and /contact. The last section: after a
          30svh rest it holds while the Footer rises over it, capped at this page's Footer so the pin
          never adds empty scrolling.
        */}
        <PinnedSection limitCoverTo="main:has(#our-work-process) + footer" hold="30svh">
          <Faq />
        </PinnedSection>
      </main>
      {/* The shared Footer (Final CTA + footer), as on the Homepage. */}
      <Footer />
    </>
  );
}
