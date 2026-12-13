# Crestora Digital — Video & Image Generation Prompts

These prompts match the redesigned site (ad.boutique-style): calm, photographic, natural light and warm-neutral tones, with navy and teal only as small accents. They replace the darker navy direction in `VIDEO_ASSET_PLAN.md`.

They work in Google Flow / Veo, Runway, Kling, Sora, Midjourney and similar tools. Paste the **style block** after every prompt.

---

## Style block (add to every prompt)

> Cinematic documentary photography, natural daylight, soft contrast, muted warm-neutral palette (stone, warm grey, soft beige, charcoal) with a very subtle deep-navy and teal-green accent, shallow depth of field, gentle 35mm film grain, calm and premium, slow steady camera movement. No text, no captions, no logos, no brand marks, no readable screens, no watermarks, no recognisable faces looking at camera.

## Avoid (negative prompt, if your tool has one)

> text, letters, logos, eBay logo, Google logo, watermark, readable UI, neon, cyberpunk, holograms, robots, glowing AI brain, purple gradient, stock-photo handshake, thumbs up, fast cuts, shaky cam, oversaturated, cartoon, 3D render look

**Why no faces looking at camera:** the site's content rules forbid invented team members or clients. People seen from behind, as silhouettes, as hands, or out of focus are fine.

---

## Videos (7)

Export as MP4 (H.264), muted, seamless loop, 8–12 s, 24 fps. Keep files under ~6 MB (desktop) or ~3 MB (mobile and cards).

### 1. Home hero, desktop — `public/videos/home-hero-desktop.mp4` (16:9, 1920×1080)
Headline sits **bottom-left**, so keep the lower-left of the frame darker and uncluttered.

> A slow, steady dolly forward through a long, quiet, sunlit corridor of a modern stone-and-glass office building in the early morning. Tall windows on the right cast soft parallel bands of light across a pale stone floor. A single person in a light-coloured suit walks calmly away from camera far down the corridor, small in frame and out of focus. Walls in warm white plaster and oak; the lower third of the frame falls into soft shadow. Seamless 10-second loop.

### 2. Home hero, mobile — `public/videos/home-hero-mobile.mp4` (9:16, 1080×1920)
Text covers the **bottom 45 %**; the top half carries the image.

> Vertical shot. Slow upward tilt along the facade of a minimalist stone-and-glass building at soft golden hour, sky fading from warm haze to pale blue, gentle sunlight flaring at the top edge. The bottom half of the frame is a calm, darker, out-of-focus foreground (shaded stone wall and soft grass). Seamless 8-second loop.

### 3. Approach (scroll-to-zoom) — `public/videos/home-approach-zoom.mp4` (16:9, 2560×1440)
Grows to full screen; large text sits **bottom-left**.

> A calm, beautifully lit owner's study in late afternoon: an oak desk by a large window, a closed laptop, a neat stack of shipping boxes wrapped in brown paper, a printed monthly report with simple line charts (illegible), a ceramic coffee cup. Warm sunlight moves slowly across the desk through window blinds, casting soft stripes. Very slow push-in. The bottom-left quarter stays in soft shadow. Seamless 10-second loop.

### 4. eBay store management card — `public/videos/home-ebay-commerce.mp4` (4:5, 1080×1350)
A label sits **bottom-left** over the image.

> Portrait framing. Close, tactile shot of hands carefully packing a product into a clean kraft-paper box on a light oak packing table in a bright, orderly small warehouse. Neat shelves of labelled boxes softly out of focus behind (labels unreadable). Soft daylight from a high window, calm deliberate movements, slow gentle drift. Seamless 8-second loop.

### 5. Google AdSense publishing card — `public/videos/home-adsense-publishing.mp4` (4:5, 1080×1350)

> Portrait framing. A quiet editorial workspace: a person seen from behind and slightly out of focus writing in a notebook beside a laptop showing a soft, blurred article layout (no readable text), a desk lamp, printed page proofs and a cup of tea. Muted morning light through linen curtains, a single small teal-green object (a pen or notebook) as an accent. Slow lateral slide. Seamless 8-second loop.

### 6. Services hero (also the "Upcoming Digital Assets" card) — `public/videos/services-hero.mp4` (16:9, 1920×1080)
Centre the subject so it still works when cropped to a 4:5 card.

> Slow aerial drift over an orderly logistics and business district at soft dawn: clean rooftops, quiet streets and a distant river, light morning haze, warm sun rising on the horizon. Calm, structured geometry, no motion blur, no vehicles in focus. Seamless 12-second loop.

### 7. About hero — `public/videos/about-hero.mp4` (16:9, 1920×1080)
Headline sits **bottom-left**.

> A serene, light-filled meeting room with a long oak table, linen chairs and large windows onto a terrace with greenery. Afternoon sunlight and soft shadows of leaves move slowly over the table. Two people seen from behind at the far end are reviewing printed documents, softly out of focus. Very slow dolly sideways. The lower third is calm and slightly darker. Seamless 10-second loop.

---

## Images

### A. Video posters (one per video above)
Shown while the video loads. Generate a **still** with the same prompt plus *"single photograph, sharp, no motion blur"*, at the same aspect ratio. Save it as JPG (about 200 KB) in `public/videos/posters/`, named like the video, for example `home-hero-desktop.jpg`.

### B. Insights article covers (16:10, 1600×1000) — `public/images/insights/`

1. **`ebay-wholesale-vs-dropshipping.jpg`**
   > Two contrasting scenes side by side in one photograph: on the left, neat stacked wholesale cartons on a pallet in a bright warehouse; on the right, a single parcel on a doorstep in soft daylight. Minimal, editorial, centred composition.
2. **`digital-asset-management-fundamentals.jpg`**
   > Top-down flat lay on a pale stone desk: a closed laptop, an open ledger notebook with simple hand-drawn diagrams, a fountain pen, a small plant and a teal paperclip. Soft daylight, minimal and orderly.
3. **`building-sustainable-digital-businesses.jpg`**
   > A young olive tree in a terracotta pot on a sunny windowsill beside a laptop and a neat stack of books, morning light, calm and hopeful, lots of negative space.
4. **`understanding-online-business-operations.jpg`**
   > A tidy desk at golden hour with a printed weekly checklist (illegible), a calendar, a phone face-down and a coffee cup, shot at a 45-degree angle, warm and focused.

### C. Social share image (1200×630) — `public/og-image.jpg`

> Wide editorial photograph of a sunlit minimalist stone-and-glass office corridor, calm and premium, with large empty space on the left for a headline. Warm-neutral tones, subtle deep-navy shadows.

Add the words "Crestora Digital — Connecting Capital with Capability." yourself in a design tool. Don't let the image generator add text.

---

## Installing the files

1. Put each video in `public/videos/` with the exact filename shown.
2. In `src/data/videos.ts`, change that video's `status` from `"placeholder"` to `"ready"`. Optionally add `posterSrc: "/videos/posters/<name>.jpg"`.
3. Article covers and the social image need a small code change to be shown.
