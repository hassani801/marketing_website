# Crestora Digital — Video Asset Production & Replacement Plan

## 1. Visual Direction & Cinematography Guardrails

All motion imagery on the Crestora Digital website must feel like an institutional European architectural film—calm, tactile, understated, and deeply trustworthy. Every clip is art-directed to harmonize natively with Crestora Digital's palette: **Dark Navy (`#0E1B32`)**, **Primary Navy (`#1B3052`)**, **Teal (`#1A9D8D`)**, and **Bright Teal (`#2FBEA0`)**.

### Approved Aesthetic Vocabulary
- Architectural glass-and-stone skylines at blue hour / dusk with deep navy shadows and muted teal ambient reflections.
- Serene, minimalist modern corporate and editorial offices (brushed steel, matte charcoal desks, warm architectural tungsten accents balanced against cool twilight glass).
- Grounded, real-world digital commerce operations (orderly inventory fulfillment shelves, crisp packaging surfaces, calm multi-monitor workspace silhouettes viewed from an editorial distance).
- Tactile editorial publishing studios (clean typography layouts on matte monitors, architectural study lamps, calm daylight/dusk light shifting across glass and paper).
- Slow, deliberate camera language: locked-off subtle drift, slow dolly-in, gentle architectural crane, or smooth tracking shots at `24fps` with natural shallow depth of field.

### Strict Creative Exclusions (Apply to Every Generation)
- **NO** robots, androids, cyborgs, or sci-fi machinery.
- **NO** glowing AI brains, neural-network particle webs, or floating holographic HUD overlays.
- **NO** neon cyberpunk palettes, magenta/purple gradients, laser grids, or glitch transitions.
- **NO** cheesy corporate stock-photo cliches (exaggerated handshakes, fake thumbs-up, pointing aggressively at laptops).
- **NO** watermarks, embedded text, legible brand logos (never render eBay, Google, or fake logos inside video frames), or flashing strobe lights.

---

## 2. Canonical Video Asset Inventory (7 Assets)

| # | Video ID | Website Page | Exact Section | Aspect Ratio | Target Resolution | Suggested Filename |
| :-: | :--- | :--- | :--- | :---: | :---: | :--- |
| **1** | `HOME_HERO_VIDEO` | Home (`/`) | Cinematic Hero (Desktop) | `16:9` | `3840×2160` (4K) or `1920×1080` | `public/videos/home-hero-desktop.mp4` |
| **2** | `HOME_HERO_VIDEO_MOBILE` | Home (`/`) | Cinematic Hero (Mobile Portrait) | `9:16` | `1080×1920` | `public/videos/home-hero-mobile.mp4` |
| **3** | `HOME_APPROACH_ZOOM_VIDEO` | Home (`/`) | Digital Asset Management Approach (Pinned Scroll-to-Zoom Showcase) | `16:9` | `2560×1440` or `1920×1080` | `public/videos/home-approach-zoom.mp4` |
| **4** | `HOME_EBAY_COMMERCE_VIDEO` | Home (`/`) | Operational Scope (eBay Store Management Portrait Card) | `4:5` | `1080×1350` | `public/videos/home-ebay-commerce.mp4` |
| **5** | `HOME_ADSENSE_PUBLISHING_VIDEO` | Home (`/`) | Operational Scope (Google AdSense Digital Publishing Portrait Card) | `4:5` | `1080×1350` | `public/videos/home-adsense-publishing.mp4` |
| **6** | `ABOUT_HERO_VIDEO` | About (`/about`) | Editorial Hero | `16:9` | `1920×1080` or `3840×2160` | `public/videos/about-hero.mp4` |
| **7** | `SERVICES_HERO_VIDEO` | Services (`/services`) | Editorial Hero | `16:9` | `1920×1080` or `3840×2160` | `public/videos/services-hero.mp4` |

