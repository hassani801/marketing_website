CRESTORA DIGITAL — VIDEO ASSETS DROP-IN DIRECTORY
=================================================

Drop your separately generated Google Flow / Veo MP4 videos into this directory
using the exact filenames defined in VIDEO_ASSET_PLAN.md and src/data/videos.ts:

1. HOME_HERO_VIDEO              -> public/videos/home-hero-desktop.mp4        (16:9)
2. HOME_HERO_VIDEO_MOBILE       -> public/videos/home-hero-mobile.mp4         (9:16)
3. HOME_APPROACH_ZOOM_VIDEO     -> public/videos/home-approach-zoom.mp4       (16:9)
4. HOME_EBAY_COMMERCE_VIDEO     -> public/videos/home-ebay-commerce.mp4       (4:5)
5. HOME_ADSENSE_PUBLISHING_VIDEO-> public/videos/home-adsense-publishing.mp4  (4:5)
6. ABOUT_HERO_VIDEO             -> public/videos/about-hero.mp4               (16:9)
7. SERVICES_HERO_VIDEO          -> public/videos/services-hero.mp4            (16:9)

After adding any MP4 file, open src/data/videos.ts and switch that entry's
status from "placeholder" to "ready" (and optionally provide a matching poster
image path). The VideoPlaceholder component will immediately play the native
looping background video with full overlay treatment and reduced-motion support.
