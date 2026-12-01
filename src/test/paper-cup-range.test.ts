import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { paperCupRange } from "@/data/paper-cup-range";

describe("Paper Cup Range Catalog & Assets", () => {
  it("contains 20 products and 67 unique image entries", () => {
    expect(paperCupRange).toHaveLength(20);
    const allPhotos = paperCupRange.flatMap((item) => item.photos);
    expect(allPhotos).toHaveLength(67);

    const uniqueFiles = new Set(allPhotos.map((photo) => photo.fileName));
    expect(uniqueFiles.size).toBe(67);
  });

  it("ensures every AVIF and WebP fallback file exists under public/images/custom-paper-cups", () => {
    const publicDir = path.resolve(__dirname, "../../public");

    for (const item of paperCupRange) {
      expect(item.title.trim().length).toBeGreaterThan(0);
      expect(item.photos.length).toBeGreaterThan(0);

      for (const photo of item.photos) {
        const avifPath = path.join(publicDir, photo.avif);
        const webpPath = path.join(publicDir, photo.webp);
        expect(fs.existsSync(avifPath), `Missing AVIF: ${photo.avif}`).toBe(true);
        expect(fs.existsSync(webpPath), `Missing WebP: ${photo.webp}`).toBe(true);
        expect(photo.alt.trim().length).toBeGreaterThan(5);
        expect(photo.alt.toLowerCase()).not.toContain("image 1");
      }
    }
  });
});