### Implementation Wiring Reference
- **Central Video Manifest:** `src/data/videos.ts` (`VIDEO_ASSETS: Record<VideoId, VideoAssetSpec>`)
- **Video Renderer Component:** `src/components/media/VideoPlaceholder.tsx`
- **Activation Flow:** Every asset defaults to `status: "placeholder"` in `src/data/videos.ts`. Once a rendered MP4 is placed at `public${src}` (e.g., `public/videos/home-hero-desktop.mp4`), flip that entry's `status` from `"placeholder"` to `"ready"` and optionally set `posterSrc` (e.g., `"/videos/posters/home-hero-desktop.jpg"`). `src/components/media/VideoPlaceholder.tsx` automatically switches from the branded architectural placeholder canvas to native muted HTML5 `<video>` playback with seamless reduced-motion fallback.

---

## 3. Detailed Asset Specifications & Ready-to-Paste Google Flow / Veo Prompts

---

### Asset 1 — `HOME_HERO_VIDEO`

- **Video ID:** `HOME_HERO_VIDEO`
- **Website page:** Home Page (`/`)
- **Exact section:** Cinematic Hero — Full-bleed desktop background canvas (`100vh`)
- **Visual subject:** Architectural blue-hour financial and commercial skyline transitioning smoothly across reflective glass facades and subtle interior warm-lit executive floors.
- **Scene description:** Wide architectural establishing view gliding slowly alongside sleek dark-glass modern towers during deep twilight. Faint muted teal reflections shimmer across facade panels while calm, steady warm light glows inside minimalist upper-floor offices. Subtle drifting mist and distant city light bokeh create quiet depth without distracting from left-aligned hero typography.
- **Camera movement:** Ultra-smooth slow horizontal aerial/gimbal dolly drift from right to left at steady altitude, zero jitter, `24fps` cinema cadence.
- **Lighting:** Blue-hour architectural twilight; deep navy ambient shadows (`#0E1B32`), soft cool cyan-teal sky sheen on glass edges, restrained warm practical interior lights.
- **Mood:** Authoritative, composed, institutional, forward-looking, calm precision.
- **Color grading:** Deep navy shadows (`#0E1B32`–`#1B3052`), muted teal midtone highlights (`#1A9D8D`–`#2FBEA0`), restrained crisp whites, low saturation, subtle 35mm fine film grain, rich contrast tailored for white overlay text on the lower-left quadrant.
- **Aspect ratio:** `16:9`
- **Recommended duration:** `8–10 seconds`
- **Loop requirements:** Seamless or near-seamless slow linear drift (matching twilight exposure and composition start-to-end; apply 0.6s cross-dissolve loop in post if needed so the hero cycles imperceptibly).
- **Resolution:** `3840×2160` (4K master) or `1920×1080` (web delivery target `<= 8 MB`).
- **Ready-to-paste Google Flow / Veo prompt:**
  > Ultra-cinematic architectural film shot at blue hour, slow smooth horizontal dolly glide past minimalist contemporary dark-glass financial towers and clean stone facades. Deep navy twilight sky casting soft muted teal reflections across glass geometry, faint warm tungsten interior light glowing quietly inside orderly modern offices. Subtle atmospheric depth, clean negative space on the lower-left side of the frame, shot on ARRI Alexa Mini LF with 35mm anamorphic prime lens, 24fps, natural shallow depth of field, restrained European institutional cinematography, deep navy and muted teal color grade, fine natural film grain, ultra-sharp architectural lines, calm authoritative atmosphere.
- **Negative prompt:**
  > robots, glowing AI brains, neon cyberpunk, magenta purple lighting, floating holographic HUD, digital data overlays, sci-fi particles, stock-photo business people, handshakes, text, logos, watermarks, lens flare spam, fast cuts, shaky camera, oversaturated colors, cartoon, CGI plastic look.
- **Suggested filename:** `public/videos/home-hero-desktop.mp4`
- **Exact replacement instructions:**
  1. Export the finished `16:9` clip as H.264 MP4 (`yuv420p`, audio track stripped, `+faststart` enabled) at `1920×1080` or `3840×2160`.
  2. Save the file directly to `public/videos/home-hero-desktop.mp4` (and optionally export frame `00:00:01` as a JPEG poster at `public/videos/posters/home-hero-desktop.jpg`).
  3. Open `src/data/videos.ts`, locate `VIDEO_ASSETS.HOME_HERO_VIDEO` (`src: "/videos/home-hero-desktop.mp4"`), change `status: "placeholder"` to `status: "ready"`, and optionally add `posterSrc: "/videos/posters/home-hero-desktop.jpg"` so `src/components/media/VideoPlaceholder.tsx` activates native HTML5 playback.
  4. Verify on `1440×900` desktop that the hero loops silently, respects `prefers-reduced-motion`, and maintains crisp white H1 contrast against the lower-left scrim.

