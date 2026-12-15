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
    alt: "Hands writing the address label on a wrapped parcel",
    ratio: "4:5",
  },
  focusPublishing: {
    src: "/images/about/focus-publishing.jpg",
    alt: "A laptop with an article on screen, beside coffee and printed pages",
    ratio: "4:5",
  },
  focusOwners: {
    src: "/images/about/focus-owners.jpg",
    alt: "Two people discussing a printed plan at a table",
    ratio: "4:5",
  },
  focusProducts: {
    src: "/images/services/wall-products.jpg",
    alt: "Household products arranged on a wooden table",
    ratio: "4:5",
  },
  focusReporting: {
    src: "/images/about/focus-reporting.jpg",
    alt: "A printed report with charts, a pen and glasses",
    ratio: "4:5",
  },
  gallery1: {
    src: "/images/about/gallery-1.jpg",
    alt: "A long desk by tall windows in morning light",
    ratio: "4:5",
  },
  gallery2: {
    src: "/images/about/gallery-2.jpg",
    alt: "A person with a cup looking over a city at sunrise",
    ratio: "4:5",
  },
  gallery3: {
    src: "/images/about/gallery-3.jpg",
    alt: "Shelves with labelled storage boxes and folded cartons",
    ratio: "4:5",
  },
  gallery4: {
    src: "/images/about/gallery-4.jpg",
    alt: "Two armchairs and a plant in a quiet meeting corner",
    ratio: "4:5",
  },
} satisfies Record<string, ImageSlot>;
