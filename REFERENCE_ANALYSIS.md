# Reference Website Analysis — `https://www.ad.boutique/`

## 1. Executive Summary & Inspection Methodology

This document records the structural, visual, typographic, responsive, and motion architecture of the reference site [`https://www.ad.boutique/`](https://www.ad.boutique/) as directly inspected across desktop (`1440×900`, `1280×800`), tablet (`768×1024`), and mobile (`390×844`, `360×800`) viewports, together with the architectural translation plan for **Crestora Digital Pvt Ltd**.

### Why Clean-Room Inspection Over Automated Cloning
During technical due diligence, third-party scraping and cloning repositories were evaluated and explicitly excluded from implementation:
- **`ogabrielalonso/website-cloner`** is distributed under the **PolyForm Noncommercial License 1.0.0**, making it legally unsuitable for commercial client production builds.
- **`keiailab/webEmbedding`** functions as a Playwright/HAR asset-capture utility that dumps raw third-party markup and assets rather than producing maintainable, original engineering.

Instead, the reference was audited via direct browser and Playwright inspection to extract verified measurements (layout geometry, breakpoint tokens, typography scale, scroll choreography, and UX patterns). All code for Crestora Digital is engineered cleanly from scratch in Next.js App Router, ensuring full commercial IP safety, accessibility compliance, and zero third-party asset leakage.

---

## 2. Reference Technical & Motion Stack

| Layer | Reference Implementation (`ad.boutique`) | Key Behavioral Characteristic |
| :--- | :--- | :--- |
| **Framework** | Next.js App Router | Modular server/client split, route-level transitions, shared chrome |
| **Scroll Engine** | **Lenis** smooth scroll | Inertial desktop smoothing synchronized with GSAP ticker; disabled cleanly on native touch/reduced-motion |
| **Animation Engine** | **GSAP + ScrollTrigger** | Scrubbed typography reveals, pinned zoom transitions, sticky process scrollytelling |
| **Horizontal Rails** | Native CSS `scroll-snap-type: x mandatory` | Zero-JS-jank touch/trackpad swiping paired with prev/next buttons and progress indicators |
| **Media Delivery** | Dual-aspect lazy `<video>` (`desktop` wide + `mobile` portrait) | Aspect-matched hero loops (`/media/hero/havenstone-weit.mp4` desktop, `/media/hero/flow/havenstone.mp4` mobile) with dark legibility scrims |

---

## 3. Global Chrome & System Overlays

### 3.1 Adaptive Header & Bottom-Docked Navigation Drawer
- **Geometry:** `72px` height on desktop (`64px` horizontal gutters); `64px` height on mobile (`24px` horizontal gutters).
- **Surface Polarity Flip:** Launches transparent over the full-bleed hero video with light ink (`#FFFFFF`), then automatically flips between dark-on-light (`#101010` on `#FFFFFF`/`#F4F3EB`) and light-on-dark (`#FFFFFF` on `#101010`) depending on the active section beneath the header.
- **Scroll-Revealed CTA:** Primary action pill/button remains unobtrusive at top-of-page and smoothly reveals once the user scrolls past the hero threshold.
- **Bottom-Docked Dark Drawer (`.v5m`):** Opening the menu summons a high-contrast dark navigation drawer anchored to the bottom viewport edge, featuring primary route links, expandable submenu drill-down views, and a horizontal strip of visual preview cards on desktop (collapsing cleanly to stacked navigation on mobile).

### 3.2 Intro Preloader (`#adb-ld.adb-intro`)
- Full-viewport dark intro veil displaying a giant tabular percentage counter (`0%` → `100%`), a razor-thin `1px` bottom progress bar, and a synchronized wordmark reveal slide before unveiling the hero canvas.
- **Adaptation Note for Crestora Digital:** Retain the minimal architectural cadence while honoring `prefers-reduced-motion: reduce` and once-per-session persistence so returning visitors are never delayed.

### 3.3 Cookie Consent Banner & Preferences Modal (`.adb-consent.adb-ink`)
- **Desktop Placement:** Floating dark card (`380×112px`) anchored bottom-right (`z-index` above content, non-blocking to hero reading).
- **Mobile Placement:** Full-width top-anchored banner positioned at `y: 64px` directly beneath the mobile header.
- **Preferences Modal:** Expandable dark modal allowing granular toggle of Essential, Analytics, and Marketing categories, plus a persistent Footer link to reopen consent settings at any time.

---

## 4. Complete Homepage Anatomy (18 Sections + Footer)

At the `1440×900` desktop reference viewport, the homepage spans **`23,306px`** across **18 structured content sections**, followed by a **`634px`** dark ink footer (**`23,940px`** total document height).

| # | Section Name | Desktop Height (`1440px`) | Surface Polarity | Signature Layout & Interaction Pattern | Crestora Digital Adaptation Strategy |
| :-: | :--- | :---: | :--- | :--- | :--- |
| **01** | **Cinematic Hero** | `100vh` (`900px`) | Dark (Video) | Full-bleed dual-aspect lazy video with bottom/left dark scrim; massive H1 (`77.85px–100.85px`) mixing geometric sans bold + editorial serif italic | **Adopt & Rebrand:** Full-bleed deep-navy/teal cinematography (`HOME_HERO_VIDEO` / `HOME_HERO_VIDEO_MOBILE`), Inter ExtraBold + Instrument Serif italic *"with Capability."* |
| **02** | **Dark Thesis Scroll-Scrub** | `848px` | Dark Ink | High-impact thesis statement whose words/lines progressively illuminate from muted to full white as the user scrolls | **Adopt:** Scroll-scrubbed thesis introducing Crestora Digital's disciplined digital asset stewardship |
| **03** | **Experience KPIs + 10-Dot Indicators** | `1,120px` | Light / Paper | Editorial pillars paired with minimalist 10-dot progress/index indicators | **Reframe (Zero Fabricated Stats):** Replace agency KPI claims with verifiable **Core Operating Principles / Capability Pillars** using architectural 10-dot visual indicators |
| **04** | **Client Logo Ribbon** | `440px` | Light | Multi-row marquee displaying 96 client logos | **Omit Fabricated Logos:** Crestora Digital prohibits invented client lists; replace with a clean **Platform & Ecosystem Focus** typographic strip (`eBay` and `Google` strictly in plain text — zero unofficial logos) |
| **05** | **Services Horizontal Slider** | `816px` | Warm Paper | Native `scroll-snap-type: x mandatory` horizontal rail of 7 cards (`348px` desktop / `294px` mobile) with arrow controls | **Adopt:** Horizontal snap rail covering Crestora's core digital asset management capabilities (eBay commerce operations, Google AdSense digital publishing, capital allocation, governance, risk controls, performance operations) |
| **06** | **Pinned Scroll-to-Zoom Case Study** | `2,160px` | Transition (Light → Dark) | GSAP ScrollTrigger pinned viewport where a framed media canvas smoothly scales from inset card to full-bleed cinematic showcase | **Adopt:** Pinned scroll-to-zoom showcase featuring `HOME_APPROACH_ZOOM_VIDEO` presenting Crestora's Digital Asset Management Approach (no fabricated client case study) |
| **07** | **Industries Staggered Portrait Grid** | `1,871px` | Light | Asymmetric two-column staggered grid of `4:5` portrait cards that play subtle ambient video loops on hover | **Adopt:** Staggered `4:5` portrait showcase for Crestora's two core operational verticals: **eBay Store Management** (`HOME_EBAY_COMMERCE_VIDEO`) and **Google AdSense Digital Publishing** (`HOME_ADSENSE_PUBLISHING_VIDEO`) |
| **08** | **KPI Before / After Comparison** | `1,172px` | Warm Paper | Side-by-side structural comparison table contrasting fragmented vs. structured operating models | **Reframe (No Unverified Numbers):** Contrast *Unstructured Digital Operations* vs. *Crestora Managed Stewardship* qualitatively (governance, compliance, operational continuity) without invented revenue or Seller Hub metrics |
| **09** | **5 Performance Levers (Swiss 2-Col Split)** | `1,029px` | Light | Classic Swiss 2-column split: sticky/anchored left editorial heading with 5 numbered hairline-divided rows on the right | **Adopt:** 5 Operational Governance & Value-Creation Levers in strict Swiss 2-column layout |
| **10** | **Video Testimonial (1:1 Square)** | `747px` | Warm Paper | 1:1 square video portrait paired with pull quote | **Omit Fabricated Testimonial:** Strictly disallowed by Crestora brand rules; fold editorial leadership philosophy into the Operating Thesis / Process narrative instead |
| **11** | **4-Step Process Scrollytelling** | `3,219px` | Light | Sticky left-hand geometric SVG diagram paired with 4 scrolling right-hand narrative stages (`01`–`04`) using tabular numerals | **Adopt:** 4-Step Capital & Operational Lifecycle (`01 Assessment & Alignment` → `02 Infrastructure & Compliance` → `03 Active Execution` → `04 Stewardship & Reporting`) with custom SVG schematics |
| **12** | **Dark Ink Live-Dashboard Break** | `854px` | Dark Ink | High-contrast full-bleed dark visual break showcasing operational clarity and monitoring architecture | **Adopt:** Deep Navy (`#0E1B32`) governance & operational oversight break showcasing structural discipline (conceptual schematic, never fake Seller Hub figures) |
| **13** | **Team Collage (Grayscale → Color Hover)** | `1,309px` | Light | Editorial photo collage shifting from monochrome to color on hover | **Omit Fabricated Team:** Crestora rules prohibit invented staff portraits or biographies; replaced by an editorial **Organizational Ethos & Stewardship Standards** band |
| **14** | **Free Audit 3D Report + Interactive Quiz** | `935px` | Warm Paper | Interactive qualification micro-flow paired with architectural presentation card | **Reframe:** Clean **Partnership Readiness / Scope Inquiry** interactive selector routing directly to the Contact inquiry flow |
| **15** | **Pricing / Engagement Models** | `1,591px` | Light | Structured multi-column comparison of engagement structures | **Reframe:** **Engagement & Mandate Structures** (Capital Partnership, Managed Commerce Operations, Managed Publishing Assets) without invented currency price tags |
| **16** | **Journal / Insights 3-Card Row** | `981px` | Warm Paper | 3-column editorial article cards with crisp typography, category metadata, and reading time | **Adopt:** Editorial Perspectives & Governance Briefs on digital asset stewardship, eBay operations discipline, and AdSense publishing sustainability |
| **17** | **Three-Ways Sibling-Dimming CTA Band** | `905px` | Light | 3 large typographic action rows where hovering one row smoothly dims its siblings (`opacity: 0.28`) to spotlight the focused path | **Adopt:** Direct engagement pathways (Phone `+92 313 5331343`, Email `crestoradigital12@gmail.com`, Direct Consultation Form) — strictly no WhatsApp or social links |
| **18** | **Filterable FAQ Accordion** | `1,777px` | Warm Paper | Category filter pills + smooth hairline accordion items answering strategic, operational, and compliance questions | **Adopt:** Filterable FAQ covering Mandate Structure, eBay Operations, Google AdSense Publishing, and Governance |
| **Footer** | **Dark Ink Footer** | `634px` | Dark Ink | Oversized editorial claim (`60.48px`), structured sitemap columns, legal links, and cookie-settings trigger | **Adopt:** Deep Navy `#0E1B32` footer with *"Connecting Capital with Capability."*, sitemap, verified contact info (`+92 313 5331343`, `crestoradigital12@gmail.com`), legal links, and Cookie Preferences trigger (zero address, zero social icons) |

---

## 5. Reference Visual Tokens & Typography Scale

### 5.1 Reference Color Palette (Audit Baseline)
| Token Role | Reference Hex | Usage in `ad.boutique` |
| :--- | :--- | :--- |
| **Ink (Primary Dark)** | `#101010` | Dark bands, primary typography on light, footer, cookie banner, `.v5m` nav drawer |
| **Pure White** | `#FFFFFF` | Primary light canvas, inverse typography on dark |
| **Warm Paper** | `#F4F3EB` | Alternating editorial band surface to create rhythm without heavy drop shadows |
| **Accent Lime** | `#CDFF00` | High-energy CTA highlights, active dots, micro-indicators |
| **Graphite** | `#66665F` | Secondary metadata, body captions, muted labels on light |
| **Stone** | `#B7B7B3` | Hairline borders, inactive progress dots, disabled controls |
| **Corner Radius** | `4px` | Signature architectural crispness across cards, modals, and buttons |

### 5.2 Reference Typography Scale (Audit Baseline)
- **Primary Sans:** `Satoshi Variable` (`700` headlines, `400`/`500` body and UI controls)
- **Editorial Serif Italic:** `Amandine` (`400 italic`) woven inline within display headlines for contrast
- **Editorial Serif Numerals:** `Amandine` (`400 upright`) for oversized process numbers (`01`–`04`) and counters

| Role | Desktop Size (`1440px`) | Line Height | Weight / Style |
| :--- | :---: | :---: | :--- |
| **Hero H1** | `77.85px` – `100.85px` | `1.02` – `1.04` | `700` Sans + `400 italic` Serif accent |
| **Section H2** | `65.02px` | `1.06` – `1.10` | `700` Sans |
| **Card / Block H3** | `27.10px` | `1.20` – `1.25` | `700` Sans |
| **Body Copy (UI / Landing)** | `17px` | `1.55` – `1.60` | `400` / `500` Sans |
| **Article Prose** | `18px` | `1.72` | `400` Sans |
| **Footer Display Claim** | `60.48px` | `1.05` | `700` Sans + `400 italic` Serif |

---

## 6. Five-Breakpoint Responsive Geometry Matrix

Verified layout measurements captured across all five reference breakpoints:

| Breakpoint | Viewport Class | Header Height | Horizontal Gutter | Slider Card Width | Primary Grid Behavior |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **`1440px`** | Wide Desktop | `72px` | `64px` | `348px` | Full 12-column Swiss grid; staggered `4:5` grid; sticky scrollytelling split; floating `380×112px` cookie card |
| **`1280px`** | Standard Desktop | `72px` | `64px` | `305px` | Proportional fluid headline scaling; 12-column layout preserved; tighter card rail stride |
| **`768px`** | Tablet | `72px` | `64px` | `242px` | Asymmetric splits compress to 2-column / stacked hybrid; drawer preview strip adapts |
| **`390px`** | Standard Mobile | `64px` | `24px` | `294px` | Single-column flow; `9:16` portrait hero video; full-width cookie banner at `y: 64px`; stacked scrollytelling |
| **`360px`** | Compact Mobile | `64px` | `24px` | `264px` | Fluid display typography prevents horizontal overflow; `264px` snap cards show peek of next card |

---

## 7. Subpage Ecosystem & Modular Hero Variants

Eleven subpages were audited to understand how the design grammar scales beyond the homepage:

- `/leistungen` (Services overview) & `/leistungen/performance-marketing` (Service detail)
- `/cases` (Portfolio index) & `/cases/noma-living` (Single case narrative)
- `/branchen` (Verticals/industries overview)
- `/arbeitsweise` (Methodology & process deep dive)
- `/preise` (Engagement & pricing models)
- `/ueber-uns` (About & ethos)
- `/kontakt` (Direct inquiry & consultation intake)
- `/wissen` (Editorial insights / journal index)
- `/roas-rechner` (Interactive calculator utility)

### Four Modular Hero Variants Observed
1. **Full-Bleed Cinematic Video Hero** (Homepage): `100vh` dual-aspect video canvas with bottom-left editorial lockup and directional dark scrim.
2. **Dark Editorial Split Hero** (Services / Methodology): Full-bleed dark ink band pairing oversized display title with concise operational thesis and optional looping ambient video frame.
3. **Light Paper Typographic Hero** (About / Insights / Engagement): Generous whitespace above the fold, oversized left-aligned headline with italic serif accent, hairline bottom divider, and structured metadata row.
4. **Focused Utility / Intake Hero** (Contact / Interactive Tool): Compact vertical height placing the primary interactive form or qualification control immediately within the initial viewport.

---

## 8. Verified Reference Screenshot Archive

All 19 verified browser captures from the `ad.boutique` audit are stored locally in [`docs/screenshots/reference/`](./docs/screenshots/reference/):

| Filename | Viewport | Captured State / Architectural Feature |
| :--- | :--- | :--- |
| [`desktop-cookie-banner.png`](./docs/screenshots/reference/desktop-cookie-banner.png) | Desktop (`1440px`) | Bottom-right `380×112px` floating dark cookie consent card over hero |
| [`desktop-cookie-modal.png`](./docs/screenshots/reference/desktop-cookie-modal.png) | Desktop (`1440px`) | Expanded dark cookie preferences modal with granular category toggles |
| [`desktop-hero.png`](./docs/screenshots/reference/desktop-hero.png) | Desktop (`1440px`) | Full-bleed `100vh` hero video, transparent header, Sans + Serif Italic H1 |
| [`desktop-nav-drawer.png`](./docs/screenshots/reference/desktop-nav-drawer.png) | Desktop (`1440px`) | Bottom-docked dark `.v5m` navigation drawer with preview cards and submenus |
| [`desktop-thesis-scrub.png`](./docs/screenshots/reference/desktop-thesis-scrub.png) | Desktop (`1440px`) | Dark ink thesis section with scroll-scrubbed progressive text reveal |
| [`desktop-services-slider.png`](./docs/screenshots/reference/desktop-services-slider.png) | Desktop (`1440px`) | Warm paper horizontal scroll-snap service card rail (`348px` cards) |
| [`desktop-scroll-zoom.png`](./docs/screenshots/reference/desktop-scroll-zoom.png) | Desktop (`1440px`) | Pinned ScrollTrigger zoom showcase mid-expansion |
| [`desktop-staggered-grid.png`](./docs/screenshots/reference/desktop-staggered-grid.png) | Desktop (`1440px`) | Staggered asymmetric `4:5` portrait hover-video vertical grid |
| [`desktop-process-scrollytelling.png`](./docs/screenshots/reference/desktop-process-scrollytelling.png) | Desktop (`1440px`) | 4-step scrollytelling with sticky SVG diagram and `01`–`04` tabular indices |
| [`desktop-dark-break.png`](./docs/screenshots/reference/desktop-dark-break.png) | Desktop (`1440px`) | High-contrast dark ink operational overview break |
| [`desktop-faq.png`](./docs/screenshots/reference/desktop-faq.png) | Desktop (`1440px`) | Filterable category pills + hairline accordion FAQ section |
| [`desktop-footer.png`](./docs/screenshots/reference/desktop-footer.png) | Desktop (`1440px`) | `634px` dark ink footer with `60.48px` display claim and sitemap |
| [`desktop-services-page.png`](./docs/screenshots/reference/desktop-services-page.png) | Desktop (`1440px`) | `/leistungen` subpage modular hero and service structure |
| [`desktop-about-page.png`](./docs/screenshots/reference/desktop-about-page.png) | Desktop (`1440px`) | `/ueber-uns` editorial subpage layout and typographic pacing |
| [`desktop-contact-page.png`](./docs/screenshots/reference/desktop-contact-page.png) | Desktop (`1440px`) | `/kontakt` intake hero and clean consultation form layout |
| [`desktop-insights-page.png`](./docs/screenshots/reference/desktop-insights-page.png) | Desktop (`1440px`) | `/wissen` editorial journal index and card taxonomy |
| [`mobile-hero.png`](./docs/screenshots/reference/mobile-hero.png) | Mobile (`390px`) | `64px` header, `24px` gutters, `9:16` portrait hero video, top-anchored consent geometry |
| [`mobile-nav-drawer.png`](./docs/screenshots/reference/mobile-nav-drawer.png) | Mobile (`390px`) | Mobile bottom-docked dark navigation drawer and stacked links |
| [`mobile-stacked-section.png`](./docs/screenshots/reference/mobile-stacked-section.png) | Mobile (`390px`) | Single-column vertical stacking and `294px` mobile snap card rhythm |
