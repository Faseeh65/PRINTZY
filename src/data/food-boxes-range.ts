import type { ProductRangeItem, ProductRangePhoto } from "@/components/site/product-range-gallery";

const FOOD_BOXES_BASE = "/images/custom-food-boxes";

const EXTRA_VIEW_LABELS = [
  "side angle view",
  "rim and lid detail view",
  "studio product view",
] as const;

interface FoodBoxSeed {
  id: string;
  title: string;
  description: string;
  altDetail: string;
  files: string[];
}

/**
 * Product catalog sourced directly from:
 * src/assets/Custom Printed Food Boxes in Pakistan_avif/paper_bowls.xlsx (Sheet1, 31 rows -> 14 unique products).
 * Descriptions use exact copy from the Excel `description` column; prices/variants are omitted intentionally.
 */
const FOOD_BOX_SEEDS: FoodBoxSeed[] = [
  {
    id: "500ml-kraft-paper-bowl-with-lid",
    title: "500ml Kraft Paper Bowl with Lid Eco-Friendly",
    description:
      "Premium disposable paper bowl with a secure-fitting lid, designed for serving generous portions of hot or cold food.",
    altDetail: "brown kraft 500ml food paper bowl with secure fitted lid",
    files: [
      "500ml_Kraft_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_1.avif",
      "500ml_Kraft_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_2.avif",
    ],
  },
  {
    id: "500ml-white-paper-bowl-with-lid",
    title: "500ml White Paper Bowl with Lid Eco-Friendly",
    description:
      "Premium disposable paper bowl with a secure-fitting lid, designed for serving generous portions of hot or cold food.",
    altDetail: "plain white 500ml food paper bowl with secure fitted lid",
    files: [
      "500ml_White_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_1.avif",
      "500ml_White_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_2.avif",
    ],
  },
  {
    id: "1000ml-kraft-paper-bowl-with-lid",
    title: "1000ml Kraft Paper Bowl with Lid Eco-Friendly",
    description:
      "Premium disposable paper bowl with a secure-fitting lid, designed for rice meals, salads, noodles, pasta, curries, and takeaway.",
    altDetail: "1000ml brown kraft paper meal bowl with clear fitted lid",
    files: [
      "1000ml_Kraft_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_1.avif",
      "1000ml_Kraft_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_2.avif",
      "1000ml_Kraft_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_3.avif",
    ],
  },
  {
    id: "1000ml-white-paper-bowl-with-lid",
    title: "1000ml White Paper Bowl with Lid Eco-Friendly",
    description:
      "Premium disposable paper bowl with a secure-fitting lid, designed for serving generous portions of hot or cold takeaway meals.",
    altDetail: "1000ml white disposable paper meal bowl with fitted lid",
    files: [
      "1000ml_White_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_1.avif",
      "1000ml_White_Paper_Bowl_with_Lid_Eco-Friendly_eco-friendly_2.avif",
    ],
  },
  {
    id: "400ml-white-paper-bowl-with-lid",
    title: "400ml White Paper Bowl with Lid",
    description:
      "Premium-quality white paper bowl with a lid, suitable for packaging meals, snacks, desserts, salads, and side servings.",
    altDetail: "400ml white takeaway paper bowl with lid for meals and salads",
    files: ["400ml_White_Paper_Bowl_with_Lid_owl-with-lid_1.avif"],
  },
  {
    id: "300ml-white-paper-bowl-with-lid",
    title: "300ml White Paper Bowl with Lid",
    description:
      "Premium-quality white paper bowl with a fitted lid, suitable for serving snacks, desserts, salads, and side portions.",
    altDetail: "300ml white takeaway paper bowl with lid for snacks and sides",
    files: ["300ml_White_Paper_Bowl_with_Lid_l-with-lid-1_1.avif"],
  },
  {
    id: "250ml-white-paper-bowl",
    title: "250ml White Paper Bowl",
    description:
      "Premium-quality white paper bowl ideal for serving three scoops of ice cream, desserts, snacks, and treats.",
    altDetail: "250ml classic white paper dessert and ice cream bowl",
    files: [
      "250ml_White_Paper_Bowl_te-paper-cup_1.avif",
      "250ml_White_Paper_Bowl_te-paper-cup_2.avif",
    ],
  },
  {
    id: "300ml-fries-paper-bowl",
    title: "300ml Fries Paper Bowl",
    description:
      "Premium-quality 300ml paper bowl designed for serving fries and snacks across takeaway and fast-food delivery.",
    altDetail: "300ml paper fries and snack bowl for fast-food takeaway",
    files: [
      "300ml_Fries_Paper_Bowl_s-paper-bowl_1.avif",
      "300ml_Fries_Paper_Bowl_s-paper-bowl_2.avif",
    ],
  },
  {
    id: "250ml-fries-paper-bowl",
    title: "250ml Fries Paper Bowl",
    description:
      "Compact 250ml paper bowl designed for serving fries and snacks cleanly for takeaway and food-service counters.",
    altDetail: "compact 250ml paper fries and snack bowl for takeaway service",
    files: ["250ml_Fries_Paper_Bowl_paper-bowl-1_1.avif"],
  },
  {
    id: "paper-bucket-3-litre",
    title: "Paper Bucket 3 Litre",
    description:
      "Sturdy 3-litre food-grade paper bucket ideal for serving fried chicken, popcorn, snacks, fries, and family portions.",
    altDetail: "3-litre food-grade paper chicken and popcorn takeaway bucket",
    files: [
      "Paper_Bucket_3_Litre_cket-3-litre_1.avif",
      "Paper_Bucket_3_Litre_cket-3-litre_2.avif",
      "Paper_Bucket_3_Litre_cket-3-litre_3.avif",
    ],
  },
  {
    id: "100ml-double-scoop-white-cup-with-lid",
    title: "100ml Double Scoop White Paper Cup with Lid",
    description:
      "Premium-quality white paper cup with lid designed for serving double-scoop ice cream, desserts, and snacks.",
    altDetail: "100ml white double-scoop dessert paper cup with lid",
    files: [
      "100ml_Double_Scoop_White_Paper_Cup_with_Lid_cup-with-lid_1.avif",
      "100ml_Double_Scoop_White_Paper_Cup_with_Lid_cup-with-lid_2.avif",
      "100ml_Double_Scoop_White_Paper_Cup_with_Lid_cup-with-lid_3.avif",
    ],
  },
  {
    id: "100ml-double-scoop-icecream-paper-cup",
    title: "100ml Double Scoop Icecream Paper Cup",
    description:
      "Classic printed 100ml paper cup designed for serving two scoops of ice cream, desserts, and small snacks.",
    altDetail: "100ml printed double-scoop ice cream paper cup",
    files: [
      "100ml_Double_Scoop_Icecream_Paper_Cup_am-paper-cup_1.avif",
      "100ml_Double_Scoop_Icecream_Paper_Cup_am-paper-cup_2.avif",
    ],
  },
  {
    id: "60ml-single-scoop-icecream-paper-cup",
    title: "60ml Single Scoop Icecream Paper Cup",
    description:
      "Compact 60ml printed paper cup specially sized for single-scoop ice cream, desserts, and tasting servings.",
    altDetail: "60ml printed single-scoop ice cream paper cup",
    files: [
      "60ml_Single_Scoop_Icecream_Paper_Cup_am-paper-cup_1.avif",
      "60ml_Single_Scoop_Icecream_Paper_Cup_am-paper-cup_2.avif",
      "60ml_Single_Scoop_Icecream_Paper_Cup_am-paper-cup_3.avif",
    ],
  },
  {
    id: "60ml-single-scoop-white-paper-cup",
    title: "60ml Single Scoop White Paper Cup",
    description:
      "Compact classic white 60ml paper cup designed for single-scoop ice cream, desserts, and small snack servings.",
    altDetail: "60ml plain white single-scoop ice cream paper cup",
    files: [
      "60ml_Single_Scoop_White_Paper_Cup_te-paper-cup_1.avif",
      "60ml_Single_Scoop_White_Paper_Cup_te-paper-cup_2.avif",
      "60ml_Single_Scoop_White_Paper_Cup_te-paper-cup_3.avif",
      "60ml_Single_Scoop_White_Paper_Cup_te-paper-cup_4.avif",
    ],
  },
];