---

### Asset 2 — `HOME_HERO_VIDEO_MOBILE`

- **Video ID:** `HOME_HERO_VIDEO_MOBILE`
- **Website page:** Home Page (`/`)
- **Exact section:** Cinematic Hero — Full-bleed mobile portrait background canvas (`100svh`, `< 768px`)
- **Visual subject:** Vertical architectural ascent up a refined dark-glass tower facade at twilight, framing strong vertical structural mullions and soft teal dusk reflections.
- **Scene description:** Composed specifically for `9:16` portrait screens so the subject never crops awkwardly. The camera glides gently upward along vertical dark-steel and glass architectural lines during blue hour, with serene dusk reflections rippling across the upper third and calm shadowed navy tone anchoring the lower half where mobile hero typography sits.
- **Camera movement:** Slow, steady vertical crane/pedestal rise with minimal subtle push-in, locked vertical geometry, `24fps`.
- **Lighting:** Soft blue-hour skylight catching vertical glass edges; deeper navy shadow falloff toward the bottom third for high text legibility.
- **Mood:** Architectural poise, focus, quiet momentum, institutional trust.
- **Color grading:** Matched strictly to `HOME_HERO_VIDEO` — deep navy blacks (`#0E1B32`), steel navy midtones (`#1B3052`), soft muted teal reflections (`#1A9D8D` / `#2FBEA0`), understated highlight roll-off.
- **Aspect ratio:** `9:16`
- **Recommended duration:** `8–10 seconds`
- **Loop requirements:** Continuous uninterrupted vertical glide; craft a clean seamless loop or gentle crossfade so mobile visitors see uninterrupted subtle motion.
- **Resolution:** `1080×1920` (web delivery target `<= 5 MB` for fast mobile cellular loading).
- **Ready-to-paste Google Flow / Veo prompt:**
  > Vertical 9:16 cinematic architectural shot at blue hour, slow smooth upward crane movement gliding along a sleek dark-glass and brushed-steel contemporary tower facade. Soft muted teal twilight light shimmering subtly across vertical architectural mullions, serene deep navy shadows anchoring the lower half of the frame for clean negative space, faint warm interior office illumination far behind glass panes. Shot on ARRI Alexa with 40mm cinema lens, 24fps, crisp geometric symmetry, restrained institutional European film grade in deep navy and muted teal, natural fine film grain, quiet elegance.
- **Negative prompt:**
  > horizontal framing, cropped landscape, robots, glowing AI brains, neon cyberpunk, floating holographic UI, flying data streams, text, signage, logos, watermarks, fast whip pan, shaky handheld camera, lens dirt, overly bright bottom frame, stock-photo cliches.
- **Suggested filename:** `public/videos/home-hero-mobile.mp4`
- **Exact replacement instructions:**
  1. Export the finished `9:16` vertical clip as H.264 MP4 (`1080×1920`, `yuv420p`, silent/no audio stream, `+faststart`, target `<= 5 MB`).
  2. Save directly to `public/videos/home-hero-mobile.mp4` (optional poster: `public/videos/posters/home-hero-mobile.jpg`).
  3. Open `src/data/videos.ts`, locate `VIDEO_ASSETS.HOME_HERO_VIDEO_MOBILE` (`src: "/videos/home-hero-mobile.mp4"`), change `status: "placeholder"` to `status: "ready"`, and optionally add `posterSrc: "/videos/posters/home-hero-mobile.jpg"` for `src/components/media/VideoPlaceholder.tsx`.
  4. Test at `390×844` and `360×800` mobile viewports to confirm `playsInline` autoplay activates cleanly on iOS/Android Safari without fullscreen hijacking and that the top header and bottom headline remain sharply legible.

---

### Asset 3 — `HOME_APPROACH_ZOOM_VIDEO`

