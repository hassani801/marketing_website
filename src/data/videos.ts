export type VideoId =
  | "HOME_HERO_VIDEO"
  | "HOME_HERO_VIDEO_MOBILE"
  | "HOME_APPROACH_ZOOM_VIDEO"
  | "HOME_EBAY_COMMERCE_VIDEO"
  | "HOME_ADSENSE_PUBLISHING_VIDEO"
  | "ABOUT_HERO_VIDEO"
  | "SERVICES_HERO_VIDEO"
  | "SERVICES_EBAY_VIDEO"
  | "SERVICES_ADSENSE_VIDEO"
  | "SERVICES_UPCOMING_VIDEO";

export type VideoAspectRatio = "16:9" | "9:16" | "4:5";

export type VideoVisualTheme =
  | "architectural-horizon"
  | "architectural-vertical"
  | "global-network"
  | "commerce-operations"
  | "editorial-publishing"
  | "executive-atelier"
  | "structured-capability";

export interface VideoAssetSpec {
  id: VideoId;
  page: "Home" | "About" | "Services";
  location: string;
  aspectRatio: VideoAspectRatio;
  src: string;
  posterSrc?: string;
  /**
   * Keep as "placeholder" until the generated Google Flow / Veo MP4 file is
   * placed at `public${src}`. Changing to "ready" activates native HTML5 video
   * playback with seamless fallback.
   */
  status: "placeholder" | "ready";
  description: string;
  sceneLabel: string;
  visualTheme: VideoVisualTheme;
  recommendedDuration: string;
  resolution: string;
}

