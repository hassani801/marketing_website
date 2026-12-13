/**
 * Still-image slots used across the inner pages.
 *
 * Every slot points at a real file in /public. Some slots currently reuse a
 * frame from another generated asset; replace the file at `src` with the
 * dedicated image described in docs/media/<page>.md (same filename) and the
 * site picks it up without a code change.
 */
export interface ImageSlot {
  src: string;
  alt: string;
  /** width / height, used for layout boxes */
  ratio: "4:5" | "3:4" | "16:9" | "1:1";
}

export const ABOUT_IMAGES = {
  focusCommerce: {
    src: "/images/about/focus-commerce.jpg",
    alt: "Hands packing a product into a kraft-paper shipping box",
    ratio: "4:5",
  },
  focusPublishing: {
    src: "/images/about/focus-publishing.jpg",
    alt: "A calm editorial workspace with notebook and laptop",
    ratio: "4:5",
  },
  focusOwners: {
    src: "/images/about/focus-owners.jpg",
    alt: "An oak desk with a printed report and shipping boxes in warm light",
    ratio: "4:5",
  },
  focusReporting: {
    src: "/images/about/focus-reporting.jpg",
    alt: "A tidy desk with a weekly checklist and coffee at golden hour",
    ratio: "4:5",
  },
  gallery1: {
    src: "/images/about/gallery-1.jpg",
    alt: "Sunlit stone-and-glass corridor in the morning",
    ratio: "4:5",
  },
  gallery2: {
    src: "/images/about/gallery-2.jpg",
    alt: "Light-filled meeting room with a long oak table",
    ratio: "4:5",
  },
  gallery3: {
    src: "/images/about/gallery-3.jpg",
    alt: "Minimalist building facade at golden hour",
    ratio: "4:5",
  },
  gallery4: {
    src: "/images/about/gallery-4.jpg",
    alt: "Young olive tree on a sunny windowsill",
    ratio: "4:5",
  },
} satisfies Record<string, ImageSlot>;
