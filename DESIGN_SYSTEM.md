# Crestora Digital — Design System Specification

## 1. Brand Identity & Content Governance

| Attribute | Official Specification |
| :--- | :--- |
| **Legal Entity** | Crestora Digital Pvt Ltd |
| **Brand Name** | Crestora Digital |
| **Tagline** | *Connecting Capital with Capability.* |
| **Verified Phone** | `+92 313 5331343` |
| **Verified Email** | `crestoradigital12@gmail.com` |
| **Core Mandate** | Disciplined digital asset management spanning eBay commerce operations and Google AdSense digital publishing |

### Strict Content & Compliance Guardrails
Every component, page template, and copy block in the Crestora Digital web application must obey the following non-negotiable rules:
1. **No Business Address:** Do not display any physical street address, city office pin, or map embed anywhere on the site or in structured data.
2. **No Social Media Links or WhatsApp:** Do not include LinkedIn, X/Twitter, Instagram, Facebook, YouTube, or WhatsApp icons, widgets, floating buttons, or footer links.
3. **Zero Fabricated Social Proof:** Never invent client names, client logos, customer testimonials, quotes, founder/team biographies, team headshots, founding years, awards, revenue totals, or unverified eBay Seller Hub statistics.
4. **Plain-Text Platform References:** References to **`eBay`** and **`Google`** (including `Google AdSense`) must appear strictly in **plain typography**—never using third-party trademarked logos, vector badges, or brand emblems.

---

## 2. Logo System & Missing Official Asset Notice

> **ACTION REQUIRED — Official Logo Files Requested from Owner**
> Original brand logo assets for **Crestora Digital** were not present in the workspace at the time of architecture and engineering. To preserve layout geometry, header polarity switching, and build stability, the codebase uses a dedicated `BrandLogo` placeholder component wired to two exact drop-in asset paths.
>
> **Owner Action:** Please supply the official high-resolution transparent PNG (or SVG exported to PNG at 2×/3× resolution) logo lockups, place them at the exact paths below, and update `BRAND.logo.status` from `"placeholder"` to `"supplied"` in `src/data/brand.ts`:
> - **For Light Backgrounds (`#FFFFFF`, `#F4F7FA`):** `public/brand/crestora-logo-on-light.png` (`BRAND.logo.lightSrc`)
> - **For Dark Backgrounds (`#0E1B32`, `#1B3052`, Hero Video):** `public/brand/crestora-logo-on-dark.png` (`BRAND.logo.darkSrc`)

### `BrandLogo` Component Specification (`src/components/brand/BrandLogo.tsx`)
- **Configuration Source:** Driven by `BRAND.logo` in `src/data/brand.ts` (`status: "placeholder" | "supplied"`, `lightSrc`, `darkSrc`, `width: 176`, `height: 36`, `alt: "Crestora Digital logo"`).
- **Polarity Support:** Accepts surface polarity so the header automatically swaps between dark-navy (`on-light`) and white-on-navy (`on-dark`) lockups as it crosses light and dark bands.
- **Fallback Behavior:** While `BRAND.logo.status === "placeholder"`, `src/components/brand/BrandLogo.tsx` renders a clean architectural wordmark placeholder (`CRESTORA DIGITAL`) with identical bounding-box proportions so zero layout shift (`CLS = 0`) occurs when `BRAND.logo.status` is flipped to `"supplied"`.
- **Sizing & Clear Space:**
  - Desktop Header: `height: 28px–32px` (`width: auto`), minimum `16px` horizontal clear space around the lockup.
  - Mobile Header: `height: 24px–26px` (`width: auto`).
  - Footer Lockup: `height: 32px–36px` (`width: auto`), always using `variant="on-dark"`.

---

## 3. Color System & Surface Polarity

Crestora Digital translates the architectural restraint of the reference site (`Ink / Warm Paper / Lime`) into a disciplined institutional finance-meets-digital-operations palette (`Dark Navy / Cool Paper / Teal`).

### 3.1 Core Palette Tokens

