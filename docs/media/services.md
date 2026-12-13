# Services page — media

The page layout follows ad.boutique's "Leistungen" page:
- hero
- "Which service do I need?" table
- scroll statement
- tilted video wall ("What does our work look like?")
- one section per service
- process
- how working together starts
- form
- "Where to next?"

| Section | Slot | File | Ratio | Status |
|---|---|---|---|---|
| Hero | video | `public/videos/services-hero.mp4` (+ poster) | 16:9 | ✅ |
| eBay Store Management section | video | `public/videos/services-ebay.mp4` | 9:16 | ✅ supplied |
| Google AdSense section | video | `public/videos/services-adsense.mp4` | 9:16 | ✅ supplied |
| Upcoming Digital Assets section | video | `public/videos/services-upcoming.mp4` | 16:9 | ✅ supplied |
| Work wall (15 tiles) | 7 videos + 8 stills | all existing videos, posters, Insights covers and About images | 3:4 | ✅ |

Everything works now. The prompts below are **optional (➕)**. They give each service its own footage instead of reusing Home clips, so the wall repeats less. Make each in Flow: **Create image** (9:16), then **Frames to Video**.

---

### ➕ services-ebay.mp4 — eBay section, 9:16
**IMAGE**
```
Vertical photograph of a bright, orderly small e-commerce stockroom: labelled shelves of neatly stacked kraft boxes, a packing table with tape dispenser and a laptop showing a blurred order list, soft daylight from high windows. A person seen from behind carries a box toward the table. Muted warm-neutral palette, shallow depth of field, 35mm film grain, calm and organised. No readable text, no logos, no faces.
```
**VIDEO**
```
Slow forward glide along the shelves toward the packing table, the person calmly places the box down. Soft daylight, calm and deliberate, no cuts, no camera shake, no text, no logos. Ambient silence, no music.
```

### ➕ services-adsense.mp4 — AdSense section, 9:16
**IMAGE**
```
Vertical photograph of a minimalist writing desk at dawn: an open laptop showing a softly blurred long-form article layout, a printed content calendar with illegible handwriting, a cup of tea and a desk lamp, a window with soft blue morning light. Muted warm-neutral palette with a small teal accent, shallow depth of field, 35mm film grain. No readable text, no logos, no people.
```
**VIDEO**
```
Very slow push-in toward the laptop while morning light gradually warms across the desk and a wisp of steam rises from the tea. Calm, no cuts, no camera shake, no text, no logos. Ambient silence, no music.
```

### ➕ services-upcoming.mp4 — Upcoming Digital Assets section, 16:9
**IMAGE**
```
Wide cinematic photograph of an empty, newly finished modern office floor at sunrise: bare polished concrete, tall windows, a single oak table with a closed laptop and a rolled architectural plan, soft dust in the light, a sense of space being prepared for what comes next. Muted warm-neutral palette with deep-navy shadows, 35mm film grain, calm and hopeful. No people, no text, no logos.
```
**VIDEO**
```
Slow lateral dolly across the empty floor as sunrise light spreads across the concrete and dust drifts in the beams. Calm, premium, no cuts, no camera shake, no text, no logos. Ambient silence, no music.
```

### ➕ Extra wall tiles (3 videos, 9:16)
Use any of these, or all three. They add variety to the tilted wall.
```
Vertical close-up of a hand placing a printed shipping label on a parcel on an oak table, soft daylight, slow drift. Warm-neutral palette, 35mm film grain, no readable text, no logos, no faces.
```
```
Vertical close-up of fingers scrolling slowly on a laptop trackpad, the screen a soft blur of article thumbnails, warm desk-lamp light, slow push-in. Warm-neutral palette, 35mm film grain, no readable text, no logos, no faces.
```
```
Vertical shot of a printed report being placed into a navy folder on a stone desk, afternoon light, slow downward tilt. Warm-neutral palette, 35mm film grain, no readable text, no logos, no faces.
```

## Install
Put the raw MP4s in `media-originals/` and tell me. I'll encode them, add them to the wall and the service sections, and generate their posters.
