import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetails } from "@/components/blog-details/BlogDetails";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { blogDetails } from "@/lib/content/blog-details";
import { insightsArticles } from "@/lib/content/insights";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return insightsArticles
    .filter((article) => article.slug !== blogDetails.slug)
    .map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = insightsArticles.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} | Way-Wise Tech`,
    description: article.excerpt,
  };
}

async function InsightsArticleContent({ params }: PageProps) {
  const { slug } = await params;
  const article = insightsArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  return <BlogDetails article={article} />;
}

export default function InsightsArticlePage({ params }: PageProps) {
  return (
    <>
      <SiteHeader showBanner={false} variant="floating" />
      <main className="pt-20 xl:pt-[100px]">
        <Suspense fallback={null}>
          <InsightsArticleContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
