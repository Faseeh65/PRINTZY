import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { takeawayPaperBags, takeawayPaperBoxes } from "@/data/takeaway-packaging-range";

describe("Takeaway Packaging Sets Range & Assets", () => {
  it("contains 16 Paper Bag products (24 images) and 2 Paper Box products (3 images)", () => {
    expect(takeawayPaperBags).toHaveLength(16);
    expect(takeawayPaperBoxes).toHaveLength(2);

    const bagPhotos = takeawayPaperBags.flatMap((item) => item.photos);
    const boxPhotos = takeawayPaperBoxes.flatMap((item) => item.photos);
    expect(bagPhotos).toHaveLength(24);
    expect(boxPhotos).toHaveLength(3);

    const uniqueFiles = new Set([...bagPhotos, ...boxPhotos].map((photo) => photo.fileName));
    expect(uniqueFiles.size).toBe(27);
  });

  it("ensures all AVIF and WebP fallback files exist and contain no prices or generic alt text", () => {
    const publicDir = path.resolve(__dirname, "../../public");

    for (const item of [...takeawayPaperBags, ...takeawayPaperBoxes]) {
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
});
