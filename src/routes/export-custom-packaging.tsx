import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, QuoteCTA } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
import { InternationalGlobeShowcase } from "@/components/site/international-globe";

export const Route = createFileRoute("/export-custom-packaging")({
  head: () =>
    seo({
      title: "Custom Packaging Export Inquiries from Pakistan | Printzy",
      description:
        "Discuss a custom packaging inquiry for an international destination. Export quantities, documentation, shipping, and terms are confirmed per request.",
      path: "/export-custom-packaging",
    }),
  component: ExportCustomPackaging,
});

function ExportCustomPackaging() {
  return (
    <>
      <PageHero
        title="International Packaging Inquiries"
        text="Share your product and destination details so our team can review whether the order requirements and logistics can be supported."
      />
      <section className="section-pad">
        <div className="container-site max-w-7xl space-y-12">
          {/* Interactive 3D Globe Showcase */}
          <InternationalGlobeShowcase />

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Product and quantity",
                  text: "Tell us the packaging format, dimensions, print requirements, and requested quantity.",
                },
                {
                  title: "Destination",
                  text: "Include the destination country, city or port, and any delivery requirements.",
                },
                {
                  title: "Documents and terms",
                  text: "List any shipping terms or product documents you need us to review. Availability is confirmed for each inquiry.",
                },
              ].map(({ title, text }) => (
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
              <h2 className="text-xl font-bold">Request an export review</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Export MOQ, production timing, transport options, documents, and payment terms are
                not published as fixed offers. Include your requirements so the team can respond
                with the details that apply to your shipment.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/contact">Contact Printzy</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/quote" search={{ product: undefined }}>
                    Start a quote request
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <QuoteCTA />
    </>
  );
}
