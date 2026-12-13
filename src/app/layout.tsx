import type { Metadata, Viewport } from "next";
import { Figtree, Instrument_Serif } from "next/font/google";
import { BRAND } from "@/data/brand";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CookieConsentProvider } from "@/components/providers/CookieConsentProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { IntroProvider } from "@/components/intro/IntroLoader";
import { Cursor3D } from "@/components/cursor/Cursor3D";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://crestoradigital.com"
  ),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.shortDescription,
  applicationName: BRAND.name,
  keywords: [
    "Crestora Digital",
    "Crestora Digital Pvt Ltd",
    "Digital Asset Management",
    "eBay Store Management",
    "Google AdSense Asset Management",
    "Digital Commerce Operations",
    "Connecting Capital with Capability",
  ],
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.shortDescription,
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${BRAND.name} — ${BRAND.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.shortDescription,
    images: ["/og-image.jpg"],
  },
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