function buildFoodBoxPhotos(seed: FoodBoxSeed): ProductRangePhoto[] {
  return seed.files.map((fileName, idx) => ({
    avif: `${FOOD_BOXES_BASE}/${fileName}`,
    webp: `${FOOD_BOXES_BASE}/${fileName.replace(/\.avif$/i, ".webp")}`,
    alt:
      idx === 0
        ? `${seed.title}, ${seed.altDetail}`
        : `${seed.title}, ${EXTRA_VIEW_LABELS[(idx - 1) % EXTRA_VIEW_LABELS.length]}`,
    fileName,
  }));
}

export const foodBoxesRange: ProductRangeItem[] = FOOD_BOX_SEEDS.map((seed) => ({
  id: seed.id,
  title: seed.title,
  description: seed.description,
  photos: buildFoodBoxPhotos(seed),
}));

/** Curated featured subset surfaced on relevant food/dessert industry pages. */
export const featuredIndustryFoodContainers: Record<string, string[]> = {
  restaurants: [
    "500ml-kraft-paper-bowl-with-lid",
    "1000ml-kraft-paper-bowl-with-lid",
    "300ml-fries-paper-bowl",
    "paper-bucket-3-litre",
  ],
  bakeries: [
    "250ml-white-paper-bowl",
    "100ml-double-scoop-white-cup-with-lid",
    "100ml-double-scoop-icecream-paper-cup",
    "60ml-single-scoop-icecream-paper-cup",
  ],
  "cloud-kitchens": [
    "500ml-white-paper-bowl-with-lid",
    "1000ml-white-paper-bowl-with-lid",
    "400ml-white-paper-bowl-with-lid",
    "paper-bucket-3-litre",
  ],
  cafes: [
    "300ml-white-paper-bowl-with-lid",
    "250ml-white-paper-bowl",
    "100ml-double-scoop-icecream-paper-cup",
    "60ml-single-scoop-white-paper-cup",
  ],
};

export function getFeaturedFoodContainersForIndustry(slug: string): ProductRangeItem[] {
  const ids = featuredIndustryFoodContainers[slug];
  if (!ids) return [];
  return ids
    .map((id) => foodBoxesRange.find((item) => item.id === id))
    .filter((item): item is ProductRangeItem => item !== undefined);
}
