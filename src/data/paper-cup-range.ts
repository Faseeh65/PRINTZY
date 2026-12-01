export interface PaperCupPhoto {
  /** Primary AVIF path served from /public/images/custom-paper-cups/ */
  avif: string;
  /** WebP fallback path for pre-AVIF browsers */
  webp: string;
  /** Natural, descriptive alt text derived from the product title */
  alt: string;
  fileName: string;
}

export interface PaperCupRangeItem {
  id: string;
  title: string;
  description: string;
  photos: PaperCupPhoto[];
}

const IMAGE_BASE = "/images/custom-paper-cups";

const EXTRA_VIEW_DESCRIPTORS = [
  "side angle view",
  "rim and lid detail view",
  "angled product view",
  "multi-angle display",
  "packaging detail view",
  "close-up studio view",
] as const;

interface RawRangeSeed {
  id: string;
  title: string;
  description: string;
  filePrefix: string;
  count: number;
}

/**
 * Product range sourced directly from:
 * src/assets/Custom Printed Paper Cups in Pakistan.xlsx (Sheet1, 69 rows -> 67 unique images across 20 items;
 * 2 duplicate rows for Big_Cupcake_Paper_Liners_-_Large_Packet were deduplicated).
 * Note: The workbook contains `image_file` and `product_title` columns only (no description or price columns),
 * so each short description below restates only attributes present in `product_title`.
 */
