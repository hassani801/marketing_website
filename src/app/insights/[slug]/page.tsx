import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInsightBySlug, INSIGHT_ARTICLES } from "@/data/insights";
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

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [{ url: article.cover, width: 1600, height: 900, alt: article.title }],
    },
  };
}

export default async function InsightArticlePage({
  params,
}: InsightArticlePageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = INSIGHT_ARTICLES.filter(
    (item) => item.slug !== article.slug
  );

  return (
    <ArticleTemplate article={article} relatedArticles={relatedArticles} />
  );
}
