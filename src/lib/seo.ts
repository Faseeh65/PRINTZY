import { site } from "@/data/site";

const breadcrumbLabels: Record<string, string> = {
  "/about": "About",
  "/artwork-guide": "Artwork Guide",
  "/blog": "Packaging Guides",
  "/contact": "Contact",
  "/faq": "FAQ",
  "/pricing-guide": "Pricing Guide",
  "/quality-and-compliance": "Materials & Documentation",
  "/shipping-and-delivery": "Shipping & Delivery",
  "/payment-terms": "Payment Terms",
  "/export-custom-packaging": "Export Inquiries",
  "/how-it-works": "How It Works",
  "/industries": "Industries",
  "/privacy": "Privacy Policy",
  "/products": "Products",
  "/quote": "Get a Quote",
  "/request-sample": "Request a Sample",
  "/return-and-reprint-policy": "Return & Reprint Policy",
  "/terms": "Terms of Service",
};

export function seo({
  title,
  description,
  path,
  robots,
  ogType = "website",
  imagePath,
  imageAlt,
  imageWidth,
  imageHeight,
  articlePublishedTime,
  articleAuthor,
  breadcrumbCategoryName,
  breadcrumbTitle,
  structuredData,
}: {
  title: string;
  description: string;
  path: string;
  robots?: string | undefined;
  ogType?: "website" | "article" | undefined;
  imagePath?: string | undefined;
  imageAlt?: string | undefined;
  imageWidth?: string | undefined;
  imageHeight?: string | undefined;
  articlePublishedTime?: string | undefined;
  articleAuthor?: string | undefined;
  breadcrumbCategoryName?: string | undefined;
  breadcrumbTitle?: string | undefined;
  structuredData?: Record<string, unknown> | Record<string, unknown>[] | undefined;
}) {
  const siteUrl = site.url.replace(/\/$/, "");
  const url = `${siteUrl}${path}`;
  const ogImageUrl = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : `${siteUrl}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`
    : `${siteUrl}/og-image.jpg`;
  const resolvedImageAlt = imageAlt ?? `${site.name} — ${title}`;
  const resolvedImageWidth = imageWidth ?? "1376";
  const resolvedImageHeight = imageHeight ?? "768";
  const parent = path.split("/").slice(0, -1).join("/");
  const parentLabel = breadcrumbCategoryName ?? breadcrumbLabels[parent];
  const crumbs = [{ name: "Home", item: siteUrl + "/" }];
  if (parentLabel) crumbs.push({ name: parentLabel, item: siteUrl + parent });
  if (path !== "/")
    crumbs.push({
      name: breadcrumbTitle ?? breadcrumbLabels[path] ?? title.split("|")[0]!.trim(),
      item: url,
    });
  const breadcrumb =
    path === "/"
      ? undefined
      : {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": url + "#breadcrumbs",
          itemListElement: crumbs.map((crumb, i) => ({
            "@type": "ListItem",
            position: i + 1,
            ...crumb,
          })),
        };
  const page = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url,
    url,
    name: title,
    description,
    inLanguage: "en-PK",
    isPartOf: { "@id": siteUrl + "/#website" },
    ...(breadcrumb ? { breadcrumb: { "@id": breadcrumb["@id"] } } : {}),
  };

  const extraSchemas = Array.isArray(structuredData)
    ? structuredData
    : structuredData
      ? [structuredData]
      : [];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(robots ? [{ name: "robots", content: robots }] : []),
      { property: "og:site_name", content: site.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: ogType },
      { property: "og:locale", content: "en_PK" },
      ...(ogType === "article" && articlePublishedTime
        ? [{ property: "article:published_time", content: articlePublishedTime }]
        : []),
      ...(ogType === "article" && articleAuthor
        ? [{ property: "article:author", content: articleAuthor }]
        : []),
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:alt", content: resolvedImageAlt },
      { property: "og:image:width", content: resolvedImageWidth },
      { property: "og:image:height", content: resolvedImageHeight },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImageUrl },
      { name: "twitter:image:alt", content: resolvedImageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [breadcrumb, ...extraSchemas, page]
      .filter((data): data is Record<string, unknown> => data !== undefined)
      .map((data) => ({
        type: "application/ld+json",
        children: JSON.stringify(data).replace(/</g, "\\u003c"),
      })),
  };
}

const canonicalDomainAliases = new Set([
  "printzy.site",
  "www.printzy.site",
  "printzy.pk",
  "www.printzy.pk",
]);

export function getCanonicalRedirectUrl(request: Request): string | undefined {
  const requestUrl = new URL(request.url);
  const canonicalUrl = new URL(site.url);

  const hostname = requestUrl.hostname.toLowerCase();

  // Never redirect local development, test runners, or preview hosts (*.workers.dev, *.pages.dev, etc.)
  if (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.endsWith(".workers.dev") ||
    hostname.endsWith(".pages.dev") ||
    hostname.endsWith(".netlify.app") ||
    hostname.includes("preview")
  ) {
    return undefined;
  }

  const isKnownDomain = hostname === canonicalUrl.hostname || canonicalDomainAliases.has(hostname);

  if (!isKnownDomain) {
    return undefined;
  }

  const destination = new URL(requestUrl);
  destination.protocol = "https:";
  destination.host = canonicalUrl.host;
  if (request.method === "GET" || request.method === "HEAD") {
    destination.pathname = requestUrl.pathname.replace(/\/+$/, "") || "/";
  }
  return destination.href === requestUrl.href ? undefined : destination.href;
}
