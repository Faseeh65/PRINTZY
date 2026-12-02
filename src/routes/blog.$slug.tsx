import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import {
  Clock,
  Calendar,
  User,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Lightbulb,
  Package,
} from "lucide-react";
import { seo } from "@/lib/seo";
import { blogPosts, BlogPost, BlogTable } from "@/data/blog";
import { products } from "@/data/products";
import { site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { QuoteCTA } from "@/components/site/sections";
import { RichText } from "@/components/site/rich-text";
import { trackGtmWhatsAppClick } from "@/lib/gtm";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) {
      throw notFound();
    }
    return { post };
  },
  head: ({ loaderData }) => {
    const data = loaderData as { post: BlogPost } | undefined;
    if (!data?.post) {
      return seo({
        title: "Packaging Guide | Printzy",
        description: "Practical packaging advice for Pakistani food and retail brands.",
        path: "/blog",
      });
    }
    const { post } = data;
    const siteUrl = site.url.replace(/\/$/, "");
    const resolvedImage = post.heroImage
      ? `${siteUrl}${post.heroImage.ogImage}`
      : `${siteUrl}/og-image.jpg`;

    const articleSchema: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.metaDescription,
      image: resolvedImage,
      datePublished: post.publishedDate,
      dateModified: post.updatedDate,
      inLanguage: "en-PK",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${siteUrl}/blog/${post.slug}`,
      },
      author: {
        "@type": "Organization",
        name: post.author.name,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: site.name,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/logo.jpeg`,
        },
      },
    };

    const faqItems = post.sections.flatMap((section) => section.faqs ?? []);
    const schemas: Record<string, unknown>[] = [articleSchema];
    if (faqItems.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      });
    }

    return seo({
      title: post.seoTitle,
      description: post.metaDescription,
      path: `/blog/${post.slug}`,
      ogType: "article",
      imagePath: post.heroImage?.ogImage,
      imageAlt: post.heroImage?.alt,
      imageWidth: post.heroImage ? String(post.heroImage.width) : undefined,
      imageHeight: post.heroImage ? String(post.heroImage.height) : undefined,
      articlePublishedTime: post.publishedDate,
      articleAuthor: post.author.name,
      breadcrumbCategoryName: "Guides",
      breadcrumbTitle: post.title,
      structuredData: schemas,
    });
  },
  component: BlogPostPage,
});

