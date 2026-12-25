import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blog";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

const NAPKIN_GUIDE_SLUG = "custom-printed-napkins-ply-size-guide-pakistan";

describe("Custom Printed Napkins SEO Guide", () => {
  const post = blogPosts.find((p) => p.slug === NAPKIN_GUIDE_SLUG);

  it("registers the guide with expected card metadata and Food Packaging category", () => {
    expect(post).toBeDefined();
    if (!post) return;

    expect(blogPosts).toHaveLength(6);
    expect(blogPosts.filter((p) => p.category === "Food Packaging")).toHaveLength(2);

    expect(post.title).toBe(
      "Custom Printed Napkins in Pakistan: Ply, Size, Fold and Logo Print Guide",
    );
    expect(post.seoTitle).toBe("Custom Napkins: 1-Ply vs 2-Ply vs 3-Ply Guide | Printzy");
    expect(post.seoTitle.length).toBeLessThan(60);
    expect(post.metaDescription).toBe(
      "Choosing custom printed napkins for your cafe or restaurant in Pakistan? Compare 1-, 2- and 3-ply, sizes, folds and food-safe logo printing.",
    );
    expect(post.author.name).toBe("Printzy Packaging Team");
    expect(post.publishedDate).toBe("2026-12-02");
    expect(post.readingTime).toBe("8 min read");
    expect(post.summary).toBe(
      "Compare 1-, 2- and 3-ply napkins, sizes, folds and food-safe logo printing before you order for your cafe or restaurant.",
    );
  });

  it("verifies hero AVIF, WebP, and OG JPEG assets exist on disk with exact dimensions", async () => {
    expect(post?.heroImage).toBeDefined();
    if (!post?.heroImage) return;

    const publicDir = path.resolve(__dirname, "../../public");
    const avifPath = path.join(publicDir, post.heroImage.avif);
    const webpPath = path.join(publicDir, post.heroImage.webp);
    const ogPath = path.join(publicDir, post.heroImage.ogImage);

    expect(fs.existsSync(avifPath)).toBe(true);
    expect(fs.existsSync(webpPath)).toBe(true);
    expect(fs.existsSync(ogPath)).toBe(true);

    const meta = await sharp(ogPath).metadata();
    expect(meta.width).toBe(post.heroImage.width);
    expect(meta.height).toBe(post.heroImage.height);
  });

  it("ensures stable lowercase-hyphenated TOC IDs and valid internal + external links", () => {
    expect(post).toBeDefined();
    if (!post) return;

    const sectionIds = post.sections.map((s) => s.id);
    expect(post.tableOfContents.map((t) => t.id)).toEqual(sectionIds);
    for (const id of sectionIds) {
      expect(id).toMatch(/^[a-z0-9-]+$/);
    }

    const blogSlugs = new Set(blogPosts.map((p) => p.slug));
    const productSlugs = new Set(products.map((p) => p.slug));
    const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;

    const allStrings = [
      ...(post.introParagraphs ?? []),
      ...post.sections.flatMap((s) => [
        ...s.paragraphs,
        ...(s.bullets ?? []),
        ...(s.orderedList ?? []),
        ...(s.afterOrderedParagraphs ?? []),
        ...(s.afterTableParagraphs ?? []),
        ...(s.afterSubsectionsParagraphs ?? []),
        ...(s.subsections ?? []).flatMap((sub) => [
          ...(sub.paragraphs ?? []),
          ...(sub.orderedList ?? []),
        ]),
      ]),
    ];

    const foundUrls: string[] = [];
    for (const text of allStrings) {
      for (const match of text.matchAll(linkPattern)) {
        if (match[1]) foundUrls.push(match[1]);
      }
    }

    expect(foundUrls).toContain("/blog/how-to-prepare-logo-for-packaging-print");
    expect(foundUrls).toContain("/blog/custom-packaging-moq-explained-pakistan");
    expect(foundUrls).toContain("/contact");
    expect(foundUrls).toContain(site.whatsapp);
    expect(foundUrls).toContain("/products/custom-napkins-tissues");
    expect(foundUrls).toContain("/products/custom-paper-cups");
    expect(foundUrls).toContain("/products/cup-sleeves-stickers");
    expect(foundUrls).toContain("/products/custom-pizza-boxes");

    for (const href of foundUrls) {
      if (href.startsWith("/blog/")) {
        expect(blogSlugs.has(href.slice("/blog/".length))).toBe(true);
      } else if (href.startsWith("/products/")) {
        expect(productSlugs.has(href.slice("/products/".length))).toBe(true);
      }
    }

    const sourcesSection = post.sections.find((s) => s.id === "sources");
    expect(sourcesSection?.sources).toHaveLength(7);
    for (const src of sourcesSection?.sources ?? []) {
      expect(src.url).toMatch(/^https:\/\//);
    }
  });

  it("includes exact 6-question FAQ data, Article OG tags, FAQPage JSON-LD, and sitemap entry", () => {
    expect(post).toBeDefined();
    if (!post) return;

    const faqs = post.sections.flatMap((s) => s.faqs ?? []);
    expect(faqs).toHaveLength(6);

    const headObj = seo({
      title: post.seoTitle,
      description: post.metaDescription,
      path: `/blog/${post.slug}`,
      ogType: "article",
      imagePath: post.heroImage?.ogImage,
      imageAlt: post.heroImage?.alt,
      imageWidth: String(post.heroImage?.width),
      imageHeight: String(post.heroImage?.height),
      articlePublishedTime: post.publishedDate,
      articleAuthor: post.author.name,
      breadcrumbCategoryName: "Guides",
      breadcrumbTitle: post.title,
      structuredData: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          datePublished: post.publishedDate,
          dateModified: post.updatedDate,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    });

    expect(headObj.meta).toContainEqual({ property: "og:type", content: "article" });
    expect(headObj.meta).toContainEqual({
      property: "article:published_time",
      content: "2026-12-02",
    });
    expect(headObj.meta).toContainEqual({
      property: "article:author",
      content: "Printzy Packaging Team",
    });
    expect(headObj.links).toContainEqual({
      rel: "canonical",
      href: `https://printzy.site/blog/${NAPKIN_GUIDE_SLUG}`,
    });

    const schemas = headObj.scripts.map((s) => JSON.parse(s.children ?? "{}"));
    expect(schemas.map((s) => s["@type"])).toEqual([
      "BreadcrumbList",
      "BlogPosting",
      "FAQPage",
      "WebPage",
    ]);
    expect(schemas[0].itemListElement[1].name).toBe("Guides");
    expect(schemas[0].itemListElement[2].name).toBe(post.title);
    expect(schemas[2].mainEntity).toHaveLength(6);

    const sitemap = fs.readFileSync(path.resolve(__dirname, "../../public/sitemap.xml"), "utf-8");
    expect(sitemap).toContain(
      `<loc>https://printzy.site/blog/${NAPKIN_GUIDE_SLUG}</loc><lastmod>2026-12-02</lastmod>`,
    );

    const robots = fs.readFileSync(path.resolve(__dirname, "../../public/robots.txt"), "utf-8");
    expect(robots).toContain("Allow: /");
    expect(robots).not.toContain("Disallow: /blog");
  });
});
