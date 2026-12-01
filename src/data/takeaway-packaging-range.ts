import type { ProductRangeItem, ProductRangePhoto } from "@/components/site/product-range-gallery";

const BAGS_BASE = "/images/custom-takeaway-packaging/paper-bags";
const BOXES_BASE = "/images/custom-takeaway-packaging/paper-boxes";

const EXTRA_VIEW_LABELS = ["side angle view", "studio detail view"] as const;

interface TakeawaySeed {
  id: string;
  title: string;
  description: string;
  altDetail: string;
  files: string[];
}

/**
 * Source data from:
 * src/assets/Custom Takeaway Packaging Sets in Pakistan_avif/paper_bags_boxes.xlsx (Sheet1, 27 rows -> 18 products).
 * Descriptions use only the opening sentence from the Excel `description` column; prices/variants are omitted intentionally.
 */
const PAPER_BAG_SEEDS: TakeawaySeed[] = [
  {
    id: "paper-bag-brownie-10-75x6-5x7",
    title: "Paper Bag Brownie - 10.75x6.5x7",
    description:
      "A spacious brown paper bag designed for convenient packaging and presentation of brownies, bakery products, and sweet treats.",
    altDetail: "spacious brown kraft paper bag for brownies and bakery treats",
    files: [
      "Paper_Bag_Brownie_-_10_75x6_5x7_-10-75x6-5x7_1.avif",
      "Paper_Bag_Brownie_-_10_75x6_5x7_-10-75x6-5x7_2.avif",
    ],
  },
  {
    id: "paper-bag-1-pound-9-75x8-5x9",
    title: "Paper Bag 1 Pound - 9.75x8.5x9",
    description:
      "A practical paper bag designed for convenient packaging and carrying of food items and other products.",
    altDetail: "spacious 1-pound paper bag for bakery cakes and food delivery",
    files: [
      "Paper_Bag_1_Pound_-_9_75x8_5x9_d-9-75x8-5x9_1.avif",
      "Paper_Bag_1_Pound_-_9_75x8_5x9_d-9-75x8-5x9_2.avif",
    ],
  },
  {
    id: "paper-bag-double-brown-takeaway",
    title: "Paper Bag Double Brown Takeaway",
    description:
      "Premium-quality brown paper bag specially designed to accommodate a double cup holder for takeaway beverages.",
    altDetail: "brown kraft takeaway paper bag sized for a double cup holder",
    files: ["Paper_Bag_Double_Brown_Takeaway_own-takeaway_1.avif"],
  },
  {
    id: "paper-bag-single-brown-takeaway",
    title: "Paper Bag Single Brown Takeaway",
    description:
      "Premium-quality brown paper bag specially designed to securely accommodate a single cup holder.",
    altDetail: "brown kraft takeaway paper bag sized for a single cup holder",
    files: ["Paper_Bag_Single_Brown_Takeaway_own-takeaway_1.avif"],
  },
  {
    id: "paper-bag-2-pound-11-5x10x10-75",
    title: "Paper Bag 2 Pound - 11.5x10x10.75",
    description:
      "A spacious paper bag designed for convenient packaging and carrying of larger bakery and food takeaway orders.",
    altDetail: "2-pound bakery paper carrier bag for food takeaway orders",
    files: [
      "Paper_Bag_2_Pound_-_11_5x10x10_75_1-5x10x10-75_1.avif",
      "Paper_Bag_2_Pound_-_11_5x10x10_75_1-5x10x10-75_2.avif",
    ],
  },
  {
    id: "paper-bag-biryani-9-5x8-5x5",
    title: "Paper Bag Biryani - 9.5x8.5x5",
    description:
      "A practical paper bag designed for convenient packaging and carrying of biryani and other takeaway meals.",
    altDetail: "wide-base paper takeaway bag for biryani and meal containers",
    files: ["Paper_Bag_Biryani_-_9_5x8_5x5_ni-9-5x8-5x5_1.avif"],
  },
  {
    id: "paper-bag-double-white-takeaway",
    title: "Paper Bag Double White Takeaway",
    description:
      "Premium-quality white paper bag specially designed to accommodate a double cup holder for cafes and restaurants.",
    altDetail: "white takeaway paper bag sized for a double beverage cup holder",
    files: [
      "Paper_Bag_Double_White_Takeaway_ite-takeaway_1.avif",
      "Paper_Bag_Double_White_Takeaway_ite-takeaway_2.avif",
    ],
  },
  {
    id: "paper-bag-special-brown-takeaway",
    title: "Paper Bag Special Brown Takeaway",
    description:
      "Premium-quality brown paper bag specially designed to fit takeaway food boxes cleanly and securely.",
    altDetail: "special brown kraft paper bag proportioned for takeaway food boxes",
    files: ["Paper_Bag_Special_Brown_Takeaway_own-takeaway_1.avif"],
  },
  {
    id: "paper-bag-single-white-takeaway",
    title: "Paper Bag Single White Takeaway",
    description:
      "Premium-quality white paper bag specially designed to securely accommodate a single cup holder.",
    altDetail: "white takeaway paper bag sized for a single beverage cup holder",
    files: ["Paper_Bag_Single_White_Takeaway_ite-takeaway_1.avif"],
  },
  {
    id: "paper-bag-mini-5x7-5x2-25",
    title: "Paper Bag Mini - 5x7.5x2.25",
    description:
      "A compact paper bag ideal for small retail products, bakery treats, accessories, and lightweight takeaway items.",
    altDetail: "compact mini paper bag for bakery treats and small takeaway items",
    files: ["Paper_Bag_Mini_-_5x7_5x2_25_i-5x7-5x2-25_1.avif"],
  },
  {
    id: "paper-bag-small-6-5x8-75x2",
    title: "Paper Bag Small - 6.5x8.75x2",
    description:
      "A compact and practical paper bag suited for smaller retail items, bakery orders, and everyday takeaway packaging.",
    altDetail: "small paper takeaway bag for retail and light bakery orders",
    files: ["Paper_Bag_Small_-_6_5x8_75x2_l-6-5x8-75x2_1.avif"],
  },
  {
    id: "paper-bag-medium-7-25x12x2-5",
    title: "Paper Bag Medium - 7.25x12x2.5",
    description:
      "A practical paper bag with a versatile medium size suitable for retail products, takeaway orders, and bakery items.",
    altDetail: "medium paper bag for retail shopping and takeaway food orders",
    files: [
      "Paper_Bag_Medium_-_7_25x12x2_5_-7-25x12x2-5_1.avif",
      "Paper_Bag_Medium_-_7_25x12x2_5_-7-25x12x2-5_2.avif",
    ],
  },
  {
    id: "paper-bag-large-9-5x12x3",
    title: "Paper Bag Large - 9.5x12x3",
    description:
      "A versatile large paper bag suited for retail shopping, takeaway orders, bakery items, and general business use.",
    altDetail: "large paper carrier bag for takeaway meals and retail items",
    files: [
      "Paper_Bag_Large_-_9_5x12x3_ium-9-5x12x3_1.avif",
      "Paper_Bag_Large_-_9_5x12x3_ium-9-5x12x3_2.avif",
    ],
  },
  {
    id: "paper-bag-xl-16x12x3",
    title: "Paper Bag XL - 16x12x3",
    description:
      "A spacious XL paper bag designed for carrying larger shopping, retail, and food takeaway items.",
    altDetail: "extra-wide XL paper bag for bulk takeaway and retail orders",
    files: ["Paper_Bag_XL_-_16x12x3_g-xl-16x12x3_1.avif"],
  },
  {
    id: "paper-bag-2xl-16-5x11-25x3",
    title: "Paper Bag 2XL - 16.5x11.25x3",
    description:
      "A spacious 2XL paper bag suitable for larger takeaway orders, apparel, shopping, and retail products.",
    altDetail: "large 2XL paper bag for takeaway packages and retail merchandise",
    files: [
      "Paper_Bag_2XL_-_16_5x11_25x3_16-5x11-25x3_1.avif",
      "Paper_Bag_2XL_-_16_5x11_25x3_16-5x11-25x3_2.avif",
    ],
  },
  {
    id: "paper-bag-3xl-18x14x4",
    title: "Paper Bag 3XL - 18x14x4",
    description:
      "An extra-large 3XL paper bag offering high capacity for bulky takeaway packaging, shopping, and retail use.",
    altDetail: "3XL extra-large paper bag for multi-box takeaway and retail orders",
    files: [
      "Paper_Bag_3XL_-_18x14x4_-2xl-18x14x4_1.avif",
      "Paper_Bag_3XL_-_18x14x4_-2xl-18x14x4_2.avif",
    ],
  },
];

