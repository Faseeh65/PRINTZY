import type { ProductRangeItem } from "@/components/site/product-range-gallery";

const IMAGE_BASE = "/images/cup-sleeves-stickers";

export type CupSleeveStickerCategory = "Cup Sleeves" | "Stickers";

export interface CupSleeveStickerSeed {
  slug: string;
  title: string;
  category: CupSleeveStickerCategory;
  fileName: string;
  image: string;
  width: number;
  height: number;
  fit: "cover" | "contain";
  alt: string;
}

/**
 * Clean copies preserved in src/assets/cup-sleeves-stickers/ (originals in src/assets/New folder/ untouched).
 * Optimized AVIF + WebP assets live under /public/images/cup-sleeves-stickers/.
 */
export const cupSleevesAndStickersCatalog: CupSleeveStickerSeed[] = [
  {
    slug: "custom-printed-cup-sleeves",
    title: "Custom Printed Cup Sleeves",
    category: "Cup Sleeves",
    fileName: "custom-printed-cup-sleeves.avif",
    image: `${IMAGE_BASE}/custom-printed-cup-sleeves.webp`,
    width: 447,
    height: 447,
    fit: "contain",
    alt: "Custom printed takeaway coffee cup sleeves with green coffee-bean pattern shown wrapped on white lidded cups and laid flat",
  },
  {
    slug: "round-takeaway-packaging-stickers",
    title: "Round Takeaway Packaging Stickers",
    category: "Stickers",
    fileName: "round-takeaway-packaging-stickers.avif",
    image: `${IMAGE_BASE}/round-takeaway-packaging-stickers.webp`,
    width: 1080,
    height: 1080,
    fit: "cover",
    alt: "Roll of custom round illustrated burger packaging stickers alongside a kraft paper takeaway bag and paper coffee cup sealed with branded stickers",
  },
];

function toProductRangeItem(item: CupSleeveStickerSeed): ProductRangeItem {
  return {
    id: item.slug,
    title: item.title,
    description: "",
    photos: [
      {
        avif: `${IMAGE_BASE}/${item.fileName}`,
        webp: item.image,
        alt: item.alt,
        fileName: item.fileName,
        width: item.width,
        height: item.height,
        fit: item.fit,
      },
    ],
  };
}

export const cupSleevesRange: ProductRangeItem[] = cupSleevesAndStickersCatalog
  .filter((item) => item.category === "Cup Sleeves")
  .map(toProductRangeItem);

export const packagingStickersRange: ProductRangeItem[] = cupSleevesAndStickersCatalog
  .filter((item) => item.category === "Stickers")
  .map(toProductRangeItem);