export const VIDEO_ASSETS: Record<VideoId, VideoAssetSpec> = {
  HOME_HERO_VIDEO: {
    id: "HOME_HERO_VIDEO",
    page: "Home",
    location: "Home Hero (Desktop)",
    aspectRatio: "16:9",
    src: "/videos/home-hero-desktop.mp4",
    posterSrc: "/videos/posters/home-hero-desktop.jpg",
    status: "ready",
    description:
      "Cinematic slow-gliding dusk architectural footage over a modern financial district with deep navy skies and refined teal architectural reflections.",
    sceneLabel: "Cinematic Business Architecture — Desktop Loop",
    visualTheme: "architectural-horizon",
    recommendedDuration: "10–14s seamless loop",
    resolution: "3840x2160 (4K) / 1920x1080 web master",
  },
  HOME_HERO_VIDEO_MOBILE: {
    id: "HOME_HERO_VIDEO_MOBILE",
    page: "Home",
    location: "Home Hero (Mobile Portrait)",
    aspectRatio: "9:16",
    src: "/videos/home-hero-mobile.mp4",
    posterSrc: "/videos/posters/home-hero-mobile.jpg",
    status: "ready",
    description:
      "Vertical cinematic twilight ascent along minimalist glass-and-stone financial towers framed with clean lower-third negative space for typography.",
    sceneLabel: "Vertical Architectural Ascent — Mobile Loop",
    visualTheme: "architectural-vertical",
    recommendedDuration: "8–12s seamless loop",
    resolution: "1080x1920 portrait web master",
  },
  HOME_APPROACH_ZOOM_VIDEO: {
    id: "HOME_APPROACH_ZOOM_VIDEO",
    page: "Home",
    location: "Home — Digital Asset Management Approach",
    aspectRatio: "16:9",
    src: "/videos/home-approach-zoom.mp4",
    posterSrc: "/videos/posters/home-approach-zoom.jpg",
    status: "ready",
    description:
      "Composed wide-angle studio cinematography of an executive operations desk, minimalist screens displaying clean geometric line charts, and warm architectural shadows.",
    sceneLabel: "Executive Operations & Asset Stewardship",
    visualTheme: "global-network",
    recommendedDuration: "8–12s seamless loop",
    resolution: "2560x1440 / 1920x1080 web master",
  },
  HOME_EBAY_COMMERCE_VIDEO: {
    id: "HOME_EBAY_COMMERCE_VIDEO",
    page: "Home",
    location: "Home — Operational Scope (eBay Commerce)",
    aspectRatio: "4:5",
    src: "/videos/home-ebay-commerce.mp4",
    posterSrc: "/videos/posters/home-ebay-commerce.jpg",
    status: "ready",
    description:
      "Portrait-framed modern fulfillment and digital commerce workspace showing structured inventory curation, refined packaging discipline, and calm navy lighting.",
    sceneLabel: "Digital Commerce & Fulfillment Discipline",
    visualTheme: "commerce-operations",
    recommendedDuration: "6–10s seamless loop",
    resolution: "1080x1350 (4:5) web master",
  },
  HOME_ADSENSE_PUBLISHING_VIDEO: {
    id: "HOME_ADSENSE_PUBLISHING_VIDEO",
    page: "Home",
    location: "Home — Operational Scope (Google AdSense Publishing)",
    aspectRatio: "4:5",
    src: "/videos/home-adsense-publishing.mp4",
    posterSrc: "/videos/posters/home-adsense-publishing.jpg",
    status: "ready",
    description:
      "Portrait-framed editorial publishing studio bathed in deep navy twilight with subtle teal desk lighting, clean typography layouts, and calm analytical focus.",
    sceneLabel: "Editorial Publishing & Digital Media Assets",
    visualTheme: "editorial-publishing",
    recommendedDuration: "6–10s seamless loop",
    resolution: "1080x1350 (4:5) web master",
  },
  ABOUT_HERO_VIDEO: {
    id: "ABOUT_HERO_VIDEO",
    page: "About",
    location: "About Page — Editorial Hero",
    aspectRatio: "16:9",
    src: "/videos/about-hero.mp4",
    posterSrc: "/videos/posters/about-hero.jpg",
    status: "ready",
    description:
      "Quiet architectural interior of a refined European-inspired glass-and-slate workspace with slow daylight movement across clean structural geometry.",
    sceneLabel: "Refined Architectural Interior — About Hero",
    visualTheme: "executive-atelier",
    recommendedDuration: "8–12s seamless loop",
    resolution: "1920x1080 web master",
  },
  SERVICES_HERO_VIDEO: {
    id: "SERVICES_HERO_VIDEO",
    page: "Services",
    location: "Services Page — Editorial Hero",
    aspectRatio: "16:9",
    src: "/videos/services-hero.mp4",
    posterSrc: "/videos/posters/services-hero.jpg",
    status: "ready",
    description:
      "Abstract aerial perspective of illuminated global trade corridors and disciplined urban geometry graded in Crestora dark navy and restrained teal highlights.",
    sceneLabel: "Global Commerce & Infrastructure — Services Hero",
    visualTheme: "structured-capability",
    recommendedDuration: "8–12s seamless loop",
    resolution: "1920x1080 web master",
  },
  SERVICES_EBAY_VIDEO: {
    id: "SERVICES_EBAY_VIDEO",
    page: "Services",
    location: "Services — eBay Store Management",
    aspectRatio: "9:16",
    src: "/videos/services-ebay.mp4",
    posterSrc: "/videos/posters/services-ebay.jpg",
    status: "ready",
    description: "A person placing a parcel on a packing table in a bright, orderly stockroom.",
    sceneLabel: "Stockroom operations",
    visualTheme: "commerce-operations",
    recommendedDuration: "8s seamless loop",
    resolution: "720x1280 web master",
  },
  SERVICES_ADSENSE_VIDEO: {
    id: "SERVICES_ADSENSE_VIDEO",
    page: "Services",
    location: "Services — Google AdSense Asset Management",
    aspectRatio: "9:16",
    src: "/videos/services-adsense.mp4",
    posterSrc: "/videos/posters/services-adsense.jpg",
    status: "ready",
    description: "A writing desk at dawn with a laptop and steam rising from a cup of tea.",
    sceneLabel: "Editorial desk at dawn",
    visualTheme: "editorial-publishing",
    recommendedDuration: "8s seamless loop",
    resolution: "720x1280 web master",
  },
  SERVICES_UPCOMING_VIDEO: {
    id: "SERVICES_UPCOMING_VIDEO",
    page: "Services",
    location: "Services — Upcoming Digital Assets",
    aspectRatio: "16:9",
    src: "/videos/services-upcoming.mp4",
    posterSrc: "/videos/posters/services-upcoming.jpg",
    status: "ready",
    description: "Sunrise light crossing an empty, newly finished office floor.",
    sceneLabel: "Space prepared for what comes next",
    visualTheme: "structured-capability",
    recommendedDuration: "8s seamless loop",
    resolution: "1920x1080 web master",
  },
};