| Token Name | Hex | RGB | Semantic Role |
| :--- | :---: | :--- | :--- |
| `--color-navy-dark` | `#0E1B32` | `14, 27, 50` | Primary dark surface (Hero fallback, Thesis scrub, Dark Break, Footer, Nav Drawer, Cookie Card) |
| `--color-navy-primary` | `#1B3052` | `27, 48, 82` | Primary ink on light surfaces, brand anchor headers, primary buttons on light, interactive dark cards |
| `--color-teal` | `#1A9D8D` | `26, 157, 141` | Secondary brand teal — **AA Large Text & UI graphics/borders ONLY on white** (never small body text on light) |
| `--color-teal-bright` | `#2FBEA0` | `47, 190, 160` | Primary high-contrast accent on Dark Navy (`#0E1B32`) and Primary Navy (`#1B3052`), CTA fill on dark, active indicators |
| `--color-white` | `#FFFFFF` | `255, 255, 255` | Primary light canvas, inverse foreground text on dark navy surfaces |
| `--color-paper-cool` | `#F4F7FA` | `244, 247, 250` | Alternating architectural light section background (replaces reference `#F4F3EB` warm paper with brand-aligned cool paper) |
| `--color-ink-muted-light` | `#4A5B75` | `74, 91, 117` | Secondary body copy, captions, metadata labels on `#FFFFFF` and `#F4F7FA` |
| `--color-ink-muted-dark` | `#B8C5D6` | `184, 197, 214` | Secondary body copy, captions, metadata labels on `#0E1B32` and `#1B3052` |
| `--color-border-light` | `rgba(27, 48, 82, 0.14)` | — | Hairline structural dividers, card outlines, table rules on light surfaces |
| `--color-border-dark` | `rgba(255, 255, 255, 0.14)` | — | Hairline structural dividers, drawer rules, footer rules on dark navy surfaces |

### 3.2 Video Scrim Gradients
To guarantee `>= 7:1` headline legibility over moving architectural footage without washing out cinematography:
- **Hero Directional Scrim:** `linear-gradient(180deg, rgba(14, 27, 50, 0.48) 0%, rgba(14, 27, 50, 0.25) 45%, rgba(14, 27, 50, 0.84) 100%)` combined with a left-side radial/linear vignette `linear-gradient(90deg, rgba(14, 27, 50, 0.72) 0%, rgba(14, 27, 50, 0.18) 58%, rgba(14, 27, 50, 0.0) 100%)`.
- **4:5 Portrait Card Scrim:** `linear-gradient(180deg, rgba(14, 27, 50, 0.08) 0%, rgba(14, 27, 50, 0.28) 55%, rgba(14, 27, 50, 0.86) 100%)`.

---

## 4. WCAG 2.1 Accessibility & Contrast Matrix

All foreground/background pairings have been audited against WCAG 2.1 Level AA (`>= 4.5:1` normal text, `>= 3.0:1` large text / UI components) and Level AAA (`>= 7.0:1` normal text):

| Foreground | Background | Contrast Ratio | WCAG 2.1 Level | Approved Usage Policy |
| :--- | :--- | :---: | :---: | :--- |
| `#FFFFFF` (White) | `#0E1B32` (Dark Navy) | **17.19 : 1** | **AAA** | Primary headlines, body copy, navigation links on dark sections & footer |
| `#FFFFFF` (White) | `#1B3052` (Primary Navy) | **13.20 : 1** | **AAA** | Primary button labels on light pages, elevated dark cards |
| `#1B3052` (Primary Navy) | `#FFFFFF` (White) | **13.20 : 1** | **AAA** | Primary headlines, body text, strong labels on white sections |
| `#B8C5D6` (Muted Light Slate) | `#0E1B32` (Dark Navy) | **9.82 : 1** | **AAA** | Secondary descriptions, metadata, form helper text on dark navy |
| `#2FBEA0` (Bright Teal) | `#0E1B32` (Dark Navy) | **7.36 : 1** | **AAA** | Eyebrow labels, active step numbers, inline accent links on dark navy |
| `#0E1B32` (Dark Navy) | `#2FBEA0` (Bright Teal) | **7.36 : 1** | **AAA** | Text inside Bright Teal primary CTA buttons & active pills |
| `#4A5B75` (Muted Slate) | `#FFFFFF` (White) | **6.90 : 1** | **AA** | Secondary body copy, card subtitles, FAQ metadata on white |
| `#2FBEA0` (Bright Teal) | `#1B3052` (Primary Navy) | **5.65 : 1** | **AA** | Accent text, active states, hairline callouts on primary navy cards |
| `#1A9D8D` (Teal) | `#FFFFFF` (White) | **3.36 : 1** | **AA Large / UI Only** | **STRICT RULE:** Permitted ONLY for large display text (`>= 24px` regular or `>= 18.67px` bold), icons, borders, and progress bars. **NEVER use for `< 18px` body text on light backgrounds.** |

