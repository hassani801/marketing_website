"use client";

import Link from "next/link";
import { BRAND, NAV_ITEMS } from "@/data/brand";
import { INSIGHT_ARTICLES } from "@/data/insights";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import { SectionContainer } from "@/components/ui/Typography";
import { useCookieConsent } from "@/components/providers/CookieConsentProvider";

const FOOTER_SERVICES = [
  { label: "eBay store management", href: "/services/ebay-store-management" },
  { label: "eBay account reinstatement", href: "/services/ebay-account-reinstatement" },
  { label: "eBay negative feedback removal", href: "/services/ebay-negative-feedback-removal" },
  { label: "eBay TDR removal", href: "/services/ebay-tdr-removal" },
  { label: "Google AdSense websites", href: "/services/google-adsense" },
  { label: "TikTok Shop management", href: "/services/tiktok-shop-management" },
  { label: "Etsy, YouTube and Vinted", href: "/services/upcoming-assets" },
];

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[18px] font-medium text-white">{title}</h3>
      <ul className="mt-5 space-y-3 text-[16px] text-white/65">{children}</ul>
    </div>
  );
}

export function SiteFooter() {
  const { openPreferencesModal } = useCookieConsent();
  const year = new Date().getFullYear();

  return (
    <footer data-surface="dark" className="bg-[#0E1B32] pt-20 pb-36 text-white sm:pt-24 lg:pb-12">
      <SectionContainer>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-[clamp(2.6rem,4.6vw,4.2rem)] text-white">
            <span className="display-sans block">Grow with confidence.</span>
            <span className="display-serif block text-[1.06em]">Capital meets capability.</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href="/contact" variant="primary-dark" size="lg">
              Start a conversation
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary-dark" size="lg" showArrow={false}>
              Explore our services
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:mt-20 lg:grid-cols-[1.2fr_1fr_1.4fr_1.2fr]">
          <Column title="Services">
            {FOOTER_SERVICES.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="transition-colors hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </Column>
          <Column title="Company">
            {NAV_ITEMS.filter((n) => n.href !== "/").map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </Column>
          <Column title="Insights">
            {INSIGHT_ARTICLES.slice(-4).map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className="transition-colors hover:text-white">
                  {a.title}
                </Link>
              </li>
            ))}
          </Column>
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-[18px] font-medium text-white">Contact</h3>
            <div className="mt-5 space-y-2 text-[17px]">
              <a href={BRAND.contact.emailHref} className="block font-medium text-white hover:text-[#2FBEA0]">
                {BRAND.contact.email}
              </a>
              <a href={BRAND.contact.phoneHref} className="block font-medium text-white hover:text-[#2FBEA0]">
                {BRAND.contact.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-white/60">{BRAND.legalName}</p>
            <p className="text-[15px] leading-relaxed text-white/60">{BRAND.tagline}</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-white/10 pt-8 text-[14px] text-white/55 lg:flex-row lg:items-center lg:gap-8">
          <BrandLogo surface="dark" className="!h-12" />
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <button type="button" onClick={openPreferencesModal} className="cursor-pointer hover:text-white">
              Cookie settings
            </button>
          </div>
          <span>© {year} {BRAND.legalName}</span>
        </div>
        <p className="mt-4 max-w-3xl text-[12px] leading-relaxed text-white/40">{BRAND.footer.disclaimer}</p>
      </SectionContainer>
    </footer>
  );
}
