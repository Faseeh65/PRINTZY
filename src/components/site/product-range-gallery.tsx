import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, Images } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface ProductRangePhoto {
  /** Primary AVIF path served from /public/images/... */
  avif: string;
  /** WebP fallback path for pre-AVIF browsers */
  webp: string;
  /** Natural, descriptive alt text derived from the product title and description */
  alt: string;
  fileName: string;
  width?: number;
  height?: number;
  fit?: "cover" | "contain";
}

export interface ProductRangeItem {
  id: string;
  title: string;
  description: string;
  photos: ProductRangePhoto[];
}

export interface ProductRangeGalleryProps {
  headingId: string;
  title: string;
  subtitle: string;
  headerAction?: React.ReactNode;
  items: ProductRangeItem[];
  quoteProductSlug: string;
  sectionClassName?: string;
  gridClassName?: string;
  eagerFirstImage?: boolean;
  showCardQuoteLink?: boolean;
}

interface LightboxState {
  item: ProductRangeItem;
  photoIndex: number;
}

interface PictureProps {
  photo: ProductRangePhoto;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  constrainToNaturalSize?: boolean;
}

export function RangePicture({
  photo,
  className,
  loading = "lazy",
  fetchPriority = "auto",
  constrainToNaturalSize = false,
}: PictureProps) {
  const sizeCapStyle =
    constrainToNaturalSize && photo.width && photo.height
      ? { maxWidth: photo.width, maxHeight: photo.height }
      : undefined;

  return (
    <picture
      className={
        constrainToNaturalSize
          ? "flex h-full w-full items-center justify-center"
          : "block h-full w-full"
      }
    >
      <source srcSet={photo.avif} type="image/avif" />
      <img
        src={photo.webp}
        alt={photo.alt}
        width={photo.width ?? 1024}
        height={photo.height ?? 1024}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        style={sizeCapStyle}
        className={className}
      />
    </picture>
  );
}