### Additional Accessibility Standards
- **Keyboard Focus:** Every interactive element receives a high-contrast `2px solid` focus-visible ring (`#2FBEA0` on dark surfaces, `#1B3052` on light surfaces) with `3px` offset.
- **Landmarks & Skip Navigation:** Semantic `<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`, plus a visually hidden "Skip to main content" link at top of DOM.
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` and the client-side `useHydratedReducedMotion()` hook convert scroll-linked transforms into settled static states, pause autoplay videos on poster frames, and bypass animated intro transitions cleanly.

---

## 5. Typography System

Crestora Digital pairs a neo-grotesque workhorse sans-serif with a razor-sharp editorial italic serif, mirroring the exact typographic tension of the reference site using commercially safe Google Fonts (`next/font/google`).

### 5.1 Font Families
- **Display & UI Sans — `Inter`** (`--font-inter`):
  - Weights loaded: `400` (Regular), `500` (Medium), `600` (SemiBold), `800` (ExtraBold), `900` (Black).
  - Headlines use `800` / `900` with tight display tracking (`-0.03em` to `-0.04em`) and `font-feature-settings: "cv02", "cv03", "cv04", "cv11"`.
  - All process indices (`01`–`04`), preloader percentages (`0%`–`100%`), and 10-dot indices apply `font-variant-numeric: tabular-nums`.
- **Editorial Accent Serif — `Instrument Serif`** (`--font-instrument-serif`):
  - Weight/Style loaded: `400 italic`.
  - Used sparingly and intentionally on key editorial phrases (for example: *"Connecting Capital **with Capability.**"*) to elevate institutional authority without cluttering UI readability.

### 5.2 Fluid Type Scale

| Token / Role | Desktop (`1440px`) | Mobile (`390px`) | CSS Fluid Formula | Line Height | Tracking | Weight / Font |
| :--- | :---: | :---: | :--- | :---: | :---: | :--- |
| **Hero Display (`H1`)** | `88px` (range `78–100px`) | `44px` | `clamp(2.75rem, 5.8vw + 0.5rem, 6.25rem)` | `1.02` | `-0.035em` | `Inter 800/900` + `Instrument Serif 400 italic` |
| **Section Display (`H2`)** | `64px` | `34px` | `clamp(2.125rem, 3.8vw + 0.5rem, 4rem)` | `1.06` | `-0.03em` | `Inter 800` |
| **Footer Claim** | `60px` | `32px` | `clamp(2rem, 3.6vw + 0.4rem, 3.75rem)` | `1.05` | `-0.03em` | `Inter 800` + `Instrument Serif 400 italic` |
| **Card / Subheading (`H3`)** | `28px` | `22px` | `clamp(1.375rem, 1.2vw + 0.75rem, 1.75rem)` | `1.22` | `-0.02em` | `Inter 800` / `600` |
| **Lead / Thesis Copy** | `24px` – `36px` | `20px` – `24px` | `clamp(1.25rem, 1.8vw + 0.6rem, 2.25rem)` | `1.30` | `-0.015em` | `Inter 500` |
| **Body Default** | `17px` | `16px` | `clamp(1rem, 0.2vw + 0.95rem, 1.0625rem)` | `1.58` | `0em` | `Inter 400` |
| **Article / Long-Form Prose** | `18px` | `16.5px` | `clamp(1.03rem, 0.25vw + 0.95rem, 1.125rem)` | `1.72` | `0em` | `Inter 400` (`max-width: 65ch`) |
| **Eyebrow / Overline** | `12px` | `11px` | `0.75rem` | `1.2` | `+0.12em` | `Inter 600` uppercase |
| **UI Button / Nav** | `14px` – `15px` | `14px` | `0.9375rem` | `1.0` | `-0.01em` | `Inter 500` / `600` |

---

## 6. Layout Grid, Spacing & Architectural Geometry

### 6.1 Breakpoints & Gutters (5-Tier Matrix)

| Breakpoint | Media Query | Header Height | Side Gutter | Horizontal Card Width | Grid Columns |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Compact Mobile** | `360px` | `64px` | `24px` | `264px` | `4` |
| **Mobile** | `390px` | `64px` | `24px` | `294px` | `4` |
| **Tablet** | `768px` | `72px` | `64px` | `242px` | `8` |
| **Desktop** | `1280px` | `72px` | `64px` | `305px` | `12` |
| **Wide Desktop** | `1440px+` | `72px` | `64px` | `348px` | `12` (`max-width: 1440px` centered) |

### 6.2 Spacing & Radius Tokens
- **Architectural Radius:** `--radius-arch: 4px` across cards, video frames, modals, inputs, and drawer containers. Pills/filter chips may use `9999px` only for micro-tags or circular icon controls.
- **Section Vertical Padding:**
  - Desktop: `112px`–`144px` (`7rem`–`9rem`) vertical breathing room to preserve Swiss editorial spaciousness.
  - Mobile: `64px`–`80px` (`4rem`–`5rem`).
- **Surface Alternation Cadence:** Avoid stacking two identical neutral surfaces without a structural hairline or polarity shift. Alternate `#0E1B32` (Dark Navy) → `#FFFFFF` (White) → `#F4F7FA` (Cool Paper) → `#FFFFFF` → `#0E1B32` to give each narrative chapter clear visual closure.

