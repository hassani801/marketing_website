import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInsightBySlug, INSIGHT_ARTICLES } from "@/data/insights";
import { SERVICE_PAGES } from "@/data/service-pages";
import { breadcrumbLd, ORGANIZATION_ID, pageMetadata, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleTemplate } from "@/components/insights/ArticleTemplate";

interface InsightArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: InsightArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    image: { url: article.cover, alt: article.title },
  });
}

export default async function InsightArticlePage({
  params,
}: InsightArticlePageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  // Same topic first, then the rest.
  const others = INSIGHT_ARTICLES.filter((item) => item.slug !== article.slug);
  const relatedArticles = [
    ...others.filter((item) => item.category === article.category),
    ...others.filter((item) => item.category !== article.category),
  ];
  const relatedServices = SERVICE_PAGES.filter((page) => page.articles.includes(article.slug));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          image: `${SITE_URL}${article.cover}`,
          mainEntityOfPage: `${SITE_URL}/insights/${article.slug}`,
          author: { "@id": ORGANIZATION_ID },
          publisher: { "@id": ORGANIZATION_ID },
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
      <ArticleTemplate article={article} relatedArticles={relatedArticles} relatedServices={relatedServices} />
    </>
  );
}
