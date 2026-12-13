# Insights page + article pages — media

The page layout follows ad.boutique's "Wissen" page:
- big heading with a dotted rule
- article count
- a featured article with a side list
- search and topic filters
- white text cards with a call-to-action box after the first row

Each article page follows their article layout:
- breadcrumb and category chip
- title
- dark "In short" box
- cover image
- sticky contents list
- body
- an inline call to action after section 2
- "Where to next?" cards

| Where | Slot | File | Ratio / size | Status |
|---|---|---|---|---|
| Featured article + article hero + home cards + link preview | cover | `public/images/insights/ebay-wholesale-vs-dropshipping.jpg` | 16:9 · 1600×900 | ✅ |
| same | cover | `public/images/insights/digital-asset-management-fundamentals.jpg` | 16:9 · 1600×900 | ✅ |
| same | cover | `public/images/insights/building-sustainable-digital-businesses.jpg` | 16:9 · 1600×900 | ✅ |
| same | cover | `public/images/insights/understanding-online-business-operations.jpg` | 16:9 · 1600×900 | ✅ |

Original prompts for these four are in `docs/FLOW_PROMPTS.md`, under "Images only".

## Template for every future article
When you add an article in `src/data/insights.ts`:
1. Generate a 16:9 cover with this template.
2. Save it as `public/images/insights/<slug>.jpg` at 1600×900.
3. Set `cover: "/images/insights/<slug>.jpg"`.

```
Editorial still-life photograph illustrating "<ARTICLE TOPIC>": <2–3 concrete objects that represent the topic, e.g. "a stack of wholesale cartons and a single parcel">, arranged calmly on a pale stone or light oak surface, soft natural daylight, lots of negative space, muted warm-neutral palette (stone, beige, warm grey) with one small teal accent object, 35mm film look, premium and minimal. No readable text, no numbers, no logos, no brand marks, no faces.
```

Ready-made covers for topics you are likely to write about next:

**Choosing products for an eBay store**
```
Editorial still-life photograph: three different well-made household products lined up on a light oak table with a small notebook beside them, soft daylight, lots of negative space, muted warm-neutral palette, one teal accent, 35mm film look. No readable text, no logos, no faces.
```

**AdSense policy and site quality**
```
Editorial still-life photograph: a laptop with a blurred clean article layout next to a printed checklist with ticks and a fountain pen on a pale stone desk, soft daylight, minimal, muted warm-neutral palette, one teal accent, 35mm film look. No readable text, no logos, no faces.
```

**How owner reporting works**
```
Editorial still-life photograph: a navy folder with a printed report showing illegible simple charts, a cup of coffee and reading glasses on an oak desk at golden hour, minimal, muted warm-neutral palette, 35mm film look. No readable text, no numbers, no logos, no faces.
```
