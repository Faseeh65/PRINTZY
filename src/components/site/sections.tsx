import { useState, useEffect, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import {
  Check,
  BadgeCheck,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Package,
  Printer,
  Sparkles,
  Layers,
  Tag,
  MessageSquare,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal, SectionHeader, ProductCard, IndustryCard, StepCard } from "./primitives";
import { QuoteRequestForm } from "./QuoteRequestForm";
import { site } from "@/data/site";
import { products } from "@/data/products";
import { industries } from "@/data/industries";
import { faqs } from "@/data/faqs";
import { clientReviews, clientLogos, caseStudies } from "@/data/proof";
import { images, gallery, responsiveImageProps } from "@/data/images";
import { trackGtmWhatsAppClick } from "@/lib/gtm";
import { buildWhatsAppUrl } from "@/config/business-facts";

import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

/* ───────── Shared helpers ───────── */
export function WhatsAppButton({
  variant = "outline" as const,
  label = "Chat on WhatsApp",
}: {
  variant?: "outline" | "outlineLight";
  label?: string;
}) {
  return (
    <Button asChild size="lg" variant={variant}>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackGtmWhatsAppClick("section_button")}
      >
        <WhatsAppIcon />
        {label}
      </a>
    </Button>
  );
}

/* ───────── 1. HERO — brand launch partner composition ───────── */
export function Hero() {
  return (
    <section className="bg-hero border-b border-border/50 section-pad">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Copy */}
        <div>
          <Reveal delay={100}>
            <h1 className="tracking-tight text-balance">Launch Your Brand with One Partner.</h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              From custom packaging and premium printing to complete branding solutions, Printzy
              helps businesses build professional brands without dealing with multiple vendors.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <Link to="/quote" search={{ product: undefined }}>
                  Get a Free Quote
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#solutions">
                  <span>Explore Packaging Solutions</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={250}>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-medium text-foreground sm:grid-cols-3">
              {[
                "Custom Packaging",
                "Printing",
                "Branding",
                "Design",
                "Consultation",
                "Production Management",
              ].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-secondary" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Clean calm packaging showcase — cup + box + bag */}
        <Reveal delay={150} className="relative mx-auto w-full max-w-lg">
          <div className="relative aspect-[4/3]">
            <img
              src={images.food}
              {...responsiveImageProps(images.food, "(min-width: 1024px) 50vw, 100vw")}
              alt="Custom branded food box, coffee cup and takeaway packaging suite by Printzy"
              width={1024}
              height={768}
              fetchPriority="high"
              className="h-full w-full rounded-2xl border border-border/50 object-cover shadow-soft"
            />
            <img
              src={images.cups}
              {...responsiveImageProps(images.cups, "(min-width: 1024px) 20vw, 35vw")}
              alt="Custom printed coffee cups for growing brands in Pakistan"
              width={400}
              height={400}
              loading="lazy"
              className="absolute -left-3 -top-3 w-[34%] rounded-xl border-4 border-card object-cover shadow-lift md:-left-6 md:-top-5"
            />
            <img
              src={images.bags}
              {...responsiveImageProps(images.bags, "(min-width: 1024px) 20vw, 35vw")}
              alt="Kraft and white paper bags with custom logo printing"
              width={400}
              height={400}
              loading="lazy"
              className="absolute -bottom-3 -right-3 w-[32%] rounded-xl border-4 border-card object-cover shadow-lift md:-bottom-5 md:-right-6"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── 2. TRUST SECTION — partner credibility without hype ───────── */
const trustPillars = [
  {
    title: "Everything under one roof",
    text: "Custom packaging, printing, branding, and consultation coordinated by one team.",
  },
  {
    title: "Pre-production proof approval",
    text: "Inspect your digital mockup before production starts so branding stays consistent.",
  },
  {
    title: "Partner-verified quality",
    text: "Produced through trusted manufacturing partners with dedicated quality control.",
  },
  {
    title: "Built for growing brands",
    text: "Structured guidance and responsive quotes tailored for small and medium businesses.",
  },
];

export function TrustBar() {
  return (
    <section
      aria-label="Why growing businesses partner with Printzy"
      className="border-b border-border/60 bg-card py-8"
    >
      <div className="container-site">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPillars.map((item) => (
            <div key={item.title} className="space-y-1">
              <p className="font-display text-sm font-semibold text-foreground">{item.title}</p>
              <p className="text-xs leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 3. SOLUTIONS — Complete Packaging Solutions ───────── */
const solutionCards = [
  {
    icon: Package,
    title: "Custom Packaging",
    text: "Branded boxes, paper bags, coffee cups, food cartons, and napkins built around your product.",
    to: "/products",
  },
  {
    icon: Printer,
    title: "Printing Solutions",
    text: "Coordinated colour printing across kraft, paperboard, corrugated board, and tissue stock.",
    to: "/how-it-works",
  },
  {
    icon: Sparkles,
    title: "Branding",
    text: "Consistent logo presentation across every item your customer holds, unboxes, or takes home.",
    to: "/products/custom-takeaway-packaging",
  },
  {
    icon: Layers,
    title: "Packaging Design",
    text: "Artwork prepress guidance, dieline alignment, and digital mockups ready for sign-off.",
    to: "/artwork-guide",
  },
  {
    icon: Tag,
    title: "Labels & Stickers",
    text: "Custom seal stickers, cup sleeves, and branded packaging labels for flexible rollouts.",
    to: "/products/cup-sleeves-stickers",
  },
  {
    icon: MessageSquare,
    title: "Consultation",
    text: "Practical advice on material grade, sizing, and quantities tailored to growing brands.",
    to: "/quote",
  },
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="section-pad bg-background">
      <div className="container-site">
        <SectionHeader
          title="Complete Packaging Solutions"
          text="Whether you're launching a new business or scaling an existing one, Printzy manages every stage of your packaging journey."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutionCards.map((card, idx) => (
            <IndustryCard
              key={card.title}
              icon={card.icon}
              title={card.title}
              text={card.text}
              to={card.to}
              delay={CARD_DELAYS[idx % CARD_DELAYS.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export const OneSupplierSection = SolutionsSection;

const CARD_DELAYS = [100, 150, 200, 250] as const;

/* ───────── 4. PRODUCTS — verified Printzy catalog ───────── */
export function ProductsSection({ heading = "h2" as "h1" | "h2" }) {
  return (
    <section id="products" className="section-pad bg-background">
      <div className="container-site">
        <SectionHeader
          as={heading}
          title="Custom Branded Packaging We Deliver"
          text="We help businesses create premium branded packaging—coordinating cups, boxes, paper bags, napkins, sleeves, and stickers through one reliable partner."
        />
        {/* Clean balanced grid showing Printzy's verified packaging categories */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, idx) => (
            <div
              key={p.slug}
              className={
                idx < 2
                  ? "h-full flex flex-col sm:col-span-1 lg:col-span-2"
                  : "h-full flex flex-col sm:col-span-1"
              }
            >
              <ProductCard {...p} delay={CARD_DELAYS[idx % CARD_DELAYS.length]} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 5. INDUSTRIES — Small & Medium Businesses ───────── */
export function IndustriesSection({ heading = "h2" as "h1" | "h2" }) {
  return (
    <section id="industries" className="section-pad bg-card border-y border-border/50">
      <div className="container-site">
        <SectionHeader
          as={heading}
          title="Industries We Serve"
          text="Built for small and medium businesses launching or scaling products—from local cafés and restaurants to skincare and retail brands."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i, idx) => (
            <IndustryCard key={i.title} {...i} delay={CARD_DELAYS[idx % CARD_DELAYS.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 6. PROCESS — 5 visually simple steps ───────── */
const steps = [
  {
    title: "Tell us about your product.",
    text: "Share your product type, sizing requirements, estimated volume, and brand direction.",
  },
  {
    title: "Choose your packaging.",
    text: "Select the right packaging formats, materials, and print finishes with partner guidance.",
  },
  {
    title: "Approve artwork.",
    text: "Review your 3D digital mockup and print layout until your team signs off cleanly.",
  },
  {
    title: "Production begins.",
    text: "Your order enters production through trusted manufacturing partners with quality checks.",
  },
  {
    title: "Delivery.",
    text: "Completed packaging is packed and shipped straight to your doorstep across Pakistan.",
  },
];

const STEP_DELAYS = [100, 150, 200, 250, 300] as const;

export function HowItWorksSection({ heading = "h2" as "h1" | "h2" }) {
  return (
    <section id="process" className="section-pad bg-card border-y border-border/50">
      <div className="container-site">
        <SectionHeader
          as={heading}
          title="How It Works"
          text="Five straightforward steps from product conversation to delivered packaging."
        />
        <ol className="grid gap-8 md:grid-cols-5">
          {steps.map((s, i) => (
            <StepCard
              key={s.title}
              n={i + 1}
              title={s.title}
              text={s.text}
              delay={STEP_DELAYS[i % STEP_DELAYS.length]}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── 7. WHY PRINTZY — 6 exact positioning cards ───────── */
const features = [
  {
    icon: Handshake,
    title: "One Partner",
    text: "No need to manage multiple suppliers.",
  },
  {
    icon: Layers,
    title: "Complete Solution",
    text: "Packaging, printing and branding under one roof.",
  },
  {
    icon: BadgeCheck,
    title: "Reliable Quality",
    text: "Produced through trusted manufacturing partners with quality control.",
  },
  {
    icon: MessageSquare,
    title: "Business Consultation",
    text: "Helping brands choose the right packaging for their products.",
  },
  {
    icon: Sparkles,
    title: "Professional Branding",
    text: "Packaging designed to increase brand value.",
  },
  {
    icon: Clock,
    title: "Fast Communication",
    text: "Quick quotations and dedicated customer support.",
  },
];

export function WhySection() {
  return (
    <section id="why-printzy" className="section-pad bg-background">
      <div className="container-site">
        <SectionHeader
          title="Why Growing Brands Choose Printzy"
          text="Instead of juggling separate packaging, print, and design vendors, businesses work with one dependable launch partner."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, idx) => (
            <IndustryCard key={f.title} {...f} delay={CARD_DELAYS[idx % CARD_DELAYS.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 7. GALLERY — masonry with lightbox ───────── */
export function GalleryGrid({ items = gallery }: { items?: typeof gallery }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const GALLERY_DELAYS = [100, 200, 300] as const;

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight")
        setLightbox((prev) => (prev !== null ? (prev + 1) % items.length : null));
      if (e.key === "ArrowLeft")
        setLightbox((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : null));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, items.length, closeLightbox]);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((g, idx) => (
          <Reveal
            key={g.alt}
            delay={GALLERY_DELAYS[idx % GALLERY_DELAYS.length]}
            className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl shadow-sm cursor-pointer"
          >
            <button
              type="button"
              onClick={() => setLightbox(idx)}
              className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
              aria-label={`View ${g.alt} fullscreen`}
            >
              <img
                src={g.src}
                {...responsiveImageProps(
                  g.src,
                  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
                )}
                alt={g.alt}
                width={g.w}
                height={g.h}
                loading="lazy"
                className="w-full transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox overlay */}
      {lightbox !== null && items[lightbox] != null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-label="Image lightbox"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-card/90 p-2 text-foreground shadow-soft hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            ✕
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-card/90 p-2 text-foreground shadow-soft hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lightbox - 1 + items.length) % items.length);
                }}
                aria-label="Previous image"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-card/90 p-2 text-foreground shadow-soft hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((lightbox + 1) % items.length);
                }}
                aria-label="Next image"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
          <img
            src={items[lightbox]!.src}
            alt={items[lightbox]!.alt}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-lift animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export function FeaturedWork() {
  return (
    <section className="section-pad bg-muted/30">
      <div className="container-site">
        <SectionHeader eyebrow="Our work" title="Featured Work" />
        <GalleryGrid />
        <div className="mt-8 text-center">
          <Link
            to="/gallery"
            className="group inline-flex min-h-11 items-center gap-1 font-display font-semibold text-secondary hover:text-secondary-hover"
          >
            <span>View Full Gallery</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-1.5"
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────── Proof / Testimonials (unchanged — strict authenticity guard) ───────── */
export function ProofSection() {
  const [i, setI] = useState(0);
  const n = clientReviews.length;

  if (n === 0 && clientLogos.length === 0 && caseStudies.length === 0) {
    return null;
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setI((i - 1 + n) % n);
    else if (e.key === "ArrowRight") setI((i + 1) % n);
  };

  return (
    <section className="section-pad bg-accent">
      <div className="container-site">
        <SectionHeader eyebrow="Verified Proof" title="Trusted by Food Brands in Pakistan" />

        {clientLogos.length > 0 && (
          <div className="mb-12 flex flex-wrap items-center justify-center gap-8 opacity-80">
            {clientLogos.map((logo) => (
              <img
                key={logo.name}
                src={logo.logoUrl}
                alt={`${logo.name} custom packaging`}
                className="h-10 max-w-[140px] object-contain grayscale transition hover:grayscale-0"
              />
            ))}
          </div>
        )}

        {n > 0 && (
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-label="Verified client testimonials"
            role="region"
            className="mx-auto max-w-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl p-2"
          >
            <div aria-live="polite" className="overflow-hidden min-h-[220px]">
              {clientReviews[i] && (
                <div
                  key={i}
                  className="animate-fade-in rounded-2xl border border-border bg-card p-6 shadow-soft"
                >
                  <p className="text-base sm:text-lg italic text-foreground">
                    &ldquo;{clientReviews[i].reviewText}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                    <div>
                      <div className="font-bold text-foreground">{clientReviews[i].clientName}</div>
                      <div className="text-sm text-muted-foreground">
                        {clientReviews[i].businessName} &bull; {clientReviews[i].city}
                      </div>
                    </div>
                    {clientReviews[i].verifiedOrder && (
                      <span className="rounded-full bg-peach px-3 py-1 text-xs font-semibold text-navy">
                        {clientReviews[i].verifiedOrder}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {n > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Previous review"
                  onClick={() => setI((i - 1 + n) % n)}
                >
                  <ChevronLeft />
                </Button>
                {clientReviews.map((_, k) => (
                  <button
                    key={k}
                    aria-label={`Show review ${k + 1}`}
                    aria-current={k === i ? "true" : "false"}
                    onClick={() => setI(k)}
                    className="flex size-11 items-center justify-center"
                  >
                    <span
                      className={`block rounded-full transition-all ${
                        k === i ? "h-2.5 w-6 bg-navy" : "size-2.5 bg-border"
                      }`}
                    />
                  </button>
                ))}
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Next review"
                  onClick={() => setI((i + 1) % n)}
                >
                  <ChevronRight />
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export const Testimonials = ProofSection;

/* ───────── 8. FAQ — smooth accordion ───────── */
export function FAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const safeJsonLd = JSON.stringify(faqSchema).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");

  return (
    <section className="section-pad">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd }} />
      <div className="container-site">
        <SectionHeader title="Frequently asked questions" />
        <Accordion
          type="single"
          collapsible
          className="mx-auto max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card px-6 shadow-sm"
        >
          {faqs.map((f, k) => (
            <AccordionItem key={f.q} value={`f${k}`} className="border-0">
              <AccordionTrigger className="min-h-14 text-left font-display text-base font-semibold text-foreground">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ───────── 9. HOMEPAGE QUOTE FORM + CALL TO ACTION ───────── */
export function HomeQuoteSection() {
  return (
    <section id="quote-form" className="section-pad bg-muted/40 border-t border-border/60">
      <div className="container-site grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 lg:col-span-5">
          <h2 className="text-balance">Ready to Build Your Brand?</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Let&apos;s create packaging your customers will remember. Tell us what you are launching
            and get one partner managing custom packaging, printing, and branding under one roof.
          </p>
          <ul className="space-y-3 pt-2 text-sm text-foreground">
            {[
              "Custom packaging, printing, branding & design support",
              "Free digital mockup and consultation before production",
              "Produced through trusted partners with quality control",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" variant="outline">
              <Link to="/quote" search={{ product: undefined }}>
                Open Full Quote Page
              </Link>
            </Button>
            <WhatsAppButton />
          </div>
        </div>

        <div className="lg:col-span-7">
          <QuoteRequestForm idPrefix="home-quote" submitLabel="Request a Quote" />
        </div>
      </div>
    </section>
  );
}

/* ───────── 10. FINAL CTA BAND (shared across interior pages) ───────── */
export function QuoteCTA() {
  return (
    <section className="bg-navy section-pad text-navy-foreground">
      <Reveal className="container-site text-center">
        <h2 className="text-navy-foreground">Ready to Build Your Brand?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-navy-foreground/85">
          Let&apos;s create packaging your customers will remember.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/quote" search={{ product: undefined }}>
              Request a Quote
            </Link>
          </Button>
          <WhatsAppButton variant="outlineLight" />
        </div>
      </Reveal>
    </section>
  );
}

/* ───────── PageHero (shared) ───────── */
export function PageHero({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-hero py-12 sm:py-14 md:py-16 bg-grain">
      <div className="container-site max-w-3xl text-center relative z-10">
        <h1 className="text-balance">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{text}</p>
      </div>
    </section>
  );
}