- **Video ID:** `HOME_APPROACH_ZOOM_VIDEO`
- **Website page:** Home Page (`/`)
- **Exact section:** Digital Asset Management Approach — Pinned Scroll-to-Zoom Showcase (Framer Motion `useScroll` + `useTransform` expanding frame, with `useHydratedReducedMotion()` fallback)
- **Visual subject:** Serene European modern operations and strategy studio viewed through architectural glass, showcasing disciplined workspace symmetry and quiet collaborative focus.
- **Scene description:** A wide, impeccably composed architectural interior shot of a minimalist strategy office at dusk. Long dark-oak and matte-slate tables, understated dual monitors displaying clean abstract dark-toned layouts out of sharp focus, glass partition reflections catching muted teal twilight from floor-to-ceiling windows, and subtle natural movement of light and a calm out-of-focus strategist silhouette reviewing documents. Designed to look striking both when framed inside an `82%` rounded-4px card and when expanded full-bleed across the viewport.
- **Camera movement:** Slow, hypnotic forward dolly-in through an open architectural corridor toward a glass-walled conference/operations suite, perfectly complementing the user's scroll-to-zoom expansion.
- **Lighting:** Soft directional blue-hour daylight through tall architectural windows balanced with warm recessed architectural linear cove lighting.
- **Mood:** Structured clarity, disciplined stewardship, understated precision, executive composure.
- **Color grading:** Deep navy shadow density (`#0E1B32`), slate navy architecture (`#1B3052`), subtle muted teal glass reflections (`#1A9D8D`), clean neutral highlights with gentle contrast curve.
- **Aspect ratio:** `16:9`
- **Recommended duration:** `8–12 seconds`
- **Loop requirements:** Smooth forward-or-ping-pong architectural motion or clean 1s cross-dissolve seamless loop; avoid abrupt cuts since the user may pause mid-scroll while the frame is pinned.
- **Resolution:** `2560×1440` (QHD preferred for crisp full-bleed zoom expansion) or `1920×1080` (`<= 8 MB`).
- **Ready-to-paste Google Flow / Veo prompt:**
  > Ultra-clean cinematic architectural interior film, slow steady forward dolly-in through a serene minimalist European corporate operations studio at dusk. Floor-to-ceiling dark-framed glass partitions catching muted teal blue-hour light, matte navy and charcoal architectural surfaces, a long uncluttered slate worktable with understated softly illuminated monitors in shallow focus, subtle recessed warm linear ceiling light. Calm disciplined atmosphere, balanced symmetrical framing ideal for full-screen expansion, shot on RED V-Raptor 35mm cinema lens, 24fps, crisp natural optics, deep navy and muted teal architectural color grade, subtle film grain.
- **Negative prompt:**
  > floating holograms, glowing blue HUD charts, robots, AI brain graphics, crowded call center, messy desks, bright neon lights, readable monitor text, brand logos, watermarks, stock-photo actors smiling at camera, handheld wobble, jump cuts.
- **Suggested filename:** `public/videos/home-approach-zoom.mp4`
- **Exact replacement instructions:**
  1. Export the `16:9` clip as H.264 MP4 (`2560×1440` or `1920×1080`, `yuv420p`, no audio, `+faststart`).
  2. Save directly to `public/videos/home-approach-zoom.mp4` (optional poster: `public/videos/posters/home-approach-zoom.jpg`).
  3. Open `src/data/videos.ts`, locate `VIDEO_ASSETS.HOME_APPROACH_ZOOM_VIDEO` (`src: "/videos/home-approach-zoom.mp4"`), change `status: "placeholder"` to `status: "ready"`, and optionally set `posterSrc: "/videos/posters/home-approach-zoom.jpg"` for `src/components/media/VideoPlaceholder.tsx`.
  4. Scroll through the pinned Scroll-to-Zoom section at `1440×900` and `768×1024` to confirm smooth GPU scale animation without frame drops or pixelation at full expansion.

---

### Asset 4 — `HOME_EBAY_COMMERCE_VIDEO`

