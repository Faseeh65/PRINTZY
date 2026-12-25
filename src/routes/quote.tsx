import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { resolveProductSlug } from "@/data/products";
import { PageHero } from "@/components/site/sections";
import { QuoteRequestForm } from "@/components/site/QuoteRequestForm";

export { submitQuoteServerFn } from "@/lib/quote-submission";

export const Route = createFileRoute("/quote")({
  validateSearch: (s: Record<string, unknown>) => ({
    product: typeof s["product"] === "string" ? resolveProductSlug(s["product"]) : undefined,
  }),
  head: () =>
    seo({
      title: "Get a Free Packaging Quote | Printzy",
      description:
        "Tell us the product, size and quantity. Printzy will review your request and confirm pricing and timing.",
      path: "/quote",
    }),
  component: Quote,
});

function Quote() {
  const { product } = Route.useSearch();

  return (
    <div className="quote-layout container-site">
      <PageHero
        title="Get a Free Quote"
        text="Share a few details so our team can review your requirements and prepare a quotation."
      />
      <section className="section-pad">
        <div className="w-full">
          <QuoteRequestForm defaultProduct={product} />
        </div>
      </section>
    </div>
  );
}
