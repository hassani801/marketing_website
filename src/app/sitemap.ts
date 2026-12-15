import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { SERVICE_PAGES } from "@/data/service-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/services`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/insights`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = INSIGHT_ARTICLES.map(
    (article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_PAGES.map((page) => ({
    url: `${baseUrl}/services/${page.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