---

## 7. Core Component Patterns

### 7.1 Sticky Polarity Header & Bottom-Docked Navigation Drawer
- **Header Bar:** Fixed `72px` desktop / `64px` mobile. Uses `IntersectionObserver` / section `data-theme="dark" | "light"` markers to transition text, border, and `BrandLogo` polarity smoothly (`220ms cubic-bezier(0.22, 1, 0.36, 1)`).
- **Scroll-Revealed CTA:** Primary "Start a Conversation" button fades/translates into the top-right slot once `scrollY > 420px`.
- **Bottom-Docked Drawer:** Anchored to the bottom of the viewport in `#0E1B32` with `1px solid rgba(255,255,255,0.12)` top edge, `4px` upper corner radius, primary routes defined by `NAV_ITEMS` in `src/data/brand.ts` (`Home`, `About`, `Services`, `Insights`, `Contact`), horizontal visual route cards on desktop, keyboard `Escape` dismissal, and full focus trapping.

### 7.2 Intro Preloader
- Full-screen `#0E1B32` overlay displaying tabular `0%`–`100%` counter, `1px` `#2FBEA0` bottom progress bar, and smooth clip-path exit.
- Persists completion in `sessionStorage` so navigating across routes does not replay the curtain, and bypasses immediately under `prefers-reduced-motion: reduce`.

### 7.3 Cookie Consent Card & Preferences Modal
- **Initial Banner:**
  - Desktop: Floating `380×112px` card at `bottom: 24px; right: 24px`, `#0E1B32` surface, `4px` radius, hairline border, concise copy, "Accept All", "Essential Only", and "Preferences" trigger.
  - Mobile: Full-width banner anchored at `top: 64px` beneath the header (`padding: 16px 24px`).
