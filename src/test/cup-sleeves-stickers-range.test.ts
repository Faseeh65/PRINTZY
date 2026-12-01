import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import {
  cupSleevesAndStickersCatalog,
  cupSleevesRange,
  packagingStickersRange,
} from "@/data/cup-sleeves-stickers-range";

describe("Cup Sleeves & Packaging Stickers Range Catalog & Assets", () => {
  it("groups clean assets under Cup Sleeves and Stickers without marketplace filenames or duplicates", () => {
    expect(cupSleevesAndStickersCatalog).toHaveLength(2);
    expect(cupSleevesRange).toHaveLength(1);
    expect(packagingStickersRange).toHaveLength(1);

    const files = new Set<string>();
    for (const item of cupSleevesAndStickersCatalog) {
      expect(item.title).not.toContain(".jpg");
      expect(item.title).not.toContain("-");
      expect(item.title.toLowerCase()).not.toContain("pack of 50");
      expect(item.title.split(/\s+/).length).toBeGreaterThanOrEqual(2);
      expect(item.title.split(/\s+/).length).toBeLessThanOrEqual(7);
      files.add(item.fileName);
    }

    expect(files.size).toBe(2);
  });

  it("ensures AVIF, WebP, and clean source JPG files exist with exact non-upscaled dimensions", async () => {
    const publicDir = path.resolve(__dirname, "../../public");
    const cleanAssetDir = path.resolve(__dirname, "../assets/cup-sleeves-stickers");

    for (const item of cupSleevesAndStickersCatalog) {
      const avifPath = path.join(publicDir, "images/cup-sleeves-stickers", item.fileName);
      const webpPath = path.join(publicDir, item.image);
      const cleanJpgPath = path.join(cleanAssetDir, `${item.slug}.jpg`);

      expect(fs.existsSync(avifPath), `Missing AVIF: ${avifPath}`).toBe(true);
      expect(fs.existsSync(webpPath), `Missing WebP: ${webpPath}`).toBe(true);
      expect(fs.existsSync(cleanJpgPath), `Missing source copy: ${cleanJpgPath}`).toBe(true);
      expect(item.alt.trim().length).toBeGreaterThan(20);

      const avifMeta = await sharp(avifPath).metadata();
      const srcMeta = await sharp(cleanJpgPath).metadata();
      expect(avifMeta.width).toBe(item.width);
      expect(avifMeta.height).toBe(item.height);
      expect(avifMeta.width).toBeLessThanOrEqual(srcMeta.width ?? 0);
      expect(avifMeta.height).toBeLessThanOrEqual(srcMeta.height ?? 0);
    }
  });
});
