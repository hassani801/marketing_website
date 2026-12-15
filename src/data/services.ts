import { contactHref } from "@/data/contact";

export type ServiceAvailability = "active" | "planned";

export interface ServicePillar {
  title: string;
  description: string;
}

export interface ServiceCategory {
  id: "ebay" | "adsense" | "tiktok" | "upcoming";
  /** Short name for menus and link lists. */
  navLabel: string;
  index: string;
  availability: ServiceAvailability;
  availabilityLabel: string;
  eyebrow: string;
  title: string;
  italicAccent: string;
  pageHref: string;
  highlights: string[];
  shortDescription: string;
  editorialLead: string;
  overview: string[];
  pillars: ServicePillar[];
  governanceNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "ebay",
    navLabel: "eBay store management",
    index: "01",
    availability: "active",
    availabilityLabel: "Active Service",
    eyebrow: "eBay Fully Managed Store Services",
    title: "eBay Store Management",
    italicAccent: "& Account Recovery",
    pageHref: "/services/ebay-store-management",
    highlights: [
      "Complete store handling and daily operations",
      "MC011 and MC999 reinstatement support",
      "Negative feedback and TDR removal requests",
      "Policy violation resolution",
    ],
    shortDescription:
      "Managed eBay store operations covering product research, listing optimization, pricing, inventory, orders and customer care, plus evidence-led MC011 and MC999 appeal support and seller account health reviews.",
    editorialLead:
      "Whether you need reliable day-to-day eBay store management or help understanding a restricted seller account, Crestora Digital brings structured operations, careful documentation and policy-aware support to the work.",
    overview: [
      "Crestora Digital can manage the operating routine behind an eBay store: product and market research, listing content and item specifics, pricing, inventory coordination, order follow-up, buyer messages, returns and performance reporting. The agreed scope is documented before work begins.",
      "For restricted or under-performing accounts, we review available notices, account records, supplier documents and seller metrics. Where appropriate, we help organize evidence and prepare policy-focused appeals or removal requests. eBay makes every enforcement and reinstatement decision; approval, removal, sales and profit are never guaranteed.",
    ],
    pillars: [
      {
        title: "Complete eBay Store Handling",
        description:
          "Product and competitor research, compliant listing titles and item specifics, supplier coordination, pricing, inventory checks, order follow-up and buyer communication managed through an agreed operating process.",
      },
      {
        title: "MC011 & MC999 Reinstatement Support",
        description:
          "A case-by-case review of restriction notices, supplier invoices, tracking records and account history, followed by an evidence-based appeal plan where appropriate.",
      },
      {
        title: "Negative Feedback & TDR Removal",
        description:
          "Eligibility reviews and policy-based removal requests where supported by the facts, alongside practical steps to reduce repeat buyer-experience and fulfillment issues.",
      },
      {
        title: "Policy Violations & Account Health",
        description:
          "Review of listing removals, VeRO notices and account warnings, with documentation support, corrective-action planning and ongoing seller performance monitoring.",
      },
    ],
    governanceNote:
      "eBay is a trademark of eBay Inc. Crestora Digital is independent and cannot guarantee reinstatement, removal, sales or profit outcomes.",
    ctaLabel: "Get an eBay Account Assessment",
    ctaHref: contactHref("eBay Store Management"),
  },
  {
    id: "adsense",
    navLabel: "Google AdSense websites",
    index: "02",
    availability: "active",
    availabilityLabel: "Active Service",
    eyebrow: "Website Monetization Services",
    title: "Google AdSense",
    italicAccent: "Website Monetization",
    pageHref: "/services/google-adsense",
    highlights: [
      "Niche research and website creation",
      "SEO and E-E-A-T content setup",
      "AdSense approval handling",
      "Ad optimization and revenue generation",
    ],
    shortDescription:
      "A complete publishing website service: niche and keyword research, website development, original SEO content, AdSense readiness preparation, ad management and performance reporting.",
    editorialLead:
      "We plan and build useful, content-led publishing websites, prepare them for Google AdSense review and support ongoing website and advertising operations after launch. The work is designed around reader value, technical quality and publisher policy awareness, not shortcuts or approval promises.",
    overview: [
      "You do not need an existing website. Depending on the agreed scope, we can handle niche validation, search intent and competitor research, domain planning, responsive website development, original editorial content, navigation and essential policy pages before preparing an AdSense application.",
      "After submission, we can support site maintenance, content operations, ad placement, policy monitoring and performance reporting. Google independently reviews applications and can approve or reject a site. Traffic, RPM and advertising revenue depend on many factors and are not guaranteed.",
    ],
    pillars: [
      {
        title: "Niche Research & Website Creation",
        description:
          "Audience and topic validation, search-intent mapping, competitor gap analysis, domain planning, responsive design, technical SEO foundations and Core Web Vitals improvements.",
      },
      {
        title: "SEO Content & E-E-A-T",
        description:
          "Original, useful articles planned around search intent, clear information architecture and editorial review, alongside Privacy Policy, Terms, Disclaimer, About and Contact pages.",
      },
      {
        title: "AdSense Approval Management",
        description:
          "A pre-submission site-readiness review, navigation and content checks, Search Console setup and indexing checks, plus application preparation and status follow-up.",
      },
      {
        title: "Ad Optimization & Revenue Reporting",
        description:
          "Ad placement reviews, site and policy monitoring, analytics checks, invalid-traffic awareness and clear periodic performance reports.",
      },
    ],
    governanceNote:
      "Google and Google AdSense are trademarks of Google LLC. Crestora Digital is independent and does not guarantee approval, traffic or income.",
    ctaLabel: "Start Your AdSense Website",
    ctaHref: contactHref("Google AdSense Website"),
  },
  {
    id: "tiktok",
    navLabel: "TikTok Shop management",
    index: "03",
    availability: "active",
    availabilityLabel: "Active Service",
    eyebrow: "TikTok Shop Services",
    title: "TikTok Shop",
    italicAccent: "Management",
    pageHref: "/services/tiktok-shop-management",
    highlights: [
      "Shop setup and seller account management",
      "Product research, sourcing and listing SEO",
      "Orders, shipping, tracking and returns",
      "Affiliate and creator collaboration",
    ],
    shortDescription:
      "TikTok Shop management from setup to daily operations: product research, optimized listings, inventory, order fulfillment, creator and affiliate coordination, and account health.",
    editorialLead:
      "Selling on TikTok Shop means running a store and a content channel at the same time. We take care of the store side every day and coordinate the creators who bring it attention.",
    overview: [
      "We can open and configure a new shop or take over an existing one. Product research, sourcing, listing content, pricing, stock, orders, tracking, buyer messages and returns follow one agreed routine.",
      "Alongside it, we organize affiliate offers and creator outreach, watch shop health and policy notices, and report on sales and performance. TikTok Shop availability and rules differ by country, so we check your market before we agree a scope.",
    ],
    pillars: [
      {
        title: "Shop Setup & Account Management",
        description:
          "Seller registration support, shop configuration, shipping and return settings, and ongoing management of the seller account.",
      },
      {
        title: "Products, Listings & SEO",
        description:
          "Product research and sourcing, clear titles and descriptions, the right categories and attributes, pricing and inventory control.",
      },
      {
        title: "Orders, Shipping & Support",
        description:
          "Order processing, supplier coordination, shipping and tracking follow-up, buyer messages, returns and refunds.",
      },
      {
        title: "Affiliates, Creators & Promotion",
        description:
          "Affiliate offers, creator outreach and sample coordination, and product promotion that stays within platform rules.",
      },
    ],
    governanceNote:
      "TikTok and TikTok Shop are trademarks of their respective owner. Crestora Digital is independent and does not guarantee shop approval, views, sales or profit.",
    ctaLabel: "Plan Your TikTok Shop",
    ctaHref: contactHref("TikTok Shop Management"),
  },
  {
    id: "upcoming",
    navLabel: "Etsy, YouTube and Vinted",
    index: "04",
    availability: "planned",
    availabilityLabel: "Coming Soon",
    eyebrow: "Upcoming Services: Not Yet Available",
    title: "Etsy, YouTube",
    italicAccent: "& Vinted",
    pageHref: "/services/upcoming-assets",
    highlights: [
      "Etsy store management",
      "YouTube automation",
      "Vinted store operations (UK and Europe)",
    ],
    shortDescription:
      "Etsy store management, YouTube automation and Vinted store operations are next. Register your interest and we will contact you when a service opens.",
    editorialLead:
      "We are preparing the operating routines and compliance checks for three more platforms before we take on clients.",
    overview: [
      "Our active services today are eBay store management, Google AdSense websites and TikTok Shop management.",
      "The three services below are not open for onboarding yet. Registering your interest is free and puts you on the list for updates.",
    ],
    pillars: [
      {
        title: "Etsy Store Management",
        description:
          "Handmade, print-on-demand and digital product shops with listing SEO, order routing, Etsy Ads and shop health.",
      },
      {
        title: "YouTube Automation",
        description:
          "Channel strategy, scripts, voiceover, editing, thumbnails, scheduling and monetization guidance.",
      },
      {
        title: "Vinted Store Operations",
        description:
          "Resale inventory, listing optimization and customer handling across European and UK marketplaces.",
      },
    ],
    governanceNote: "Upcoming services are planned and not currently available. No launch dates have been announced.",
    ctaLabel: "Register Interest",
    ctaHref: contactHref("Upcoming Services"),
  },
];