- **Preferences Modal:** Centered `#0E1B32` dialog with accessible toggle switches (Essential locked on; Analytics & Performance optional) and persistent persistence in `localStorage`. Reopenable at any time via the Footer "Cookie Preferences" button.

### 7.4 Signature Interactive Modules
1. **Horizontal Scroll-Snap Rail (Services):** `display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 20px;` with hidden scrollbars, crisp `4px` card geometry, keyboard arrow support, and tactile prev/next buttons.
2. **Pinned Scroll-to-Zoom Showcase (Approach):** Driven by **Framer Motion `useScroll` + `useTransform`** (with `useHydratedReducedMotion()` static fallback) expanding a framed `16:9` video container (`HOME_APPROACH_ZOOM_VIDEO` rendered via `src/components/media/VideoPlaceholder.tsx`) from an inset frame to full-bleed viewport width with synchronized caption transitions.
3. **Staggered `4:5` Portrait Hover-Video Grid (Operational Scope):** Two asymmetric offset portrait cards (`HOME_EBAY_COMMERCE_VIDEO` and `HOME_ADSENSE_PUBLISHING_VIDEO`) displaying crisp static poster frames by default, smoothly playing muted loops on hover (or when centered in mobile viewport).
4. **4-Step Process Scrollytelling (`01`–`04`):** Sticky left column housing clean architectural SVG schematics in `#1B3052` + `#1A9D8D` lines, synchronized with four right-column stages using tabular `01`–`04` markers and active 10-dot progress cues.
5. **Sibling-Dimming CTA Band:** Three full-width hairline-bordered engagement rows (`Call +92 313 5331343`, `Email crestoradigital12@gmail.com`, `Submit Mandate Inquiry`). Hovering or focusing one row drops sibling rows to `opacity: 0.28` (`240ms ease`) for unmistakable focus.
6. **Filterable FAQ Accordion:** Category filter chips (`All`, `Mandate & Capital`, `eBay Operations`, `Google AdSense`, `Governance`) driving smooth `grid-template-rows: 0fr -> 1fr` accordion disclosure panels with `aria-expanded` and `aria-controls`.

### 7.5 Buttons & Form Controls
- **Primary Button (on Dark):** Background `#2FBEA0`, Text `#0E1B32` (7.36:1 AAA), `4px` radius, `padding: 14px 24px`, hover lifts brightness slightly (`#3BD0B1`) with subtle right-arrow translation (`translateX(3px)`).
- **Primary Button (on Light):** Background `#1B3052`, Text `#FFFFFF` (13.20:1 AAA), `4px` radius, hover shifts to `#0E1B32`.
- **Secondary / Hairline Button:** Transparent fill, `1px solid` hairline border (`rgba(27,48,82,0.28)` on light / `rgba(255,255,255,0.28)` on dark), hover fills with subtle tint.
- **Form Inputs:** `4px` radius, `1px solid` hairline border, `min-height: 48px`, floating or clear top-aligned labels (`Inter 500`), explicit accessible error messages below invalid fields, and honest confirmation feedback on submit.

---

## 8. Motion & Performance Choreography

- **Scroll-Linked Motion:** Powered by **Framer Motion** (`useScroll`, `useTransform`, and viewport reveal primitives) paired with `useHydratedReducedMotion()` so server/client hydration remains deterministic and reduced-motion users immediately receive crisp settled layouts without scroll-scrub motion.
- **Standard Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (confident deceleration, zero bouncy overshoot).
- **GPU Discipline:** Animate only `transform`, `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, or `left` on scroll-scrubbed elements.
- **Media Delivery & Video Placeholders:** All 7 video slots are centrally configured in `src/data/videos.ts` (`VIDEO_ASSETS`) and rendered through `src/components/media/VideoPlaceholder.tsx`. Entries remain in `status: "placeholder"` until generated MP4 files are dropped into `public/videos/` and switched to `status: "ready"` (with optional `posterSrc`), activating native silent HTML5 `<video>` playback with `playsInline muted loop` and reduced-motion poster fallbacks.
