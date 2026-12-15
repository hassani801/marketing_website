# Crestora Digital Pvt Ltd — Website

Production-quality corporate & editorial website for **Crestora Digital Pvt Ltd** (*"Connecting Capital with Capability."*), built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lenis smooth scrolling, and Lucide React.

---

## Quick Start

### Prerequisites
- Node.js `>= 20` (verified on Node `24.13.1`)
- npm `>= 10`

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Assurance & Production Build

```bash
# TypeScript static type check
npx tsc --noEmit

# ESLint check
npm run lint

# Production build
npm run build

# Run production server locally
npm run start
```

---

## Logo

`public/brand/crestora-logo-original.jpg` is the supplied artwork. The transparent PNGs next to it are cut from that file. On the `-on-dark` versions the navy parts are white so they stay readable. To replace them, keep the file names, or change the paths in `src/data/brand.ts`.

## Content

| What | File |
| --- | --- |
| Service pages (text, FAQ, meta title and description) | `src/data/service-pages.ts` |
| Articles | `src/data/insights.ts` |
| Contact form topics and follow-up questions | `src/data/contact.ts` |
| Names and icons on the 3D blocks | `src/data/service-blocks.ts` |
| Phone, email, company name | `src/data/brand.ts` |

## Environment variables

| Name | Purpose |
| --- | --- |
| `CONTACT_WEBHOOK_URL` | Receives every inquiry as a JSON POST. Without it the form does not confirm an inquiry and offers WhatsApp and email instead. |
| `NEXT_PUBLIC_SITE_URL` | Live domain, used for canonical links, the sitemap and social previews. Defaults to `https://crestoradigital.com`. |

---

## Video Asset Replacement Guide

All cinematic background and editorial video placements use the reusable `<VideoPlaceholder />` component (`src/components/media/VideoPlaceholder.tsx`) driven by the typed registry in `src/data/videos.ts`.

No stock videos or empty black rectangles are used. In development mode, each placeholder renders an animated Crestora navy/teal architectural visual composition along with a metadata badge showing its `VIDEO_ID`, aspect ratio, and target file path.

### Canonical `VIDEO_ID` Placements

| `VIDEO_ID` | Page & Section | Aspect Ratio | Target File Path |
| --- | --- | --- | --- |
| `HOME_HERO_VIDEO` | Home — Hero (Desktop) | `16:9` | `public/videos/home-hero-desktop.mp4` |
| `HOME_HERO_VIDEO_MOBILE` | Home — Hero (Mobile Portrait) | `9:16` | `public/videos/home-hero-mobile.mp4` |
| `HOME_APPROACH_ZOOM_VIDEO` | Home — Digital Asset Management Approach | `16:9` | `public/videos/home-approach-zoom.mp4` |
| `HOME_EBAY_COMMERCE_VIDEO` | Home — Operational Scope (eBay Commerce) | `4:5` | `public/videos/home-ebay-commerce.mp4` |
| `HOME_ADSENSE_PUBLISHING_VIDEO` | Home — Operational Scope (Google AdSense Publishing) | `4:5` | `public/videos/home-adsense-publishing.mp4` |
| `ABOUT_HERO_VIDEO` | About — Editorial Hero | `16:9` | `public/videos/about-hero.mp4` |
| `SERVICES_HERO_VIDEO` | Services — Editorial Hero | `16:9` | `public/videos/services-hero.mp4` |

### How to Activate Generated Google Flow / Veo Videos

1. Generate each video using the prompts documented in `VIDEO_ASSET_PLAN.md`.
2. Export optimized `.mp4` (H.264, muted, web-ready) files using the exact filenames above inside `public/videos/`.
3. Open `src/data/videos.ts` and change that entry's `status` from `"placeholder"` to `"ready"` (optionally adding `posterSrc`).
4. `<VideoPlaceholder />` will immediately render native looping `<video autoPlay muted loop playsInline>` playback while preserving overlays, aspect ratios, pause controls, and `prefers-reduced-motion` support.

---

## Pages & Routes

| Route | Description |
| --- | --- |
| `/` | Home — Full-bleed cinematic hero, scroll-scrubbed manifesto, What We Do, Core Services horizontal scroll-snap slider, Scroll-to-Zoom Approach showcase, Operational Scope 4:5 cards, Why Crestora Digital, 4-step Process scrollytelling, Dedicated Handling & Reporting break, Insights preview, FAQ & Pathways, and Footer |
| `/about` | About — Editorial hero (`ABOUT_HERO_VIDEO`), Company Introduction, Mission, 5 Core Values, Approach, Dedicated Handling & Reporting, CTA |
| `/services` | Services — Editorial hero (`SERVICES_HERO_VIDEO`), Category A (`#ebay`), Category B (`#adsense`), Category C (`#upcoming` clearly marked as planned future expansion) |
| `/insights` | Insights — Filterable editorial journal index |
| `/insights/[slug]` | Dynamic statically generated essay pages for all 4 core articles (`ebay-wholesale-vs-dropshipping`, `digital-asset-management-fundamentals`, `building-sustainable-digital-businesses`, `understanding-online-business-operations`) |
| `/contact` | Contact — Official Crestora Digital Pvt Ltd contact channels (`+92 306 0935544`, `crestoradigital12@gmail.com`) and validated inquiry form |
| `/api/contact` | POST route handler performing server-side validation, honeypot spam check, and optional webhook forwarding |

### Optional Environment Variables

```bash
# Optional: Public site URL for sitemap.xml generation
NEXT_PUBLIC_SITE_URL=https://crestoradigital.com

# Optional: Server-side webhook URL to forward validated contact form submissions
CONTACT_WEBHOOK_URL=
```

---

## Project Folder Structure

```text
├── public/
│   ├── brand/                 # Drop official Crestora Digital logo files here
│   └── videos/                # Drop generated Google Flow MP4 files here
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── api/contact/route.ts
│   │   ├── contact/page.tsx
│   │   ├── insights/
│   │   │   ├── [slug]/page.tsx
│   │   │   └── page.tsx
│   │   ├── services/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── brand/             # BrandLogo placeholder / supplied switcher
│   │   ├── contact/           # ContactForm
│   │   ├── home/              # All homepage sections
│   │   ├── insights/          # InsightsIndexClient, ArticleTemplate, ArticlePatternThumb
│   │   ├── layout/            # SiteHeader (with adaptive surface + drawer), SiteFooter
│   │   ├── media/             # VideoPlaceholder
│   │   ├── motion/            # Reveal, SplitTextReveal, ScrollScrubText, ParallaxFrame
│   │   ├── providers/         # SmoothScrollProvider, CookieConsentProvider
│   │   └── ui/                # ButtonLink, ActionButton, Eyebrow, TenDotRule, SectionContainer
│   ├── data/                  # Structured business, service, video, and editorial content
│   └── lib/                   # Shared utilities and contact form validation
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```
