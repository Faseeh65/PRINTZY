import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { foodBoxesRange, getFeaturedFoodContainersForIndustry } from "@/data/food-boxes-range";

describe("Food Boxes, Bowls & Dessert Cups Range", () => {
  it("contains 14 products and 31 unique image entries", () => {
    expect(foodBoxesRange).toHaveLength(14);
    const allPhotos = foodBoxesRange.flatMap((item) => item.photos);
    expect(allPhotos).toHaveLength(31);

    const uniqueFiles = new Set(allPhotos.map((photo) => photo.fileName));
    expect(uniqueFiles.size).toBe(31);
  });

  it("ensures every AVIF and WebP fallback file exists without prices or generic alt text", () => {
    const publicDir = path.resolve(__dirname, "../../public");

    for (const item of foodBoxesRange) {
      expect(item.title).not.toMatch(/\bRs\.?\s*\d/i);
      expect(item.description).not.toMatch(/\bRs\.?\s*\d/i);

      for (const photo of item.photos) {
        expect(fs.existsSync(path.join(publicDir, photo.avif)), `Missing ${photo.avif}`).toBe(true);
        expect(fs.existsSync(path.join(publicDir, photo.webp)), `Missing ${photo.webp}`).toBe(true);
        expect(photo.alt.trim().length).toBeGreaterThan(8);
        expect(photo.alt.toLowerCase()).not.toContain("image 1");
      }
    }
  });

  it("provides 4 featured food containers for relevant food sectors and 0 for ecommerce", () => {
    expect(getFeaturedFoodContainersForIndustry("restaurants")).toHaveLength(4);
    expect(getFeaturedFoodContainersForIndustry("bakeries")).toHaveLength(4);
    expect(getFeaturedFoodContainersForIndustry("cloud-kitchens")).toHaveLength(4);
    expect(getFeaturedFoodContainersForIndustry("cafes")).toHaveLength(4);
    expect(getFeaturedFoodContainersForIndustry("ecommerce")).toHaveLength(0);
  });
});