function ScrollableBlogTable({ table, captionLabel }: { table: BlogTable; captionLabel: string }) {
  return (
    <div
      role="region"
      aria-label={`${captionLabel} comparison table`}
      tabIndex={0}
      className="my-6 max-w-full overflow-x-auto rounded-xl border border-border bg-card shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
    >
      <table className="w-full min-w-[420px] text-left text-xs md:text-sm">
        <thead className="border-b border-border bg-muted/60 text-muted-foreground">
          <tr>
            {table.headers.map((h, i) => (
              <th key={i} className="px-4 py-3 font-semibold text-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className="transition-colors hover:bg-muted/30">
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="px-4 py-3 text-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BlogPostPage() {
  const { post } = Route.useLoaderData() as { post: BlogPost };
  const relatedProducts = products.filter((p) => post.relatedProductSlugs.includes(p.slug));
  const relatedGuides = (post.relatedGuideSlugs ?? [])
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));

  const handleTocClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <article className="space-y-12">
      {/* Article Header & Breadcrumbs */}
      <section className="border-b border-border bg-peach/10 py-10">
        <div className="container-site max-w-5xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/" className="transition hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="size-3 text-muted-foreground/60" aria-hidden="true" />
            <Link to="/blog" className="transition hover:text-foreground">
              Guides
            </Link>
            <ChevronRight className="size-3 text-muted-foreground/60" aria-hidden="true" />
            <span className="font-medium text-foreground truncate max-w-xs">{post.title}</span>
          </nav>

          <div className={post.heroImage ? "grid items-center gap-8 lg:grid-cols-12" : ""}>
            <div className={post.heroImage ? "space-y-4 lg:col-span-7" : "space-y-4"}>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full bg-peach px-3 py-1 font-semibold text-navy">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {post.readingTime}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="size-3.5" aria-hidden="true" />
                  {post.publishedDate}
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              <p className="max-w-3xl text-lg text-muted-foreground">{post.summary}</p>

              <div className="flex items-center gap-3 pt-2 text-xs text-muted-foreground">
                <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                  <User className="size-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{post.author.name}</p>
                  <p className="text-muted-foreground">{post.author.role}</p>
                </div>
              </div>
            </div>

            {post.heroImage && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-soft">
                  <picture className="block aspect-square w-full">
                    <source srcSet={post.heroImage.avif} type="image/avif" />
                    <img
                      src={post.heroImage.webp}
                      alt={post.heroImage.alt}
                      width={post.heroImage.width}
                      height={post.heroImage.height}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Area: 2 Columns */}
      <section className="container-site max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Main Content Body */}
          <div className="min-w-0 space-y-10 lg:col-span-8">
            {/* Top Table of Contents for mobile & tablet viewports */}
            <nav
              aria-label="Table of contents"
              className="rounded-2xl border border-border bg-card p-5 shadow-soft lg:hidden"
            >
              <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                In This Guide
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {post.tableOfContents.map((toc) => (
                  <li key={toc.id}>
                    <a
                      href={`#${toc.id}`}
                      onClick={(e) => handleTocClick(e, toc.id)}
                      className="inline-block py-0.5 text-muted-foreground transition hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      &bull; {toc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {post.introParagraphs && post.introParagraphs.length > 0 && (
              <div className="space-y-4 text-base leading-relaxed text-foreground/90">
                {post.introParagraphs.map((para, idx) => (
                  <p key={idx}>
                    <RichText text={para} />
                  </p>
                ))}
              </div>
            )}

            {post.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  {section.title}
                </h2>

                {section.paragraphs.length > 0 && (
                  <div className="space-y-4 text-base leading-relaxed text-foreground/90">
                    {section.paragraphs.map((para, i) => (
                      <p key={i}>
                        <RichText text={para} />
                      </p>
                    ))}
                  </div>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-foreground/90">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <RichText text={bullet} />
                      </li>
                    ))}
                  </ul>
                )}

                {section.orderedList && section.orderedList.length > 0 && (
                  <ol className="list-decimal space-y-2.5 pl-5 text-base leading-relaxed text-foreground/90">
                    {section.orderedList.map((item, oIdx) => (
                      <li key={oIdx}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ol>
                )}

                {section.afterOrderedParagraphs && section.afterOrderedParagraphs.length > 0 && (
                  <div className="space-y-4 text-base leading-relaxed text-foreground/90">
                    {section.afterOrderedParagraphs.map((para, idx) => (
                      <p key={idx}>
                        <RichText text={para} />
                      </p>
                    ))}
                  </div>
                )}

                {/* Table if present */}
                {section.table && (
                  <ScrollableBlogTable table={section.table} captionLabel={section.title} />
                )}

                {section.afterTableParagraphs && section.afterTableParagraphs.length > 0 && (
                  <div className="space-y-4 text-base leading-relaxed text-foreground/90">
                    {section.afterTableParagraphs.map((para, idx) => (
                      <p key={idx}>
                        <RichText text={para} />
                      </p>
                    ))}
                  </div>
                )}

                {/* H3 Subsections if present */}
                {section.subsections && section.subsections.length > 0 && (
                  <div className="space-y-6 pt-2">
                    {section.subsections.map((sub) => (
                      <div key={sub.id} id={sub.id} className="scroll-mt-24 space-y-3">
                        <h3 className="text-xl font-semibold tracking-tight text-foreground">
                          {sub.title}
                        </h3>
                        {sub.paragraphs && sub.paragraphs.length > 0 && (
                          <div className="space-y-4 text-base leading-relaxed text-foreground/90">
                            {sub.paragraphs.map((para, pIdx) => (
                              <p key={pIdx}>
                                <RichText text={para} />
                              </p>
                            ))}
                          </div>
                        )}
                        {sub.orderedList && sub.orderedList.length > 0 && (
                          <ol className="list-decimal space-y-2.5 pl-5 text-base leading-relaxed text-foreground/90">
                            {sub.orderedList.map((item, oIdx) => (
                              <li key={oIdx}>
                                <RichText text={item} />
                              </li>
                            ))}
                          </ol>
                        )}
                        {sub.table && (
                          <ScrollableBlogTable table={sub.table} captionLabel={sub.title} />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {section.afterSubsectionsParagraphs &&
                  section.afterSubsectionsParagraphs.length > 0 && (
                    <div className="space-y-4 pt-1 text-base leading-relaxed text-foreground/90">
                      {section.afterSubsectionsParagraphs.map((para, idx) => (
                        <p key={idx}>
                          <RichText text={para} />
                        </p>
                      ))}
                    </div>
                  )}

                {/* Checklist if present (rendered as accessible non-interactive list) */}
                {section.checklist && (
                  <div className="my-6 rounded-2xl border border-primary/20 bg-primary/5 p-6 shadow-soft">
                    {section.checklist.title && (
                      <h3 className="mb-4 text-base font-bold text-foreground">
                        {section.checklist.title}
                      </h3>
                    )}
                    <ul className="space-y-3">
                      {section.checklist.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-foreground">
                          <CheckCircle2
                            className="size-4 shrink-0 text-primary mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* FAQ Section (H3 questions + verbatim answers matching FAQPage JSON-LD) */}
                {section.faqs && section.faqs.length > 0 && (
                  <div className="space-y-4 pt-1">
                    {section.faqs.map((faq) => (
                      <div
                        key={faq.id}
                        id={faq.id}
                        className="rounded-xl border border-border/70 bg-card p-5 shadow-soft"
                      >
                        <h3 className="text-base font-semibold text-foreground">{faq.question}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* External Sources list */}
                {section.sources && section.sources.length > 0 && (
                  <ul className="space-y-2.5 rounded-2xl border border-border/70 bg-muted/20 p-5 text-sm leading-relaxed text-foreground/90">
                    {section.sources.map((src, sIdx) => (
                      <li key={sIdx} className="break-words">
                        <span>{src.label}: </span>
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-primary underline underline-offset-4 break-all transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                        >
                          {src.url}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Pro Tip Box if present */}
                {section.proTip && (
                  <div className="my-6 flex items-start gap-3.5 rounded-2xl border border-amber-500/20 bg-amber-50/60 dark:bg-amber-950/20 p-5 text-sm">
                    <Lightbulb
                      className="size-5 shrink-0 text-amber-600 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-bold text-amber-900 dark:text-amber-200">
                        Printzy Pro Tip:{" "}
                      </span>
                      <span className="text-amber-950/90 dark:text-amber-100/90">
                        {section.proTip}
                      </span>
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* In-article CTA box */}
            <div className="rounded-2xl border border-primary/20 bg-gradient-to-r from-peach/30 to-background p-6 md:p-8">
              <h3 className="text-xl font-bold text-foreground">
                Need a Digital Mockup with Your Logo?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Email or WhatsApp your logo vector file. We will generate a free 3D digital mockup
                on your requested packaging format and confirm exact quantities and lead times.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild size="default" shimmer>
                  <Link to="/quote" search={{ product: undefined }}>
                    Request Free Mockup & Quote
                  </Link>
                </Button>
                <Button
                  asChild
                  size="default"
                  variant="outline"
                  onClick={() => trackGtmWhatsAppClick("blog_in_article_cta")}
                >
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon />
                    WhatsApp Us Directly
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Sticky Sidebar on Desktop */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {/* Table of Contents (Desktop sidebar; mobile renders top TOC) */}
              <div className="hidden rounded-2xl border border-border bg-card p-5 shadow-soft lg:block">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  In This Guide
                </h3>
                <nav aria-label="In this guide" className="mt-3 space-y-2 text-sm">
                  {post.tableOfContents.map((toc) => (
                    <a
                      key={toc.id}
                      href={`#${toc.id}`}
                      onClick={(e) => handleTocClick(e, toc.id)}
                      className="block text-muted-foreground transition hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      &bull; {toc.title}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Related Products */}
              {relatedProducts.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                  <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
                    <Package className="size-4 text-primary" />
                    Related Products
                  </h3>
                  <div className="mt-4 space-y-3">
                    {relatedProducts.map((p) => (
                      <Link
                        key={p.slug}
                        to="/products/$slug"
                        params={{ slug: p.slug }}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 p-3 transition hover:border-primary/50 hover:bg-muted"
                      >
                        <div>
                          <p className="text-xs font-semibold text-foreground group-hover:text-primary">
                            {p.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            MOQ {p.specs.moq} &bull; {p.specs.leadTime}
                          </p>
                        </div>
                        <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Fast WhatsApp Help Box */}
              <div className="rounded-2xl border border-[#25D366]/30 bg-[#25D366]/5 p-5">
                <h4 className="text-sm font-bold text-foreground">Have Packaging Questions?</h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Our prepress team is ready to answer questions about sizes, file formats, and
                  delivery timelines.
                </p>
                <div className="mt-4">
                  <Button
                    asChild
                    size="sm"
                    className="w-full bg-[#25D366] text-white hover:bg-[#20ba59]"
                    onClick={() => trackGtmWhatsAppClick("blog_sidebar_button")}
                  >
                    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon />
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Guides & Napkins Strip */}
      {relatedGuides.length > 0 && (
        <section
          aria-labelledby="related-guides-heading"
          className="container-site max-w-5xl border-t border-border pt-10"
        >
          <h2 id="related-guides-heading" className="text-xl font-bold text-foreground">
            Related Guides &amp; Product Specs
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.slug}
                to="/blog/$slug"
                params={{ slug: guide.slug }}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:border-secondary/50 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {guide.category}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold leading-snug text-foreground group-hover:text-secondary">
                    {guide.title}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Read Guide
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
            {relatedProducts[0] && (
              <Link
                to="/products/$slug"
                params={{ slug: relatedProducts[0].slug }}
                className="group flex flex-col justify-between rounded-2xl border border-primary/30 bg-primary/5 p-5 shadow-soft transition hover:border-primary hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Product Range
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold leading-snug text-foreground group-hover:text-secondary">
                    {relatedProducts[0].title}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  View Specifications
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Related Packaging Products Hub */}
      <section className="container-site max-w-5xl border-t border-border pt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Explore Related Custom Packaging</h2>
          <Link to="/products" className="text-sm font-medium text-primary hover:underline">
            View All Products &rarr;
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {products.slice(0, 3).map((prod) => (
            <div
              key={prod.slug}
              className="rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <h3 className="text-base font-bold text-foreground">{prod.title}</h3>
              <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{prod.intro}</p>
              <div className="mt-4">
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link to="/products/$slug" params={{ slug: prod.slug }}>
                    View Specifications
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <QuoteCTA />
    </article>
  );
}