- **Video ID:** `HOME_EBAY_COMMERCE_VIDEO`
- **Website page:** Home Page (`/`)
- **Exact section:** Operational Scope — Staggered Portrait Grid (`eBay Store Management` `4:5` hover-video card)
- **Visual subject:** Tactile, orderly modern e-commerce operations and structured inventory fulfillment environment rendered with architectural precision.
- **Scene description:** A refined vertical `4:5` editorial vignette capturing calm, high-discipline digital commerce operations: cleanly organized matte-charcoal and kraft packaging boxes aligned on minimalist dark-steel shelving, subtle sunlight and cool twilight light sweeping across crisp geometric edges, and a calm close-mid shot of an uncluttered operations desk where structured order preparation takes place smoothly and methodically. Zero logos or shipping labels with legible text.
- **Camera movement:** Gentle slow diagonal slider tracking shot across crisp packaging geometry and clean shelving depth, `24fps`, silky shallow depth of field.
- **Lighting:** Soft overhead architectural diffused light with cool navy-teal ambient rim light from a frosted studio window; gentle shadow gradient toward the bottom edge for card caption legibility.
- **Mood:** Operational reliability, methodical execution, commercial discipline, tactile craftsmanship.
- **Color grading:** Rich deep navy shadow floor (`#0E1B32`), steel slate midtones (`#1B3052`), subtle muted teal light bounce (`#1A9D8D`), clean natural cardboard and matte neutral tones kept restrained and cohesive.
- **Aspect ratio:** `4:5`
- **Recommended duration:** `6–8 seconds`
- **Loop requirements:** Seamless short hover-loop (`6–8s`); must look composed on frame 1 (which doubles as the crisp hover-off resting poster) and transition smoothly into motion on hover.
- **Resolution:** `1080×1350` (web delivery target `<= 3.5 MB` for instant hover playback).
- **Ready-to-paste Google Flow / Veo prompt:**
  > Editorial 4:5 portrait commercial film, slow smooth slider tracking shot across a hyper-organized modern e-commerce fulfillment and operations studio. Crisp unbranded matte dark-slate and clean neutral boxes neatly aligned on minimalist architectural dark-steel shelving, soft cool twilight window light creating muted teal edge reflections and deep navy shadows, calm methodical atmosphere with shallow depth of field. Clean uncluttered composition with darker shadowed lower-third for typography, shot on ARRI Alexa 50mm macro cinema lens, 24fps, refined architectural color grading in deep navy and muted teal, natural texture, zero branding.
- **Negative prompt:**
  > eBay logo, Amazon logo, FedEx DHL branding, readable barcodes or shipping addresses, cluttered warehouse, forklifts, bright yellow safety vests, cardboard mess, robots, neon cyberpunk, floating price tags, HUD icons, text, watermarks, shaky camera.
- **Suggested filename:** `public/videos/home-ebay-commerce.mp4`
- **Exact replacement instructions:**
  1. Export the `4:5` clip as H.264 MP4 (`1080×1350`, `yuv420p`, silent, `+faststart`, `<= 3.5 MB`).
  2. Save directly to `public/videos/home-ebay-commerce.mp4` (and extract crisp frame 1 as `public/videos/posters/home-ebay-commerce.jpg`).
  3. Open `src/data/videos.ts`, locate `VIDEO_ASSETS.HOME_EBAY_COMMERCE_VIDEO` (`src: "/videos/home-ebay-commerce.mp4"`), change `status: "placeholder"` to `status: "ready"`, and optionally set `posterSrc: "/videos/posters/home-ebay-commerce.jpg"` for `src/components/media/VideoPlaceholder.tsx`.
  4. Verify hover-to-play and pointer-leave pause on desktop (`1440px`), plus smooth static/in-view behavior on mobile (`390px`) with crisp card label contrast.

---

### Asset 5 — `HOME_ADSENSE_PUBLISHING_VIDEO`