export function ProductRangeGallery({
  headingId,
  title,
  subtitle,
  headerAction,
  items,
  quoteProductSlug,
  sectionClassName = "section-pad bg-muted/30 border-y border-border/40",
  gridClassName: customGridClassName,
  eagerFirstImage = false,
  showCardQuoteLink = false,
}: ProductRangeGalleryProps) {
  const [lightbox, setLightbox] = React.useState<LightboxState | null>(null);

  const openLightbox = React.useCallback((item: ProductRangeItem, photoIndex = 0) => {
    setLightbox({ item, photoIndex });
  }, []);

  const stepPhoto = React.useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.item.photos.length;
      if (total <= 1) return prev;
      return {
        ...prev,
        photoIndex: (prev.photoIndex + delta + total) % total,
      };
    });
  }, []);

  React.useEffect(() => {
    if (!lightbox) return;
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
  }, [lightbox, stepPhoto]);

  const activePhoto = lightbox ? lightbox.item.photos[lightbox.photoIndex] : undefined;

  const gridClassName =
    customGridClassName ??
    (items.length === 1
      ? "mx-auto grid max-w-sm grid-cols-1 gap-6"
      : items.length === 2
        ? "mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2"
        : items.length === 3
          ? "mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4");

  return (
    <section aria-labelledby={headingId} className={sectionClassName}>
      <div className="container-site">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 id={headingId} className="text-2xl font-bold text-foreground sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
          {headerAction && <div className="mt-3">{headerAction}</div>}
        </div>

        <div className={gridClassName}>
          {items.map((item, cardIndex) => {
            const mainPhoto = item.photos[0];
            if (!mainPhoto) return null;
            const extraPhotos = item.photos.slice(1);
            const hasMultiple = item.photos.length > 1;
            const isPriority = eagerFirstImage && cardIndex === 0;

            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border/40 bg-card shadow-soft card-lift"
              >
                {/* Main Product Image */}
                <button
                  type="button"
                  onClick={() => openLightbox(item, 0)}
                  aria-label={`View photo gallery for ${item.title}`}
                  className={`group relative aspect-square w-full cursor-pointer overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 ${
                    mainPhoto.fit === "contain" ? "bg-white p-4" : "bg-muted/20"
                  }`}
                >
                  <RangePicture
                    photo={mainPhoto}
                    loading={isPriority ? "eager" : "lazy"}
                    fetchPriority={isPriority ? "high" : "auto"}
                    constrainToNaturalSize={mainPhoto.fit === "contain"}
                    className={
                      mainPhoto.fit === "contain"
                        ? "h-auto max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        : "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    }
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground opacity-0 shadow-soft backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Expand className="size-4" />
                  </span>
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-semibold leading-snug text-foreground">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  )}

                  <div className="mt-auto pt-4">
                    {/* Thumbnail Strip for Extra Angles */}
                    {hasMultiple && (
                      <div
                        className="mb-4 flex flex-wrap items-center gap-2"
                        role="group"
                        aria-label={`More photos of ${item.title}`}
                      >
                        {extraPhotos.slice(0, 4).map((photo, extraIdx) => {
                          const targetIndex = extraIdx + 1;
                          return (
                            <button
                              key={photo.fileName}
                              type="button"
                              onClick={() => openLightbox(item, targetIndex)}
                              aria-label={`Open photo ${targetIndex + 1} of ${item.photos.length} for ${item.title}`}
                              className="size-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-border/60 bg-muted/20 transition-colors hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-1"
                            >
                              <RangePicture
                                photo={photo}
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            </button>
                          );
                        })}
                        {extraPhotos.length > 4 && (
                          <button
                            type="button"
                            onClick={() => openLightbox(item, 5)}
                            aria-label={`View ${extraPhotos.length - 4} more photos of ${item.title}`}
                            className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border/60 bg-muted/40 font-display text-xs font-semibold text-foreground transition-colors hover:border-secondary hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                          >
                            +{extraPhotos.length - 4}
                          </button>
                        )}
                      </div>
                    )}

                    {/* Card Actions */}
                    <div className="flex items-center justify-between gap-2 border-t border-border/40 pt-3">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => openLightbox(item, 0)}
                        className="min-h-9 px-3 text-xs font-semibold text-secondary hover:bg-accent hover:text-secondary"
                      >
                        <Images className="size-4" aria-hidden="true" />
                        {hasMultiple ? `View all ${item.photos.length} photos` : "View photo"}
                      </Button>
                      {showCardQuoteLink && (
                        <Link
                          to="/quote"
                          search={{ product: quoteProductSlug }}
                          className="inline-flex items-center gap-1 font-display text-xs font-semibold text-primary transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                        >
                          <span>Get a Quote</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal (Radix Dialog handles focus trap + Esc) */}
      <Dialog open={Boolean(lightbox)} onOpenChange={(open) => !open && setLightbox(null)}>
        {lightbox && activePhoto && (
          <DialogContent className="max-w-3xl gap-4 border-border/60 bg-card p-4 sm:p-6">
            <DialogHeader className="pr-8 text-left">
              <DialogTitle className="font-display text-lg font-bold text-foreground sm:text-xl">
                {lightbox.item.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {lightbox.item.description || activePhoto.alt}
                {lightbox.item.photos.length > 1
                  ? ` — Photo ${lightbox.photoIndex + 1} of ${lightbox.item.photos.length}`
                  : ""}
              </DialogDescription>
            </DialogHeader>

            <div
              className={`relative overflow-hidden rounded-xl border border-border/40 ${
                activePhoto.fit === "contain" ? "bg-white p-4" : "bg-muted/20"
              }`}
            >
              <div className="mx-auto aspect-square max-h-[60vh] w-full max-w-[540px]">
                <RangePicture
                  photo={activePhoto}
                  loading="eager"
                  constrainToNaturalSize={activePhoto.fit === "contain"}
                  className={
                    activePhoto.fit === "contain"
                      ? "h-auto max-h-full w-auto max-w-full object-contain"
                      : "h-full w-full object-contain"
                  }
                />
              </div>

              {lightbox.item.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/60 bg-card/95 text-foreground shadow-soft transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/60 bg-card/95 text-foreground shadow-soft transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {lightbox.item.photos.length > 1 && (
              <div
                className="flex flex-wrap items-center justify-center gap-2"
                role="tablist"
                aria-label={`Select photo for ${lightbox.item.title}`}
              >
                {lightbox.item.photos.map((photo, idx) => {
                  const isActive = idx === lightbox.photoIndex;
                  return (
                    <button
                      key={photo.fileName}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Photo ${idx + 1}: ${photo.alt}`}
                      onClick={() =>
                        setLightbox((prev) => (prev ? { ...prev, photoIndex: idx } : null))
                      }
                      className={`size-14 cursor-pointer overflow-hidden rounded-lg border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                        isActive
                          ? "border-secondary ring-2 ring-secondary/30"
                          : "border-border/60 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <RangePicture
                        photo={photo}
                        loading="eager"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-col gap-3 border-t border-border/40 pt-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">
                {lightbox.item.photos.length > 1
                  ? "Use Left/Right arrow keys to browse photos, or Esc to close."
                  : "Press Esc to close."}
              </p>
              <Button asChild size="sm">
                <Link to="/quote" search={{ product: quoteProductSlug }}>
                  Request Custom Quote
                </Link>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
