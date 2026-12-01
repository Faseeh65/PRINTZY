import { paperCupRange } from "@/data/paper-cup-range";
import { ProductRangeGallery } from "@/components/site/product-range-gallery";

export function PaperCupRangeSection() {
  return (
    <ProductRangeGallery
      headingId="paper-cup-range-heading"
      title="Our Paper Cup Range"
      subtitle="Browse our cup styles, ice cream cups, and bakery paper essentials available for custom branding and bulk orders. Select any photo to inspect all angles."
      items={paperCupRange}
      quoteProductSlug="custom-paper-cups"
      sectionClassName="section-pad bg-muted/30 border-y border-border/40"
      eagerFirstImage
    />
  );
}
