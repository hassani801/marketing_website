import type { Metadata } from "next";
import { BRAND } from "@/data/brand";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://crestoradigital.com";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: `${BRAND.name}: ${BRAND.tagline}` };

/**
 * Complete metadata for one page. Next.js replaces nested fields such as
 * openGraph instead of merging them, so every page has to supply all of them.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  image = OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title as is, without the "| Crestora Digital" suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  image?: { url: string; width?: number; height?: number; alt: string };
}): Metadata {
  const social = absoluteTitle ? title : `${title} | ${BRAND.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: social, description, url: path, type, siteName: BRAND.name, locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title: social, description, images: [image.url] },
  };
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqLd(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
