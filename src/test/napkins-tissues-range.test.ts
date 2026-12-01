import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { napkinsTissuesRange } from "@/data/napkins-tissues-range";

describe("Napkin & Tissue Range Catalog & Assets", () => {
  it("contains 5 unique products and 5 clean Title Case titles without hyphens", () => {
    expect(napkinsTissuesRange).toHaveLength(5);

    const files = new Set<string>();
    for (const item of napkinsTissuesRange) {
      expect(item.title).not.toContain(".avif");
      expect(item.title.split(/\s+/).length).toBeGreaterThanOrEqual(2);
      expect(item.title.split(/\s+/).length).toBeLessThanOrEqual(5);
      expect(item.photos).toHaveLength(1);
      const photo = item.photos[0];
      expect(photo).toBeDefined();
      if (photo) files.add(photo.fileName);
    }

    expect(files.size).toBe(5);
  });

  it("ensures all AVIF and WebP fallback files exist with real dimensions and natural alt text", async () => {
    const publicDir = path.resolve(__dirname, "../../public");

    for (const item of napkinsTissuesRange) {
      for (const photo of item.photos) {
        const avifPath = path.join(publicDir, photo.avif);
        const webpPath = path.join(publicDir, photo.webp);
        expect(fs.existsSync(avifPath), `Missing AVIF: ${photo.avif}`).toBe(true);
        expect(fs.existsSync(webpPath), `Missing WebP: ${photo.webp}`).toBe(true);
        expect(photo.alt.trim().length).toBeGreaterThan(15);
        expect(photo.alt.toLowerCase()).not.toContain("image 1");

        const meta = await sharp(avifPath).metadata();
        expect(meta.width).toBe(photo.width);
        expect(meta.height).toBe(photo.height);
      }
    }
  });
});
