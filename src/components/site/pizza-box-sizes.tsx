import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { pizzaBoxSizes, type PizzaBoxItem } from "@/data/pizza-boxes-range";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function PizzaBoxPicture({
  item,
  className,
  style,
}: {
  item: PizzaBoxItem;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <picture className="flex h-full w-full items-center justify-center">
      <source srcSet={item.image} type="image/webp" />
      <img
        src={item.image}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading="lazy"
        decoding="async"
        style={style}
        className={className}
      />
    </picture>
  );
}

export function PizzaBoxSizesSection() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const stepPhoto = React.useCallback((delta: number) => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + pizzaBoxSizes.length) % pizzaBoxSizes.length;
    });
  }, []);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepPhoto(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepPhoto(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, stepPhoto]);

  const activeItem = activeIndex !== null ? pizzaBoxSizes[activeIndex] : undefined;

  return (
    <section
      aria-labelledby="pizza-box-sizes-heading"
      className="section-pad bg-muted/30 border-y border-border/40"
    >
      <div className="container-site">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2
            id="pizza-box-sizes-heading"
            className="text-2xl font-bold text-foreground sm:text-3xl"
          >
            Pizza Box Sizes
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Browse our brown kraft corrugated pizza boxes from Small (8x8x2 inch) to XL (16x16x2
            inch), available in Logo Print and Plain finishes for custom orders.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pizzaBoxSizes.map((item, idx) => (
            <article
              key={item.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-border/40 bg-card shadow-soft card-lift"
            >
              {/* Neutral light background with natural resolution cap (no stretching) */}
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect larger image of ${item.title}`}
                className="group relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden bg-muted/20 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
              >
                <PizzaBoxPicture
                  item={item}
                  style={{
                    maxWidth: `min(100%, ${item.width}px)`,
                    maxHeight: `min(100%, ${item.height}px)`,
                  }}
                  className="h-auto max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground opacity-0 shadow-soft backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="size-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>

                {/* Subtle spec labels for Size and Finish */}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md border border-border/70 bg-muted/40 px-2 py-0.5 font-medium text-foreground">
                    {item.size} ({item.dimensionsLabel})
                  </span>
                  <span className="rounded-md border border-border/70 bg-background px-2 py-0.5 font-medium text-muted-foreground">
                    {item.finish}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/40 pt-3">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveIndex(idx)}
                    className="min-h-9 px-3 text-xs font-semibold text-secondary hover:bg-accent hover:text-secondary"
                  >
                    <Expand className="size-3.5" aria-hidden="true" />
                    Preview box
                  </Button>
                  <Link
                    to="/quote"
                    search={{ product: "custom-pizza-boxes" }}
                    className="inline-flex items-center gap-1 font-display text-xs font-semibold text-primary transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Keyboard Accessible Lightbox Modal (Esc to close + focus trap via Radix Dialog) */}
      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        {activeItem && (
          <DialogContent className="max-w-2xl gap-4 border-border/60 bg-card p-4 sm:p-6">
            <DialogHeader className="pr-8 text-left">
              <DialogTitle className="font-display text-lg font-bold text-foreground sm:text-xl">
                {activeItem.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Size: {activeItem.size} ({activeItem.dimensionsLabel}) · Finish: {activeItem.finish}
              </DialogDescription>
            </DialogHeader>

            <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-xl border border-border/40 bg-muted/20 p-6">
              <PizzaBoxPicture
                item={activeItem}
                style={{
                  maxWidth: `min(100%, ${activeItem.width}px)`,
                  maxHeight: `min(100%, ${activeItem.height}px)`,
                }}
                className="h-auto max-h-[55vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous pizza box size"
                className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/60 bg-card/95 text-foreground shadow-soft transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label="Next pizza box size"
                className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/60 bg-card/95 text-foreground shadow-soft transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-3 border-t border-border/40 pt-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">
                Use Left/Right arrow keys to compare sizes, or Esc to close.
              </p>
              <Button asChild size="sm">
                <Link to="/quote" search={{ product: "custom-pizza-boxes" }}>
                  Get a Free Quote
                </Link>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