- **Video ID:** `HOME_ADSENSE_PUBLISHING_VIDEO`
- **Website page:** Home Page (`/`)
- **Exact section:** Operational Scope — Staggered Portrait Grid (`Google AdSense Digital Publishing` `4:5` hover-video card)
- **Visual subject:** Tactile modern editorial publishing studio showcasing calm content craftsmanship, architectural study lighting, and clean digital layout refinement.
- **Scene description:** A refined `4:5` portrait editorial scene inside a quiet digital publishing desk studio: a matte architectural desk with a warm bronze-and-navy task lamp casting clean light onto tactile grid-ruled notebooks, beside a sleek frameless monitor angled softly away from camera showing abstract high-contrast editorial typography grids (completely illegible, purely structural). Subtle reflections of cool twilight shift gently across a glass divider in the background.
- **Camera movement:** Slow, subtle slider arc moving gently around the editorial workstation with shallow depth-of-field rack focus from tactile paper grain to soft monitor light, `24fps`.
- **Lighting:** Intimate editorial chiaroscuro — deep navy studio shadows (`#0E1B32`), soft muted teal twilight bounce from glass behind the desk, and a single disciplined pool of clean light across the work surface.
- **Mood:** Intellectual rigor, editorial craft, sustainable publishing discipline, quiet focus.
- **Color grading:** Deep navy shadows (`#0E1B32`–`#1B3052`), subtle teal glass ambient tones (`#1A9D8D`–`#2FBEA0`), crisp paper highlights, understated cinematic contrast.
- **Aspect ratio:** `4:5`
- **Recommended duration:** `6–8 seconds`
- **Loop requirements:** Seamless `6–8s` hover-loop with an immediately compelling first frame for resting poster display; no abrupt focus jumps.
- **Resolution:** `1080×1350` (web delivery target `<= 3.5 MB`).
- **Ready-to-paste Google Flow / Veo prompt:**
  > Editorial 4:5 portrait film, slow graceful slider arc across a serene minimalist digital publishing and editorial studio desk at dusk. Matte dark-slate tabletop, clean architectural study lamp casting restrained light on fine grid notebooks and a sleek frameless display angled in soft shallow focus showing abstract minimalist monochrome layout blocks with no readable text. Subtle muted teal blue-hour light reflecting softly on frosted glass behind the desk, deep navy shadows anchoring the lower frame, shot on ARRI Alexa with 50mm prime cinema lens, 24fps, refined European editorial cinematography, deep navy and muted teal color grade, fine film grain.
- **Negative prompt:**
  > Google logo, AdSense badge, readable website UI, popup ads, banner ads, dollar signs, glowing AI brains, robots, neon cyberpunk, cluttered desk, coffee cups with logos, stock-photo writers smiling, text overlays, watermarks, fast camera moves.
- **Suggested filename:** `public/videos/home-adsense-publishing.mp4`
- **Exact replacement instructions:**
  1. Export the `4:5` clip as H.264 MP4 (`1080×1350`, `yuv420p`, silent, `+faststart`, `<= 3.5 MB`).
  2. Save directly to `public/videos/home-adsense-publishing.mp4` (and extract frame 1 as `public/videos/posters/home-adsense-publishing.jpg`).
  3. Open `src/data/videos.ts`, locate `VIDEO_ASSETS.HOME_ADSENSE_PUBLISHING_VIDEO` (`src: "/videos/home-adsense-publishing.mp4"`), change `status: "placeholder"` to `status: "ready"`, and optionally set `posterSrc: "/videos/posters/home-adsense-publishing.jpg"` for `src/components/media/VideoPlaceholder.tsx`.
  4. Verify synchronized hover playback and visual balance alongside `HOME_EBAY_COMMERCE_VIDEO` in the staggered two-column grid.

---

### Asset 6 — `ABOUT_HERO_VIDEO`

