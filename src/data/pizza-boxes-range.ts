export type PizzaBoxFinish = "Logo Print" | "Plain";

export type PizzaBoxSizeGroup = "Small" | "Medium" | "Large" | "XL";

export interface PizzaBoxItem {
  slug: string;
  title: string;
  size: PizzaBoxSizeGroup;
  dimensionsLabel: string;
  finish: PizzaBoxFinish;
  image: string;
  width: number;
  height: number;
  alt: string;
  /** Original asset file name in src/assets/Custom Pizza Boxes/ for traceability */
  sourceFile: string;
}

const IMAGE_BASE = "/images/custom-pizza-boxes";

/**
 * Custom Pizza Box lineup ordered Small -> Medium -> Large -> XL with Logo Print and Plain paired side-by-side.
 * Exact duplicate file 16x16x2-XL-Pizza-Box-–-Logo-Print-Brown-1-600x600 (1).webp (identical SHA-256) was omitted.
 */
export const pizzaBoxSizes: PizzaBoxItem[] = [
  {
    slug: "8x8x2-small-pizza-box-logo-print-brown",
    title: "8x8x2 Small Pizza Box, Logo Print (Brown)",
    size: "Small",
    dimensionsLabel: "8x8x2 inch",
    finish: "Logo Print",
    image: `${IMAGE_BASE}/8x8x2-small-pizza-box-logo-print-brown.webp`,
    width: 600,
    height: 600,
    alt: "Brown kraft 8x8x2 inch small pizza box with custom logo print",
    sourceFile: "8x8x2-Small-Pizza-Box-–-Logo-Print-Brown-4-600x600.webp",
  },
  {
    slug: "8x8x2-small-pizza-box-plain-brown",
    title: "8x8x2 Small Pizza Box, Plain (Brown)",
    size: "Small",
    dimensionsLabel: "8x8x2 inch",
    finish: "Plain",
    image: `${IMAGE_BASE}/8x8x2-small-pizza-box-plain-brown.webp`,
    width: 600,
    height: 600,
    alt: "Plain brown kraft 8x8x2 inch small corrugated pizza box",
    sourceFile: "8x8x2-Small-Pizza-Box-–-Plain-Brown-600x600.webp",
  },
  {
    slug: "10x10x2-medium-pizza-box-logo-print-brown",
    title: "10x10x2 Medium Pizza Box, Logo Print (Brown)",
    size: "Medium",
    dimensionsLabel: "10x10x2 inch",
    finish: "Logo Print",
    image: `${IMAGE_BASE}/10x10x2-medium-pizza-box-logo-print-brown.webp`,
    width: 600,
    height: 600,
    alt: "Brown kraft 10x10x2 inch medium pizza box with custom logo print",
    sourceFile: "10x10x2-Medium-Pizza-Box-–-Logo-Print-Brown-4-600x600.webp",
  },
  {
    slug: "10x10x2-medium-pizza-box-plain-brown",
    title: "10x10x2 Medium Pizza Box, Plain (Brown)",
    size: "Medium",
    dimensionsLabel: "10x10x2 inch",
    finish: "Plain",
    image: `${IMAGE_BASE}/10x10x2-medium-pizza-box-plain-brown.webp`,
    width: 600,
    height: 600,
    alt: "Plain brown kraft 10x10x2 inch medium corrugated pizza box",
    sourceFile: "10x10x2-Medium-Pizza-Box-–-Plain-Brown-1-600x600.webp",
  },
  {
    slug: "13x13x2-large-pizza-box-logo-print-brown",
    title: "13x13x2 Large Pizza Box, Logo Print (Brown)",
    size: "Large",
    dimensionsLabel: "13x13x2 inch",
    finish: "Logo Print",
    image: `${IMAGE_BASE}/13x13x2-large-pizza-box-logo-print-brown.webp`,
    width: 300,
    height: 300,
    alt: "Brown kraft 13x13x2 inch large pizza box with custom logo print",
    sourceFile: "13x13x2-Large-Pizza-Box-–-Logo-Print-Brown-1-300x300.webp",
  },
  {
    slug: "16x16x2-xl-pizza-box-logo-print-brown",
    title: "16x16x2 XL Pizza Box, Logo Print (Brown)",
    size: "XL",
    dimensionsLabel: "16x16x2 inch",
    finish: "Logo Print",
    image: `${IMAGE_BASE}/16x16x2-xl-pizza-box-logo-print-brown.webp`,
    width: 600,
    height: 600,
    alt: "Brown kraft 16x16x2 inch XL pizza box with custom logo print",
    sourceFile: "16x16x2-XL-Pizza-Box-–-Logo-Print-Brown-1-600x600.webp",
  },
];
