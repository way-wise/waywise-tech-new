import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { PinnedSection } from "@/components/motion/PinnedSection";
import { IndustriesTrust } from "@/components/sections/IndustriesTrust";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioProjects } from "@/components/portfolio/PortfolioProjects";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { Faq } from "@/components/sections/Faq";
import {
  ourWorkCategories,
  ourWorkCategoryBySlug,
  ourWorkCategoryRoutes,
} from "@/lib/content/our-work-categories";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ourWorkCategories.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = ourWorkCategoryBySlug.get(slug);
  if (!category) return {};

  return {
    title: category.metadata.title,
    description: category.metadata.description,
  };
}

async function OurWorkCategoryContent({ params }: PageProps) {
  const { slug } = await params;
  const category = ourWorkCategoryBySlug.get(slug);
  if (!category) notFound();

  const processIdPrefix = `our-work-${category.slug}-process`;

  return (
    <>
      <SiteHeader showBanner={false} variant="floating" />
      <main>
        <PinnedSection>
          <PortfolioHero content={category.hero} />
          <ClientLogos height="compact" />
        </PinnedSection>
        <PinnedSection hold="30svh">
          <PortfolioProjects
            content={category.projectsSection}
            activeCategory={category.category}
            categoryRoutes={ourWorkCategoryRoutes}
          />
        </PinnedSection>
        <PinnedSection hold="70svh" limitCoverTo={`#${processIdPrefix}`}>
          <IndustriesTrust
            content={category.trustSection?.header}
            stats={category.trustSection?.stats}
          />
        </PinnedSection>
        <PinnedSection hold="30svh">
          <WorkProcess
            idPrefix={processIdPrefix}
            content={category.workProcess}
          />
        </PinnedSection>
        <PinnedSection
          limitCoverTo={`main:has(#${processIdPrefix}) + footer`}
          hold="30svh"
        >
          <Faq content={category.faq} />
        </PinnedSection>
      </main>
      <Footer />
    </>
  );
}

export default function OurWorkCategoryPage({ params }: PageProps) {
  return (
    <Suspense fallback={null}>
      <OurWorkCategoryContent params={params} />
    </Suspense>
  );
}