- **Video ID:** `ABOUT_HERO_VIDEO`
- **Website page:** About Page (`/about`)
- **Exact section:** Editorial Hero — Full-bleed dark-navy editorial hero canvas
- **Visual subject:** Timeless architectural stone-and-glass atrium and serene reflective water/courtyard geometry representing institutional permanence and stewardship.
- **Scene description:** A composed wide architectural composition looking across a quiet, monumental contemporary atrium or executive courtyard at early twilight. Clean geometric concrete, brushed dark navy steel columns, and broad glass walls reflect slow-moving evening clouds and calm teal-tinted dusk light. The frame feels permanent, grounded, and quietly confident—speaking to governance and long-term capital stewardship without showing invented staff or offices.
- **Camera movement:** Ultra-slow, barely perceptible forward push-in along a clean central architectural sightline, `24fps`, tripod-locked smoothness.
- **Lighting:** Soft architectural dusk light sliding gently across matte limestone and glass; deep navy interior shadows framing bright crisp architectural edges.
- **Mood:** Enduring, principled, transparent, institutional stewardship.
- **Color grading:** Deep navy shadow depth (`#0E1B32`), steel blue-navy midtones (`#1B3052`), delicate muted teal sheen (`#1A9D8D`) in glass reflections, natural organic contrast.
- **Aspect ratio:** `16:9`
- **Recommended duration:** `8–10 seconds`
- **Loop requirements:** Seamless meditative slow push-in or cross-dissolved loop; subtle light movement ensures calm atmosphere while visitors read the About thesis.
- **Resolution:** `1920×1080` or `3840×2160` (web delivery target `<= 6 MB`).
- **Ready-to-paste Google Flow / Veo prompt:**
  > Wide 16:9 cinematic architectural film, ultra-slow steady forward push-in through a quiet contemporary glass, brushed-steel, and dark-stone institutional atrium at twilight. Clean geometric shadows and soft muted teal blue-hour reflections gliding subtly across floor-to-ceiling architectural glass, understated warm recessed linear lighting along minimalist stone walls, deep navy shadows providing clean negative space for typography. Shot on ARRI Alexa Mini LF 28mm cinema lens, 24fps, monumental calm Swiss architectural composition, deep navy and muted teal color grade, natural film grain, zero people.
- **Negative prompt:**
  > people, fake team portraits, business meetings, handshakes, robots, glowing holograms, sci-fi corridors, neon lights, logos, building signage, text, watermarks, fast dolly, camera shake, oversaturated teal-and-orange Hollywood grade.
- **Suggested filename:** `public/videos/about-hero.mp4`
- **Exact replacement instructions:**
  1. Export the `16:9` clip as H.264 MP4 (`1920×1080` or `3840×2160`, `yuv420p`, silent, `+faststart`, `<= 6 MB`).
  2. Save directly to `public/videos/about-hero.mp4` (optional poster: `public/videos/posters/about-hero.jpg`).
  3. Open `src/data/videos.ts`, locate `VIDEO_ASSETS.ABOUT_HERO_VIDEO` (`src: "/videos/about-hero.mp4"`), change `status: "placeholder"` to `status: "ready"`, and optionally set `posterSrc: "/videos/posters/about-hero.jpg"` for `src/components/media/VideoPlaceholder.tsx`.
  4. Verify on `/about` across desktop and mobile that the hero scrim keeps the page headline and intro thesis above `>= 7:1` contrast.

---

### Asset 7 — `SERVICES_HERO_VIDEO`

- **Video ID:** `SERVICES_HERO_VIDEO`
- **Website page:** Services Page (`/services`)
- **Exact section:** Editorial Hero — Full-bleed dark-navy operational hero canvas
- **Visual subject:** Precision architectural light moving across structured geometric glass louvers, dark anodized metal surfaces, and calm modern workspace contours symbolizing systematic operational execution.
- **Scene description:** A refined wide architectural study of synchronized glass fins, clean dark-navy structural beams, and subtle shifting shafts of twilight and muted teal reflection gliding smoothly across a modern executive glass gallery. The visual rhythm evokes modular systems, structured execution, and operational clarity across Crestora's service pillars without relying on literal tech cliches.
- **Camera movement:** Slow, precise lateral tracking glide parallel to rhythmic architectural glass louvers, creating subtle geometric parallax at `24fps`.
- **Lighting:** Crisp directional twilight grazing brushed dark aluminum and glass edges, producing refined muted teal specular lines against deep navy shadow volumes.
- **Mood:** Systematic, disciplined, high-capability, razor-sharp execution.
- **Color grading:** Deep navy base (`#0E1B32`), architectural primary navy (`#1B3052`), subtle luminous teal highlights (`#1A9D8D`–`#2FBEA0`), clean micro-contrast, fine cinema grain.
- **Aspect ratio:** `16:9`
- **Recommended duration:** `8–10 seconds`
- **Loop requirements:** Seamless rhythmic lateral parallax loop (repeating architectural louver geometry makes looping clean and imperceptible).
- **Resolution:** `1920×1080` or `3840×2160` (web delivery target `<= 6 MB`).
- **Ready-to-paste Google Flow / Veo prompt:**
  > Wide 16:9 cinematic architectural detail film, slow smooth lateral tracking glide along rhythmic dark anodized steel louvers and minimalist frosted-glass architectural panels at dusk. Soft muted teal blue-hour light creating clean geometric parallax reflections across deep navy structural surfaces, quiet precision and subtle light movement, clean uncluttered dark negative space on the left side of the frame. Shot on ARRI Alexa 50mm anamorphic cinema lens, 24fps, crisp Swiss architectural minimalism, deep navy and muted teal color grade, natural subtle film grain, composed executive mood.
