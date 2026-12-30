/**
 * Every 3D block in the scroll story and the menu: one service per block.
 * The first 27 stack into the six platform columns (2, 3, 4, 5, 6, 7 blocks);
 * the platform name sits at the base of its column. The last 9 are shared
 * operations that fold away for the chart and rejoin the closing rings.
 * Icon outlines are from lucide (ISC), 24x24 viewBox.
 */
export interface ServiceBlock {
  label: string;
  group: "vinted" | "etsy" | "youtube" | "adsense" | "tiktok" | "ebay" | "ops";
  paths: string[];
}

/** Blocks per column in the Reporting chart, left to right. */
export const BLOCK_COLUMNS = [2, 3, 4, 5, 6, 7];

export const SERVICE_BLOCKS: ServiceBlock[] = [
  { label: "Vinted", group: "vinted", paths: ["M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"] },
  { label: "Resale", group: "vinted", paths: ["M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5","M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12","m14 16-3 3 3 3","M8.293 13.596 7.196 9.5 3.1 10.598","m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843","m13.378 9.633 4.096 1.098 1.097-4.096"] },
  { label: "Etsy", group: "etsy", paths: ["M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z","M13 6.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0","M17 10.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0","M6 12.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0","M8 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0"] },
  { label: "Etsy SEO", group: "etsy", paths: ["M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z","M7 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0"] },
  { label: "Print on Demand", group: "etsy", paths: ["M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6","M7 14h10a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z"] },
  { label: "YouTube", group: "youtube", paths: ["M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0","M10 8 16 12 10 16 10 8z"] },
  { label: "Scripts", group: "youtube", paths: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z","M14 2v4a2 2 0 0 0 2 2h4","M10 9H8","M16 13H8","M16 17H8"] },
  { label: "Video Editing", group: "youtube", paths: ["M3 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","M8.12 8.12 12 12","M20 4 8.12 15.88","M3 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","M14.8 14.8 20 20"] },
  { label: "Thumbnails", group: "youtube", paths: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2z","M7 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"] },
  { label: "AdSense", group: "adsense", paths: ["M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z","M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8","M12 18V6"] },
  { label: "Websites", group: "adsense", paths: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2z","M10 4v4","M2 8h20","M6 4v4"] },
  { label: "SEO Content", group: "adsense", paths: ["M12 20h9","M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"] },
  { label: "AdSense Review", group: "adsense", paths: ["M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z","M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2","m9 14 2 2 4-4"] },
  { label: "Ad Placement", group: "adsense", paths: ["M4 3h16a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z","M4 14h7a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-7a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z","M17 14h3a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z"] },
  { label: "TikTok Shop", group: "tiktok", paths: ["M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z","M3 6h18","M16 10a4 4 0 0 1-8 0"] },
  { label: "Shop Setup", group: "tiktok", paths: ["m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7","M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8","M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4","M2 7h20","M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"] },
  { label: "Creators", group: "tiktok", paths: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2","M16 3.128a4 4 0 0 1 0 7.744","M22 21v-2a4 4 0 0 0-3-3.87","M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"] },
  { label: "Affiliates", group: "tiktok", paths: ["m11 17 2 2a1 1 0 1 0 3-3","m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4","m21 3 1 11h-2","M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3","M3 4h8"] },
  { label: "Shipping", group: "tiktok", paths: ["M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2","M15 18H9","M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14","M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"] },
  { label: "Promotion", group: "tiktok", paths: ["m3 11 18-5v12L3 14v-3z","M11.6 16.8a3 3 0 1 1-5.8-1.6"] },
  { label: "eBay", group: "ebay", paths: ["M7 21a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M18 21a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"] },
  { label: "Listings", group: "ebay", paths: ["m3 17 2 2 4-4","m3 7 2 2 4-4","M13 6h8","M13 12h8","M13 18h8"] },
  { label: "Research", group: "ebay", paths: ["M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14","m7.5 4.27 9 5.15","M3.29 7 12 12 20.71 7","M12 22L12 12","M16 15.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0","M20.27 17.27 22 19"] },
  { label: "Orders", group: "ebay", paths: ["m16 16 2 2 4-4","M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14","m7.5 4.27 9 5.15","M3.29 7 12 12 20.71 7","M12 22L12 12"] },
  { label: "Account Health", group: "ebay", paths: ["M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z","m9 12 2 2 4-4"] },
  { label: "Feedback", group: "ebay", paths: ["M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"] },
  { label: "Defect Rate", group: "ebay", paths: ["m12 14 4-4","M3.34 19a10 10 0 1 1 17.32 0"] },
  { label: "MC011", group: "ops", paths: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z","M12 9v4","M12 17h.01"] },
  { label: "MC999", group: "ops", paths: ["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z","M9 12h6a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z","M10 12v-2a2 2 0 1 1 4 0v2"] },
  { label: "Inventory", group: "ops", paths: ["M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z","m7 16.5-4.74-2.85","m7 16.5 5-3","M7 16.5v5.17","M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z","m17 16.5-5-3","m17 16.5 4.74-2.85","M17 16.5v5.17","M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z","M12 8 7.26 5.15","m12 8 4.74-2.85","M12 13.5V8"] },
  { label: "Pricing", group: "ops", paths: ["M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0","M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8","M12 18V6"] },
  { label: "Suppliers", group: "ops", paths: ["M12 16h.01","M16 16h.01","M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z","M8 16h.01"] },
  { label: "Support", group: "ops", paths: ["M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z","M21 16v2a4 4 0 0 1-4 4h-5"] },
  { label: "Returns", group: "ops", paths: ["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"] },
  { label: "Reports", group: "ops", paths: ["M3 3v16a2 2 0 0 0 2 2h16","M18 17V9","M13 17V5","M8 17v-3"] },
  { label: "Keywords", group: "ops", paths: ["m21 21-4.34-4.34","M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"] },
];

/** Where a click on a block leads. */
export const BLOCK_GROUP_HREF: Record<ServiceBlock["group"], string> = {
  ebay: "/services/ebay-store-management",
  adsense: "/services/google-adsense",
  tiktok: "/services/tiktok-shop-management",
  etsy: "/services/upcoming-assets",
  youtube: "/services/upcoming-assets",
  vinted: "/services/upcoming-assets",
  ops: "/services",
};
