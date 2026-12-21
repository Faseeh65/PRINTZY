import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "@/data/site";
import { industries } from "@/data/industries";
import { industryDetails } from "@/data/industry-details";
import { products } from "@/data/products";
import { clientReviews } from "@/data/proof";
import { routeTree } from "../routeTree.gen";

describe("Brand Repositioning Guardrails (changes.md)", () => {
  const sectionsSrc = fs.readFileSync(
    path.resolve(__dirname, "../components/site/sections.tsx"),
    "utf-8",
  );
  const indexSrc = fs.readFileSync(path.resolve(__dirname, "../routes/index.tsx"), "utf-8");

  it("uses the Brand Launch Partner positioning and footer tagline", () => {
    expect(sectionsSrc).toContain("Launch Your Brand with One Partner.");
    expect(sectionsSrc).toContain("Explore Packaging Solutions");
    expect(sectionsSrc).toContain("Complete Packaging Solutions");
    expect(sectionsSrc).toContain("Why Growing Brands Choose Printzy");
    expect(sectionsSrc).toContain("Ready to Build Your Brand?");
    expect(sectionsSrc).toContain("Request a Quote");
    expect(site.about).toBe(
      "Complete Packaging, Printing & Branding Solutions for Growing Brands.",
    );
  });

  it("follows the requested homepage section flow without fabricated reviews", () => {
    const order = [
      "<Hero />",
      "<TrustBar />",
      "<SolutionsSection />",
      "<ProductsSection />",
      "<IndustriesSection />",
      "<HowItWorksSection />",
      "<WhySection />",
      "<Testimonials />",
      "<HomeQuoteSection />",
    ];

    let prevIdx = -1;
    for (const marker of order) {
      const idx = indexSrc.indexOf(marker);
      expect(idx, `Missing ${marker} in index.tsx`).toBeGreaterThan(prevIdx);
      prevIdx = idx;
    }

    expect(clientReviews).toHaveLength(0);
  });

  it("removes decorative card-top icons from Solutions, Industries, and Why sections", () => {
    const primitivesSrc = fs.readFileSync(
      path.resolve(__dirname, "../components/site/primitives.tsx"),
      "utf-8",
    );
    expect(primitivesSrc).not.toContain("LucideIcon");
    expect(sectionsSrc).not.toMatch(/\bicon\s*:/);
  });

  it("avoids in-house manufacturing claims and enterprise messaging", () => {
    const lowerSections = sectionsSrc.toLowerCase();
    expect(lowerSections).not.toContain("in-house manufacturing");
    expect(lowerSections).not.toContain("enterprise");
    expect(sectionsSrc).toContain(
      "Produced through trusted manufacturing partners with quality control.",
    );
  });

  it("does not showcase unavailable products like mailers or snack packaging", () => {
    const productText = JSON.stringify(products).toLowerCase();
    expect(productText).not.toContain("mailer");
    expect(productText).not.toContain("snack packaging");
  });

  it("lists all 12 SMB industries with valid registered destination routes", () => {
    expect(industries).toHaveLength(12);
    const normalizePath = (routePath: string) =>
      routePath === "/" ? routePath : routePath.replace(/\/+$/, "");
    const routeTemplates = new Set(
      Object.values(routeTree.children ?? {})
        .map((r) => r.options.path)
        .filter((p): p is string => typeof p === "string")
        .map(normalizePath),
    );

    for (const ind of industries) {
      if (ind.to.startsWith("/industries/")) {
        expect(routeTemplates.has("/industries/$slug")).toBe(true);
        const targetSlug = ind.to.slice("/industries/".length);
        expect(targetSlug in industryDetails).toBe(true);
      } else {
        expect(routeTemplates.has(normalizePath(ind.to))).toBe(true);
      }
    }
  });
});
