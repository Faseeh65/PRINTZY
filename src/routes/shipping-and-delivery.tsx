import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, QuoteCTA } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/shipping-and-delivery")({
  head: () =>
    seo({
      title: "Packaging Shipping & Delivery | Printzy Pakistan",
      description:
        "Learn what destination and order details to share so Printzy can confirm packaging delivery options and timing.",
      path: "/shipping-and-delivery",
    }),
  component: ShippingAndDelivery,
});

function ShippingAndDelivery() {
  return (
    <>
      <PageHero
        title="Shipping & Delivery Planning"
        text="Delivery options and timing depend on the finished order, destination, and available carrier service. Share the delivery details when requesting a quote."
      />
      <section className="section-pad">
        <div className="container-site max-w-4xl space-y-6">
          <article className="rounded-2xl border border-border/70 border-t-2 border-t-secondary bg-card p-6 shadow-sm">
            <h2 className="font-display text-lg sm:text-xl font-semibold leading-snug text-foreground">
              What we confirm with the order
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Before production is approved, ask for the expected dispatch window, delivery method,
              destination coverage, and any delivery charges applicable to your order.
            </p>
          </article>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="flex h-full flex-col rounded-2xl border border-border/70 border-t-2 border-t-secondary bg-card p-6 shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-secondary/50 hover:border-t-secondary hover:shadow-soft">
              <h2 className="font-display text-lg sm:text-[1.1875rem] font-semibold leading-snug text-foreground">
                Destination details
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                Include the city, delivery address type, and any access or receiving-hour
                requirements. International inquiries should include the destination country and
                port when known.
              </p>
            </article>
            <article className="flex h-full flex-col rounded-2xl border border-border/70 border-t-2 border-t-secondary bg-card p-6 shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-secondary/50 hover:border-t-secondary hover:shadow-soft">
              <h2 className="font-display text-lg sm:text-[1.1875rem] font-semibold leading-snug text-foreground">
                Receiving the shipment
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                Confirm the shipment count and packaging condition at receipt. If there is an issue,
                contact the team and follow the reporting steps in the return and reprint policy.
              </p>
            </article>
          </div>
          <Button asChild>
            <Link to="/quote" search={{ product: undefined }}>
              Include delivery in my quote
            </Link>
          </Button>
        </div>
      </section>
      <QuoteCTA />
    </>
  );
}
