import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { pizzaBoxSizes } from "@/data/pizza-boxes-range";

describe("Pizza Box Sizes Catalog & Assets", () => {
  it("contains 6 unique pizza box items ordered Small -> Medium -> Large -> XL", () => {
    expect(pizzaBoxSizes).toHaveLength(6);
    expect(pizzaBoxSizes.map((item) => item.size)).toEqual([
      "Small",
      "Small",
      "Medium",
      "Medium",
      "Large",
      "XL",
    ]);
    expect(pizzaBoxSizes.map((item) => item.finish)).toEqual([
      "Logo Print",
      "Plain",
      "Logo Print",
      "Plain",
      "Logo Print",
      "Logo Print",
    ]);
  });

  it("ensures every public WebP exists with accurate natural pixel dimensions and clean alt text", async () => {
    const publicDir = path.resolve(__dirname, "../../public");

    for (const item of pizzaBoxSizes) {
      const fullPath = path.join(publicDir, item.image);
      expect(fs.existsSync(fullPath), `Missing ${item.image}`).toBe(true);
      expect(item.title).not.toMatch(/\bRs\.?\s*\d/i);
      expect(item.alt.toLowerCase()).not.toContain("image 1");
      expect(item.alt.trim().length).toBeGreaterThan(15);

      const meta = await sharp(fullPath).metadata();
      expect(meta.width).toBe(item.width);
      expect(meta.height).toBe(item.height);
    }
  });
});
