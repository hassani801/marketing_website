# Media per page — Crestora Digital

One file per page. Each lists every video and image slot on that page, its file path, its status, and copy-paste Google Flow prompts.

| Page | File | Status |
|---|---|---|
| Home | [home.md](home.md) | ✅ Complete: all videos and posters supplied |
| About | [about.md](about.md) | ✅ All 8 photos supplied (13 Dec 2026) |
| Services | [services.md](services.md) | ✅ 3 service videos + 3 wall stills supplied |
| Insights + articles | [insights.md](insights.md) | ✅ 4 covers supplied. Prompt template for future articles |
| Contact | [contact.md](contact.md) | ✅ Desk photo supplied and shown beside the direct-contact buttons |

**Status key**
- ✅ supplied
- 🔁 temporary: the site uses a crop of another asset; replace the file and keep its name
- ❌ needed
- ➕ optional

## How to add or replace a file
1. Generate the asset in Flow. Images: **Create image**. Videos: **Create image**, then **Frames to Video** with that image as the start frame.
2. Save it at the exact path shown, with the same filename, overwriting the old file.
3. **Videos:** put the raw Flow MP4 in `media-originals/` and ask me to re-encode it. I slow it slightly, make it loop seamlessly, remove the audio and compress it from about 3 MB to about 1.3 MB.
4. **Images:** JPG at the size shown, quality about 80. No code change is needed.

## Your current videos are 4 seconds long
Flow gave 4-second clips. I slowed them to 70 % speed and added a 1-second crossfade so they loop without a visible jump. For calmer loops, use **Extend** in Flow to make each clip 8 s, then send them again.

## Rules for every prompt (already included in each prompt below)
These come from the brand guardrails:
- No text, logos or brand marks. Never show the eBay or Google logo.
- No faces turned toward the camera. Show people from behind, as hands, or out of focus, so the images don't suggest made-up staff or clients.
- Colours: warm neutrals (stone, beige, warm grey, charcoal) with only a hint of deep navy and teal.

**Where to put new files:** drop raw Flow files into `media-originals/` (not this docs folder) and ask for them to be encoded.