- **Negative prompt:**
  > circuit boards, server racks with blinking green LEDs, glowing AI brains, robots, cyberpunk neon, floating UI screens, 3D bar charts, stock-photo laptops, text, logos, watermarks, fast pan, strobe flicker, noisy compression.
- **Suggested filename:** `public/videos/services-hero.mp4`
- **Exact replacement instructions:**
  1. Export the `16:9` clip as H.264 MP4 (`1920×1080` or `3840×2160`, `yuv420p`, silent, `+faststart`, `<= 6 MB`).
  2. Save directly to `public/videos/services-hero.mp4` (optional poster: `public/videos/posters/services-hero.jpg`).
  3. Open `src/data/videos.ts`, locate `VIDEO_ASSETS.SERVICES_HERO_VIDEO` (`src: "/videos/services-hero.mp4"`), change `status: "placeholder"` to `status: "ready"`, and optionally set `posterSrc: "/videos/posters/services-hero.jpg"` for `src/components/media/VideoPlaceholder.tsx`.
  4. Verify `/services` renders smoothly across desktop and mobile with crisp headline legibility and automatic fallback to poster frame when `prefers-reduced-motion` is enabled.

---

## 4. Post-Generation Encoding & QA Pipeline

Before dropping generated Google Flow / Veo renders into `public/videos/`, normalize every asset with FFmpeg so streaming playback starts instantly with zero audio bloat or browser compatibility issues:

### 4.1 Standard Web-Optimized MP4 Transcode (H.264 + FastStart, Silent)
```bash
# Desktop 16:9 example (target <= 6–8 MB)
ffmpeg -i raw-veo-render.mp4 \
  -an -c:v libx264 -profile:v high -level 4.1 \
  -pix_fmt yuv420p -crf 22 -preset slow \
  -movflags +faststart \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24" \
  public/videos/home-hero-desktop.mp4

# Mobile 9:16 example (target <= 5 MB)
ffmpeg -i raw-veo-mobile.mp4 \
  -an -c:v libx264 -profile:v high -level 4.1 \
  -pix_fmt yuv420p -crf 23 -preset slow \
  -movflags +faststart \
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=24" \
  public/videos/home-hero-mobile.mp4

# Portrait 4:5 hover card example (target <= 3.5 MB)
ffmpeg -i raw-veo-card.mp4 \
  -an -c:v libx264 -profile:v high -level 4.1 \
  -pix_fmt yuv420p -crf 23 -preset slow \
  -movflags +faststart \
  -vf "scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350,fps=24" \
  public/videos/home-ebay-commerce.mp4
```

### 4.2 High-Quality Poster Frame Extraction
```bash
ffmpeg -ss 00:00:01 -i public/videos/home-hero-desktop.mp4 \
  -frames:v 1 -q:v 2 \
  public/videos/posters/home-hero-desktop.jpg
```

### 4.3 Pre-Launch Video QA Checklist
- [ ] All 7 filenames match the exact canonical paths in `public/videos/`.
- [ ] Zero audio tracks present (`-an`) so browser autoplay policies never block playback.
- [ ] `moov` atom relocated to file start (`+faststart`) for sub-second First Frame playback.
- [ ] Zero embedded text, watermarks, trademarked logos (`eBay` / `Google`), or prohibited sci-fi/AI imagery visible in any frame.
- [ ] All 7 clips maintain WCAG `>= 7:1` headline contrast behind their directional dark-navy scrims.
- [ ] `prefers-reduced-motion: reduce` cleanly halts playback and displays static poster frames.
