import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, QuoteCTA } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/pricing-guide")({
  head: () =>
    seo({
      title: "Custom Packaging Pricing Guide | Printzy",
      description:
        "Learn which product, size, material, print, finishing, and quantity details shape a custom packaging quote.",
      path: "/pricing-guide",
    }),
  component: PricingGuide,
});

const factors = [
  {
    title: "Packaging format",
    text: "Cups, boxes, bags, napkins, and sleeves use different materials and production setups.",
  },
  {
    title: "Size and construction",
    text: "Dimensions, wall structure, closures, and inserts affect the material and production plan.",
  },
  {
    title: "Quantity and print details",
    text: "Share the required quantity, artwork, print coverage, and finish so the team can prepare a relevant quote.",
  },
];

function PricingGuide() {
  return (
    <>
      <PageHero
        title="How Custom Packaging Is Priced"
        text="Each quote is based on the product specification and order details. Printzy does not publish a universal per-piece price for custom work."
      />
      <section className="section-pad">
        <div className="container-site max-w-5xl">
          <div className="grid gap-6 md:grid-cols-3">
            {factors.map(({ title, text }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-2xl border border-border/70 border-t-2 border-t-secondary bg-card p-6 shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-secondary/50 hover:border-t-secondary hover:shadow-soft"
              >
                <h2 className="font-display text-lg sm:text-[1.1875rem] font-semibold leading-snug text-foreground">
                  {title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-6">
            <h2 className="text-xl font-bold">To request a useful estimate</h2>
            <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-muted-foreground">
              <li>Choose a product and share the size or a sample reference.</li>
              <li>Tell us your planned quantity and destination.</li>
              <li>Attach or describe your artwork and any material or finish requirements.</li>
              <li>Review the written quote, schedule, and terms before approving production.</li>
            </ol>
            <Button asChild className="mt-5">
              <Link to="/quote" search={{ product: undefined }}>
                Request a quote
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <QuoteCTA />
    </>
  );
}
