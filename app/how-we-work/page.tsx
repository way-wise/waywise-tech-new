import type { Metadata } from "next";
import { EngagementModels } from "@/components/how-we-work/EngagementModels";
import { HowWeWorkHero } from "@/components/how-we-work/HowWeWorkHero";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { WhyChooseUs } from "@/components/service-details/WhyChooseUs";
import {
  howWeWorkMetadata,
  howWeWorkProcess,
  howWeWorkWhyItWorks,
} from "@/lib/content/how-we-work";

export const metadata: Metadata = howWeWorkMetadata;

export default function HowWeWorkPage() {
  return (
    <>
      <SiteHeader showBanner={false} variant="floating" />
      <main data-page="how-we-work">
        <PinnedSection>
          <HowWeWorkHero />
          <ClientLogos height="compact" />
        </PinnedSection>
        <PinnedSection hold="30svh">
          <WorkProcess content={howWeWorkProcess} />
        </PinnedSection>
        <PinnedSection hold="30svh">
          <WhyChooseUs {...howWeWorkWhyItWorks} accentOnNewLine />
        </PinnedSection>
        <PinnedSection hold="30svh">
          <EngagementModels />
        </PinnedSection>
      </main>
      <Footer />
    </>
  );
}