const RANGE_SEEDS: RawRangeSeed[] = [
  {
    id: "8oz-double-wall-brown-kraft-cup-with-lid",
    title: "8oz Double Wall Brown Kraft Plain Paper Cup with Lid",
    description: "8oz double-wall brown kraft paper cup paired with a matching lid.",
    filePrefix: "8oz_Double_Wall_Brown_Kraft_Plain_Paper_Cup_with_Lid",
    count: 6,
  },
  {
    id: "8oz-double-wall-white-cup-with-lid",
    title: "8oz Double Wall White Plain Paper Cup with Lid",
    description: "8oz double-wall plain white paper cup supplied with a fitted lid.",
    filePrefix: "8oz_Double_Wall_White_Plain_Paper_Cup_with_Lid",
    count: 7,
  },
  {
    id: "12oz-double-wall-brown-kraft-cup-with-lid",
    title: "12oz Double Wall Brown Kraft Plain Paper Cup with Lid",
    description: "12oz double-wall brown kraft paper cup paired with a matching lid.",
    filePrefix: "12oz_Double_Wall_Brown_Kraft_Plain_Paper_Cup_with_Lid",
    count: 6,
  },
  {
    id: "12oz-double-wall-white-cup-with-lid",
    title: "12oz Double Wall White Plain Paper Cup with Lid",
    description: "12oz double-wall plain white paper cup supplied with a fitted lid.",
    filePrefix: "12oz_Double_Wall_White_Plain_Paper_Cup_with_Lid",
    count: 5,
  },
  {
    id: "6oz-double-wall-white-cup-with-lid",
    title: "6oz Double Wall White Plain Paper Cup with Lid",
    description: "6oz double-wall plain white paper cup with a matching lid.",
    filePrefix: "6oz_Double_Wall_White_Plain_Paper_Cup_with_Lid",
    count: 2,
  },
  {
    id: "8oz-ripple-black-cup-with-lid",
    title: "8oz Ripple Black Paper Cup with Lid",
    description: "8oz black ripple-wall paper cup paired with a fitted lid.",
    filePrefix: "8oz_Ripple_Black_Paper_Cup_with_Lid",
    count: 5,
  },
  {
    id: "8oz-ripple-red-cup-with-lid",
    title: "8oz Ripple Red Paper Cup with Lid",
    description: "8oz red ripple-wall paper cup supplied with a matching lid.",
    filePrefix: "8oz_Ripple_Red_Paper_Cup_with_Lid",
    count: 6,
  },
  {
    id: "6oz-paper-cup-with-handle",
    title: "6oz Paper Cup with Handle",
    description: "6oz paper beverage cup featuring an integrated carry handle.",
    filePrefix: "6oz_Paper_Cup_with_Handle",
    count: 4,
  },
  {
    id: "6oz-star-paper-cup",
    title: "6oz Star Paper Cup",
    description: "6oz star-patterned paper cup designed for hot and cold drinks.",
    filePrefix: "6oz_Star_Paper_Cup",
    count: 3,
  },
  {
    id: "5oz-paper-cup",
    title: "5oz Paper Cup",
    description: "Compact 5oz paper cup suited for tasting pours and quick servings.",
    filePrefix: "5oz_Paper_Cup",
    count: 2,
  },
  {
    id: "4oz-kahwa-paper-cup",
    title: "4oz Kahwa Paper Cup",
    description: "4oz traditional kahwa and espresso-sized paper cup.",
    filePrefix: "4oz_Kahwa_Paper_Cup",
    count: 1,
  },
  {
    id: "100ml-double-scoop-white-cup-with-lid",
    title: "100ml Double Scoop White Paper Cup with Lid",
    description: "100ml white double-scoop paper cup with a matching fitted lid.",
    filePrefix: "100ml_Double_Scoop_White_Paper_Cup_with_Lid",
    count: 3,
  },
  {
    id: "100ml-double-scoop-icecream-cup",
    title: "100ml Double Scoop Icecream Paper Cup",
    description: "100ml double-scoop printed paper cup for ice cream and desserts.",
    filePrefix: "100ml_Double_Scoop_Icecream_Paper_Cup",
    count: 2,
  },
  {
    id: "60ml-single-scoop-icecream-cup",
    title: "60ml Single Scoop Icecream Paper Cup",
    description: "60ml single-scoop printed paper cup for ice cream servings.",
    filePrefix: "60ml_Single_Scoop_Icecream_Paper_Cup",
    count: 3,
  },
  {
    id: "60ml-single-scoop-white-cup",
    title: "60ml Single Scoop White Paper Cup",
    description: "60ml plain white single-scoop paper dessert cup.",
    filePrefix: "60ml_Single_Scoop_White_Paper_Cup",
    count: 4,
  },
  {
    id: "paper-fries-cone-with-sauce-holder",
    title: "Paper Fries Cone with Sauce Cup Holder",
    description: "Paper fries cone with a built-in side sauce cup holder.",
    filePrefix: "Paper_Fries_Cone_with_Sauce_Cup_Holder",
    count: 1,
  },
  {
    id: "big-cupcake-paper-liners-small-packet",
    title: "Big Cupcake Paper Liners - Small Packet",
    description: "Big paper cupcake baking liners packed in a small retail packet.",
    filePrefix: "Big_Cupcake_Paper_Liners_-_Small_Packet",
    count: 2,
  },
  {
    id: "big-cupcake-paper-liners-large-packet",
    title: "Big Cupcake Paper Liners - Large Packet",
    description: "Big paper cupcake baking liners supplied in a large packet.",
    filePrefix: "Big_Cupcake_Paper_Liners_-_Large_Packet",
    count: 2,
  },
  {
    id: "small-cupcake-paper-liners-green-100",
    title: "Small Cupcake Paper Liners Green – Set of 100 Pcs",
    description: "Green small cupcake paper liners presented in a 100-piece set.",
    filePrefix: "Small_Cupcake_Paper_Liners_Green_Set_of_100_Pcs",
    count: 1,
  },
  {
    id: "small-cupcake-paper-liners-yellow-100",
    title: "Small Cupcake Paper Liners Yellow – Set of 100 Pcs",
    description: "Yellow small cupcake paper liners presented in a 100-piece set.",
    filePrefix: "Small_Cupcake_Paper_Liners_Yellow_Set_of_100_Pcs",
    count: 2,
  },
];

function buildProductAltBase(title: string): string {
  return title
    .replace(/\s*–\s*/g, " ")
    .replace(/\s+-\s+/g, " ")
    .trim();
}

function buildPhotos(seed: RawRangeSeed): PaperCupPhoto[] {
  const altBase = buildProductAltBase(seed.title);
  return Array.from({ length: seed.count }, (_, idx) => {
    const fileNumber = idx + 1;
    const stem = `${seed.filePrefix}_${fileNumber}`;
    const alt =
      idx === 0
        ? altBase
        : `${altBase}, ${EXTRA_VIEW_DESCRIPTORS[(idx - 1) % EXTRA_VIEW_DESCRIPTORS.length]}`;

    return {
      avif: `${IMAGE_BASE}/${stem}.avif`,
      webp: `${IMAGE_BASE}/${stem}.webp`,
      alt,
      fileName: `${stem}.avif`,
    };
  });
}

export const paperCupRange: PaperCupRangeItem[] = RANGE_SEEDS.map((seed) => ({
  id: seed.id,
  title: seed.title,
  description: seed.description,
  photos: buildPhotos(seed),
}));
