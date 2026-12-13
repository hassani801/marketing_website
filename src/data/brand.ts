export interface NavItem {
  label: string;
  href: string;
  eyebrow: string;
  summary: string;
}

export interface CoreValue {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const BRAND = {
  legalName: "Crestora Digital Pvt Ltd",
  name: "Crestora Digital",
  tagline: "Connecting Capital with Capability.",
  shortDescription:
    "Crestora Digital builds and manages digital assets with dedicated handling, transparent reporting, and a focus on sustainable business growth.",
  contact: {
    phoneDisplay: "+92 313 5331343",
    phoneHref: "tel:+923135331343",
    email: "crestoradigital12@gmail.com",
    emailHref: "mailto:crestoradigital12@gmail.com",
  },
  footer: {
    headlineLead: "Grow with Confidence.",
    headlineAccent: "Let's Build Sustainable Digital Businesses Together.",
    disclaimer:
      "eBay and Google are trademarks of their respective owners. Crestora Digital operates independently and is not affiliated with, endorsed by, or an official partner of eBay Inc. or Google LLC.",
  },
  logo: {
    /**
     * IMPORTANT LOGO RULE:
     * Keep status as "placeholder" until the official supplied Crestora Digital
     * logo files are placed in /public/brand/crestora-logo-on-light.png and
     * /public/brand/crestora-logo-on-dark.png. Once supplied, change status to "supplied".
     */
    status: "placeholder" as "placeholder" | "supplied",
    lightSrc: "/brand/crestora-logo-on-light.png",
    darkSrc: "/brand/crestora-logo-on-dark.png",
    width: 176,
    height: 36,
    alt: "Crestora Digital logo",
  },
  colors: {
    primaryNavy: "#1B3052",
    darkNavy: "#0E1B32",
    teal: "#1A9D8D",
    brightTeal: "#2FBEA0",
    white: "#FFFFFF",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    eyebrow: "01 — Overview",
    summary: "Digital asset management built around operational discipline.",
  },
  {
    label: "About",
    href: "/about",
    eyebrow: "02 — Company",
    summary: "Our mission, core values, and dedicated stewardship model.",
  },
  {
    label: "Services",
    href: "/services",
    eyebrow: "03 — Capabilities",
    summary: "eBay store management, Google AdSense, and planned categories.",
  },
  {
    label: "Insights",
    href: "/insights",
    eyebrow: "04 — Editorial",
    summary: "Practical perspectives on digital commerce and asset operations.",
  },
  {
    label: "Contact",
    href: "/contact",
    eyebrow: "05 — Inquiries",
    summary: "Direct conversation with Crestora Digital Pvt Ltd.",
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: "growth",
    index: "01",
    title: "Profit & Sales Growth",
    summary:
      "Every operational decision is anchored to healthy unit economics and durable commercial momentum.",
    detail:
      "We focus on structured catalog discipline, conversion fundamentals, and steady operational refinement rather than short-lived spikes.",
  },
  {
    id: "trust",
    index: "02",
    title: "Trust & Clarity",
    summary:
      "Plain-spoken communication, realistic expectations, and zero exaggerated projections.",
    detail:
      "Digital businesses require clear governance and honest dialogue about risks, timelines, and operational realities.",
  },
  {
    id: "handling",
    index: "03",
    title: "Dedicated Handling",
    summary:
      "Focused day-to-day execution across store management, publishing workflows, and account compliance.",
    detail:
      "Each digital asset receives consistent operational oversight so standards do not slip between strategy and execution.",
  },
  {
    id: "reporting",
    index: "04",
    title: "Clear Reporting",
    summary:
      "Structured visibility into operational activity, store health, and publishing performance.",
    detail:
      "Clients receive understandable periodic summaries that connect daily actions to broader business health.",
  },
  {
    id: "time",
    index: "05",
    title: "Time Saved for the Client",
    summary:
      "Structured management that frees capital owners from day-to-day operational friction.",
    detail:
      "By absorbing routine workflows, compliance checks, and coordination, we enable owners to stay informed without micromanaging operations.",
  },
];
