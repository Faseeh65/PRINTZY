import { useEffect, useState, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, Phone, Truck, Menu, Globe, ChevronDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { site, navLinks } from "@/data/site";
import { products } from "@/data/products";
import { trackGtmWhatsAppClick } from "@/lib/gtm";

import { industries } from "@/data/industries";
import { industryPhotos, alternatePhotos } from "@/data/showcase";
import { responsiveImageProps } from "@/data/images";

export function TopBar() {
  return (
    <div className="announcement hidden bg-navy text-sm text-navy-foreground md:block">
      <div className="container-site flex h-9 items-center justify-end gap-6">
        <Link
          to="/export-custom-packaging"
          className="inline-flex items-center gap-1.5 transition-colors duration-200 text-peach hover:underline font-medium"
        >
          <Globe className="size-4" aria-hidden="true" />
          Worldwide Export Inquiries
        </Link>
        <span className="h-3 w-px bg-white/20" aria-hidden="true" />
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-peach"
        >
          <Mail className="size-4" aria-hidden="true" />
          {site.email}
        </a>
        <a
          href={site.phoneHref}
          className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-peach"
        >
          <Phone className="size-4" aria-hidden="true" />
          {site.phoneDisplay}
        </a>
        <span className="inline-flex items-center gap-2">
          <Truck className="size-4" aria-hidden="true" />
          Nationwide delivery
        </span>
      </div>
    </div>
  );
}

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [preview, setPreview] = useState(0);
  const header = useRef<HTMLElement>(null);
  function showMenu(label: string | null) {
    setMenu(label);
    setPreview(0);
  }

  const [open, setOpen] = useState(false);
  useEffect(() => {
    let previous = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - previous) < 8) return;
      setHidden(y > 160 && y > previous);
      previous = y;
    };
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenu(null);
    };
    document.addEventListener("pointerdown", dismiss);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);
  return (
    <header
      ref={header}
      className="masthead sticky top-0 z-40"
      data-hidden={hidden && !menu && !open}
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu) {
          header.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
          showMenu(null);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) showMenu(null);
      }}
    >
      <div className="container-site flex h-16 items-center justify-between gap-3 py-2 sm:h-18 sm:gap-4">
        <Link to="/" aria-label="Printzy home" className="flex min-w-0 shrink items-center group">
          <img
            src="/images/logo-removebg-preview.png"
            alt="Printzy Custom Packaging"
            width={798}
            height={313}
            className="h-10 w-auto max-w-[min(42vw,10rem)] object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:max-w-none"
          />
        </Link>
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="main-links">
            {navLinks.map((l) => {
              const entries =
                l.to === "/products"
                  ? products.map((p) => ({
                      title: p.title,
                      to: "/products/" + p.slug,
                      image: alternatePhotos[p.slug] ?? p.image,
                    }))
                  : l.to === "/industries"
                    ? industries.map((item, i) => ({ ...item, image: industryPhotos[i]! }))
                    : null;
              const expanded = menu === l.label;
              const src = entries?.[preview]?.image;
              return (
                <li
                  key={l.to}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) showMenu(null);
                  }}
                >
                  <Link to={l.to} onClick={() => showMenu(null)} activeOptions={{ exact: true }}>
                    {l.label}
                  </Link>
                  {entries && (
                    <>
                      <button
                        type="button"
                        aria-label={"Browse " + l.label}
                        aria-expanded={expanded}
                        aria-controls={expanded ? "browse" : undefined}
                        onClick={() => showMenu(expanded ? null : l.label)}
                      >
                        <ChevronDown size={15} />
                      </button>
                      {expanded && (
                        <div id="browse" className="browse">
                          <div className="container-site">
                            <div>
                              {entries.map((item, i) => (
                                <Link
                                  key={item.title}
                                  to={item.to}
                                  onClick={() => showMenu(null)}
                                  onMouseEnter={() => setPreview(i)}
                                  onFocus={() => setPreview(i)}
                                >
                                  {item.title}
                                  <ArrowUpRight size={16} />
                                </Link>
                              ))}
                            </div>
                            {src && (
                              <img
                                key={src}
                                width={320}
                                height={320}
                                alt=""
                                src={src}
                                {...responsiveImageProps(src, "300px")}
                              />
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex" shimmer>
            <Link to="/quote" search={{ product: undefined }}>
              Get a Free Quote <ArrowUpRight aria-hidden />
            </Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="mobile-nav flex flex-col bg-card">
              <SheetTitle className="font-display text-foreground">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation menu links</SheetDescription>
              <nav aria-label="Mobile navigation" className="mt-4 flex flex-col">
                {navLinks.map((l, i) => (
                  <Link
                    style={{ animationDelay: i * 50 + "ms" }}
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center border-b font-display font-medium text-foreground hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pb-4">
                <Button asChild size="lg">
                  <Link to="/quote" search={{ product: undefined }} onClick={() => setOpen(false)}>
                    Get a Free Quote
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

// Deterministic copyright year to prevent SSR/client hydration mismatch
// (Cloudflare Worker SSR system clock can evaluate to 1970 at module load time)
const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer
      className="bg-navy pb-[calc(5rem+env(safe-area-inset-bottom))] text-navy-foreground md:pb-0"
      aria-label="Site footer"
    >
      <div className="container-site footer-top">
        <button
          onClick={() => {
            window.scrollTo({ top: 0 });
            document
              .querySelector<HTMLAnchorElement>('a[href="#main-content"]')
              ?.focus({ preventScroll: true });
          }}
        >
          Back to top <ArrowUp />
        </button>
      </div>
      <h2 className="sr-only">Footer navigation and company information</h2>
      <div className="container-site grid grid-cols-1 gap-x-8 gap-y-10 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-5 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            to="/"
            aria-label="Printzy Custom Packaging home"
            className="inline-block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            <div className="flex items-center gap-1.5">
              <span className="font-display text-2xl md:text-3xl font-black tracking-wider text-white uppercase transition-colors group-hover:text-peach">
                PRINTZY
              </span>
              <span className="size-2 rounded-full bg-peach" />
            </div>
            <p className="mt-1 text-[10px] font-bold tracking-[0.25em] text-peach uppercase">
              Custom Packaging
            </p>
          </Link>
          <p className="mt-4 text-sm text-navy-foreground/85 leading-relaxed">{site.about}</p>
        </div>
        <FooterCol title="Quick links">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/faq"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              FAQ
            </Link>
          </li>
          <li>
            <Link
              to="/request-sample"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Request a Sample
            </Link>
          </li>
        </FooterCol>
        <FooterCol title="Resources">
          <li>
            <Link
              to="/artwork-guide"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Artwork Guide
            </Link>
          </li>
          <li>
            <Link
              to="/quality-and-compliance"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Materials & Documentation
            </Link>
          </li>
          <li>
            <Link
              to="/pricing-guide"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Pricing Guide
            </Link>
          </li>
          <li>
            <Link
              to="/shipping-and-delivery"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Shipping & Delivery
            </Link>
          </li>
          <li>
            <Link
              to="/payment-terms"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Payment Terms
            </Link>
          </li>
          <li>
            <Link
              to="/return-and-reprint-policy"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Return & Reprint Policy
            </Link>
          </li>
        </FooterCol>
        <FooterCol title="Products">
          {products.map((p) => (
            <li key={p.slug}>
              <Link
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </FooterCol>
        <FooterCol title="Contact">
          <li>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <Phone className="size-4" aria-hidden="true" />
              {site.phoneIntl}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <Mail className="size-4" aria-hidden="true" />
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGtmWhatsAppClick("footer_link")}
              className="inline-flex items-center gap-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <WhatsAppIcon className="size-4" aria-hidden="true" />
              WhatsApp us
            </a>
          </li>
          <li className="mt-4 pt-2">
            <Link
              to="/export-custom-packaging"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-peach hover:underline"
            >
              <Globe className="size-4" /> Export Inquiries
            </Link>
            <span className="block mt-1 text-xs text-navy-foreground/70">
              International sea & air freight shipping for global brands.
            </span>
          </li>
        </FooterCol>
      </div>
      <div className="border-t border-navy-foreground/15">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-sm text-navy-foreground/80 md:flex-row">
          <div className="space-y-1 text-center md:text-left">
            <p>{`© ${CURRENT_YEAR} Printzy. All rights reserved.`}</p>
            <p className="text-xs text-navy-foreground/65">
              A project made with care by{" "}
              <a
                href="https://www.devnexinnovation.online/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline decoration-navy-foreground/30 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary"
              >
                Devnex Innovation
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-xs text-navy-foreground/75">
            <Link
              to="/terms"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Terms of Service
            </Link>
            <Link
              to="/privacy"
              className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Large Architectural Wordmark (Image 2 style) */}
      <div
        className="pointer-events-none select-none overflow-hidden px-4 pt-6 pb-2 text-center"
        aria-hidden="true"
      >
        <span className="block font-display text-[15vw] font-black leading-none tracking-widest text-white/45 uppercase">
          PRINTZY
        </span>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-base font-semibold text-navy-foreground">{title}</h3>
      <ul className="space-y-2 text-sm text-navy-foreground/85">{children}</ul>
    </div>
  );
}

export function FloatingActions() {
  return (
    <>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackGtmWhatsAppClick("floating_button")}
        aria-label="Chat with Printzy on WhatsApp"
        className="wa-contact fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-3 z-40 inline-flex size-12 items-center justify-center rounded-full shadow-soft transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-lift active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366] sm:right-4 md:bottom-6 md:right-6 md:size-14"
      >
        <WhatsAppIcon className="size-full" aria-hidden="true" />
      </a>
      <div className="contact-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-card p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden">
        <Button asChild variant="outline" className="min-h-11">
          <a href={site.phoneHref} aria-label={`Call Printzy at ${site.phoneDisplay}`}>
            <Phone aria-hidden="true" />
            Call
          </a>
        </Button>
        <Button asChild className="min-h-11">
          <Link
            to="/quote"
            search={{ product: undefined }}
            aria-label="Get a custom packaging quote"
          >
            Get Quote
          </Link>
        </Button>
      </div>
    </>
  );
}