const PAPER_BOX_SEEDS: TakeawaySeed[] = [
  {
    id: "kraft-takeaway-box",
    title: "Kraft Takeaway Box",
    description:
      "Premium-quality kraft takeaway box with a sturdy natural brown finish for restaurants, cafes, and food delivery.",
    altDetail: "natural brown kraft takeaway food box for burgers, meals, and snacks",
    files: ["Kraft_Takeaway_Box_own-takeaway_1.avif", "Kraft_Takeaway_Box_own-takeaway_2.avif"],
  },
  {
    id: "paper-fries-box-with-sauce-holder",
    title: "Paper Fries Box with Sauce Holder",
    description:
      "A practical white paper box designed for serving fries, nuggets, and snacks with a dedicated sauce holder.",
    altDetail: "white takeaway paper fries and snack box with built-in sauce holder",
    files: ["Paper_Fries_Box_with_Sauce_Holder_sauce-holder_1.avif"],
  },
];

function buildTakeawayItems(seeds: TakeawaySeed[], baseDir: string): ProductRangeItem[] {
  return seeds.map((seed) => {
    const cleanTitle = seed.title.replace(/\s+-\s+/g, " ").trim();
    const photos: ProductRangePhoto[] = seed.files.map((fileName, idx) => ({
      avif: `${baseDir}/${fileName}`,
      webp: `${baseDir}/${fileName.replace(/\.avif$/i, ".webp")}`,
      alt:
        idx === 0
          ? `${cleanTitle}, ${seed.altDetail}`
          : `${cleanTitle}, ${EXTRA_VIEW_LABELS[(idx - 1) % EXTRA_VIEW_LABELS.length]}`,
      fileName,
    }));

    return {
      id: seed.id,
      title: seed.title,
      description: seed.description,
      photos,
    };
  });
}

export const takeawayPaperBags: ProductRangeItem[] = buildTakeawayItems(PAPER_BAG_SEEDS, BAGS_BASE);
export const takeawayPaperBoxes: ProductRangeItem[] = buildTakeawayItems(
  PAPER_BOX_SEEDS,
  BOXES_BASE,
);
