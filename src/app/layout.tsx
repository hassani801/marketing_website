import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { BRAND } from "@/data/brand";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CookieConsentProvider } from "@/components/providers/CookieConsentProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { IntroProvider } from "@/components/intro/IntroLoader";
import { ORGANIZATION_ID, pageMetadata, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Cursor3D } from "@/components/cursor/Cursor3D";
import "./globals.css";

// Self-hosted (both SIL Open Font License), so a build never depends on Google Fonts.
const figtree = localFont({
  src: "./fonts/figtree-latin-var.woff2",
  weight: "300 900",
  variable: "--font-figtree",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-latin-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const HOME_TITLE = `eBay, TikTok Shop & AdSense Management | ${BRAND.name}`;

export const metadata: Metadata = {
  ...pageMetadata({ title: HOME_TITLE, description: BRAND.shortDescription, path: "/", absoluteTitle: true }),
  // each page sets its own canonical
  alternates: undefined,
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s | ${BRAND.name}` },
  applicationName: BRAND.name,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export const viewport: Viewport = {
  themeColor: "#0E1B32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-white text-[#0E1B32] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[4px] focus:bg-[#2FBEA0] focus:px-4 focus:py-2.5 focus:text-xs focus:font-bold focus:text-[#0E1B32]"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": ORGANIZATION_ID,
              logo: `${SITE_URL}/brand/crestora-logo-original.jpg`,
              name: BRAND.name,
              alternateName: BRAND.legalName,
              legalName: BRAND.legalName,
              slogan: BRAND.tagline,
              description: BRAND.shortDescription,
              url: SITE_URL,
              email: BRAND.contact.email,
              telephone: BRAND.contact.phoneDisplay,
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "customer inquiries",
                  telephone: BRAND.contact.phoneDisplay,
                  email: BRAND.contact.email,
                  availableLanguage: ["English"],
                },
              ],
            }}
          />
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: BRAND.name,
              url: SITE_URL,
              inLanguage: "en",
              publisher: { "@id": ORGANIZATION_ID },
            }}
          />
          <IntroProvider>
            <CookieConsentProvider>
              <SiteHeader />
              <main id="main-content" className="min-h-screen">
                {children}
              </main>
              <SiteFooter />
            </CookieConsentProvider>
          </IntroProvider>
        </SmoothScrollProvider>
        <Cursor3D />
        <noscript>
          <style>{`.site-intro{display:none}.intro-logo{opacity:1!important}.intro-gate{visibility:visible!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
