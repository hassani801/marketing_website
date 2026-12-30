import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP decodes several times faster than AVIF, which matters while scrolling.
    formats: ["image/webp"],
  },
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/services/ebay", destination: "/services/ebay-store-management", permanent: true },
      { source: "/services/adsense", destination: "/services/google-adsense", permanent: true },
      { source: "/services/upcoming", destination: "/services/upcoming-assets", permanent: true },
    ];
  },
};

export default nextConfig;
