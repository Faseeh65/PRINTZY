import type * as React from "react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { responsiveImageProps } from "@/data/images";

export type RevealDelay = 100 | 150 | 200 | 250 | 300 | 400 | 500;

export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
  delay?: RevealDelay | undefined;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 899px)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true);
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0 },
    );
    io.observe(el);
    setArmed(true);
    return () => io.disconnect();
  }, []);
  const delayClass = delay ? `reveal-delay-${delay}` : "";
  return (
    <Tag
      ref={ref as never}
      className={cn(
        "reveal",
        armed && "reveal-ready",
        delayClass,
        visible && "is-visible",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  text,
  center = false,
  as = "h2",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  const H = as;
  return (
    <Reveal className={cn("spread", center && "mx-auto text-center")}>
      <H>{title}</H>
      {text && <p className="text-lg">{text}</p>}
    </Reveal>
  );
}

export function ProductCard({
  slug,
  title,
  benefit,
  image,
  delay,
}: {
  slug: string;
  title: string;
  benefit: string;
  image: string;
  delay?: RevealDelay | undefined;
}) {
  return (
    <Reveal delay={delay} className="group print-item">
      <Link
        to="/products/$slug"
        params={{ slug }}
        className="aspect-square overflow-hidden bg-muted/30 block shrink-0"
        aria-label={`View ${title} custom packaging`}
      >
        <img
          src={image}
          {...responsiveImageProps(
            image,
            "(min-width: 1024px) 55vw, (min-width: 640px) 50vw, 100vw",
          )}
          alt={`${title} by Printzy`}
          width={1024}
          height={1024}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>
      <div className="print-caption">
        <Link to="/products/$slug" params={{ slug }} className="block">
          <h3 className="transition-colors group-hover:text-secondary">{title}</h3>
        </Link>
        <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{benefit}</p>
        <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-border/40">
          <Link
            to="/products/$slug"
            params={{ slug }}
            className="inline-flex min-h-11 items-center gap-1 font-display font-semibold text-sm text-foreground hover:text-secondary"
          >
            <span>Details</span>
            <span className="sr-only"> for {title}</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
          <Link
            to="/quote"
            search={{ product: slug }}
            aria-label={"Get Quote for " + title}
            className="inline-flex min-h-11 items-center rounded-md bg-secondary/10 px-3 py-1.5 font-display text-sm font-semibold text-[#286f7f] hover:bg-secondary hover:text-secondary-foreground transition-colors"
          >
            Get Quote
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

export function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <figure className="h-full rounded-2xl bg-card p-8 shadow-soft transition-all duration-300 hover:shadow-lift">
      <Quote
        aria-hidden
        className="mb-4 size-8 text-primary transition-transform duration-300 group-hover:scale-110"
      />
      <blockquote className="text-lg text-foreground">{quote}</blockquote>
      <figcaption className="mt-6">
        <div className="font-display font-semibold text-foreground">{name}</div>
        <div className="text-sm">{role}</div>
      </figcaption>
    </figure>
  );
}

export function StatCounter({
  value,
  suffix,
  text,
  label,
}: {
  value?: number;
  suffix?: string;
  text?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // SSR default: render genuine value immediately so crawlers and slow devices see real numbers
  const [n, setN] = useState(value ?? 0);
  useEffect(() => {
    if (value == null || !ref.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    // Reset to 0 client-side before starting count-up animation
    setN(0);
    const io = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1200);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-3xl font-bold text-navy-foreground md:text-4xl">
        {value != null ? `${n}${suffix ?? ""}` : text}
      </div>
      <div className="mt-1 text-sm font-medium text-white">{label}</div>
    </div>
  );
}
