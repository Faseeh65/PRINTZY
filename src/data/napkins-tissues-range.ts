import type { ProductRangeItem } from "@/components/site/product-range-gallery";

const IMAGE_BASE = "/images/custom-napkins-tissues";

export interface NapkinRangeSeed {
  slug: string;
  title: string;
  fileName: string;
  width: number;
  height: number;
  fit: "cover" | "contain";
  alt: string;
}

/**
 * Source assets preserved untouched in src/assets/Custom Napkins & Tissues/.
 * Served copies live under /public/images/custom-napkins-tissues/ with AVIF + WebP fallback.
 */
const NAPKIN_SEEDS: NapkinRangeSeed[] = [
  {
    slug: "2-ply-table-napkin",
    title: "2-Ply Table Napkin",
    fileName: "2-ply-table-napkin.avif",
    width: 580,
    height: 527,
    fit: "contain",
    alt: "Fanned stack of plain white embossed 2-ply paper table napkins on a white studio background",
  },
  {
    slug: "coffee-napkin",
    title: "Branded Coffee Napkin",
    fileName: "coffee-napkin.avif",
    width: 1080,
    height: 1080,
    fit: "cover",
    alt: "Custom logo printed white embossed coffee napkins resting on a wooden cafe table beside a cup",
  },
  {
    slug: "coffee-napkin-logo",
    title: "Custom Logo Coffee Napkin",
    fileName: "coffee-napkin-logo.avif",
    width: 1080,
    height: 1080,
    fit: "cover",
    alt: "Embossed white square cocktail napkin printed with a custom gold emblem and cafe logo on a dark plate",
  },
  {
    slug: "coffee-napkin-clean",
    title: "Plain Napkin Stack",
    fileName: "coffee-napkin-clean.avif",
    width: 1080,
    height: 1080,
    fit: "cover",
    alt: "Neat tall stack of plain white textured square paper napkins lifted by hand on a marble counter",
  },
  {
    slug: "table-napkin-tissue-paper",
    title: "Table Napkin Tissue Paper",
    fileName: "table-napkin-tissue-paper.avif",
    width: 668,
    height: 667,
    fit: "cover",
    alt: "Fanned stack of white embossed table napkins beside silver cutlery on a wooden dining table",
  },
];

export const napkinsTissuesRange: ProductRangeItem[] = NAPKIN_SEEDS.map((item) => ({
  id: item.slug,
  title: item.title,
  description: "",
  photos: [
    {
      avif: `${IMAGE_BASE}/${item.fileName}`,
      webp: `${IMAGE_BASE}/${item.fileName.replace(/\.avif$/i, ".webp")}`,
      alt: item.alt,
      fileName: item.fileName,
      width: item.width,
      height: item.height,
      fit: item.fit,
    },
  ],
}));
