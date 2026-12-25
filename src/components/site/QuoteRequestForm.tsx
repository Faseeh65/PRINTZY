import { useRef, useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { TurnstileCaptcha } from "@/components/site/TurnstileCaptcha";
import { site } from "@/data/site";
import { products } from "@/data/products";
import { getEnvConfig } from "@/lib/env";
import { trackQuoteSubmitted } from "@/lib/analytics";
import { trackGtmQuoteSubmit } from "@/lib/gtm";
import { submitQuoteServerFn } from "@/lib/quote-submission";

const quoteWhatsAppUrl =
  "https://wa.me/923219091707?text=Hello%20Printzy%2C%20I%20just%20submitted%20a%20quote%20request.";

const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name must be under 100 characters."),
  email: z.email("Please enter a valid email address."),
  business: z
    .string()
    .trim()
    .max(100, "Business name must be under 100 characters.")
    .optional()
    .default(""),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(30, "Phone number must be under 30 characters.")
    .regex(/^[0-9 +()-]{7,30}$/, "Please enter a valid phone format."),
  quantity: z
    .string()
    .trim()
    .min(1, "Please enter a quantity.")
    .max(20, "Quantity must be under 20 characters."),
  product: z.string().trim().min(1, "Please select a product."),
  details: z
    .string()
    .trim()
    .max(1000, "Details must be under 1000 characters.")
    .optional()
    .default(""),
  hp_website: z.string().max(0, "Bot submission blocked."),
});

function getQuoteSubmissionErrorMessage(error: unknown): string {
  const fallback =
    "We couldn't save your quote request just now. Please try again, or contact us on WhatsApp below.";
  if (!(error instanceof Error)) return fallback;

  const message = error.message.trim();
  const safeMessages = new Set([
    "Name is required.",
    "Name must be under 100 characters.",
    "Business name must be under 100 characters.",
    "Phone number must be at least 7 characters.",
    "Phone number must be under 30 characters.",
    "Invalid phone number format.",
    "Email is required.",
    "Email must be under 255 characters.",
    "Invalid email address format.",
    "Product selection is required.",
    "Quantity must be a valid number.",
    "Quantity must be a whole number.",
    "Quantity must be at least 1.",
    "Quantity cannot exceed 10,000,000.",
    "Details must be under 2000 characters.",
    "Security verification token is required.",
    "Security verification failed. Please complete the CAPTCHA and try again.",
    "Too many quote requests for this email. Please try again later.",
    "Database service is currently unavailable. Please try again later.",
    "Failed to process product lookup. Please try again later.",
    "The selected product could not be found.",
    "Unable to save quote request. Please try again later.",
  ]);
  if (
    safeMessages.has(message) ||
    /^Minimum order quantity for .+ is [\d,]+\. You requested [\d,]+\.$/.test(message) ||
    /^The product ".+" is currently not available\.$/.test(message)
  ) {
    return message;
  }

  return fallback;
}

export function QuoteRequestForm({
  defaultProduct,
  submitLabel = "Submit Quote Request",
  idPrefix = "quote",
  className = "",
}: {
  defaultProduct?: string | undefined;
  submitLabel?: string;
  idPrefix?: string;
  className?: string;
}) {
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  const isCaptchaConfigured = Boolean(getEnvConfig().turnstileSiteKey?.trim());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;
    const form = e.currentTarget;

    if (!isCaptchaConfigured) {
      setError(
        "Security verification is currently unavailable. Submissions are temporarily disabled.",
      );
      return;
    }

    if (!turnstileToken) {
      setError("Please complete the security verification (CAPTCHA).");
      return;
    }

    const f = new FormData(form);
    const parseResult = quoteSchema.safeParse({
      name: f.get("name"),
      email: f.get("email"),
      business: f.get("business"),
      phone: f.get("phone"),
      quantity: f.get("quantity"),
      product: f.get("product"),
      details: f.get("details"),
      hp_website: f.get("hp_website"),
    });

    if (!parseResult.success) {
      const firstError =
        parseResult.error.issues[0]?.message ?? "Please check the form for errors.";
      setError(firstError);
      return;
    }

    const data = parseResult.data;
    const parsedQty = Number.parseInt(data.quantity, 10);
    if (!/^\d+$/.test(data.quantity) || !Number.isSafeInteger(parsedQty) || parsedQty <= 0) {
      setError("Please enter a valid numeric quantity.");
      return;
    }

    setIsSubmitting(true);
    submittingRef.current = true;
    setError("");

    try {
      await submitQuoteServerFn({
        data: {
          customer_name: data.name,
          email: data.email,
          business_name: data.business || null,
          phone: data.phone,
          product_id: data.product,
          quantity: parsedQty,
          details: data.details || null,
          turnstileToken,
        },
      });
    } catch (submitError) {
      setIsSubmitting(false);
      submittingRef.current = false;
      setError(getQuoteSubmissionErrorMessage(submitError));
      return;
    }

    setIsSubmitting(false);
    submittingRef.current = false;
    setSubmitted(true);
    trackQuoteSubmitted({ product: data.product, quantity: data.quantity });
    trackGtmQuoteSubmit({ product: data.product, quantity: data.quantity });
  }

  const field = "min-h-11 bg-background";

  if (submitted) {
    return (
      <div
        className={`rounded-2xl border border-border/60 bg-card p-8 text-center shadow-soft space-y-4 md:p-10 ${className}`}
      >
        <div className="inline-flex size-14 items-center justify-center rounded-full bg-peach text-navy font-bold text-xl">
          ✓
        </div>
        <h3 className="text-2xl font-bold text-foreground">Request received</h3>
        <p className="text-muted-foreground">
          Thank you! Your quote request has been received. We have sent a confirmation to your email
          and our team will contact you shortly.
        </p>
        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
          <Button onClick={() => setSubmitted(false)} variant="outline">
            Request Another Quote
          </Button>
          <Button asChild variant="outline">
            <a href={quoteWhatsAppUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={`space-y-5 rounded-2xl border border-border/60 bg-card p-6 shadow-soft md:p-8 ${className}`}
    >
      {/* SEC-4: Honeypot field hidden from real users */}
      <input
        type="text"
        name="hp_website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-name`}>Your name *</Label>
          <Input
            id={`${idPrefix}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            className={field}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-business`}>Business name</Label>
          <Input
            id={`${idPrefix}-business`}
            name="business"
            autoComplete="organization"
            maxLength={100}
            className={field}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-email`}>Email *</Label>
          <Input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={255}
            className={field}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-phone`}>Phone / WhatsApp *</Label>
          <Input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={30}
            className={field}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-quantity`}>Quantity *</Label>
          <Input
            id={`${idPrefix}-quantity`}
            name="quantity"
            enterKeyHint="next"
            inputMode="numeric"
            placeholder="e.g. 1000"
            required
            maxLength={20}
            className={field}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-product`}>Product *</Label>
          <select
            id={`${idPrefix}-product`}
            name="product"
            defaultValue={defaultProduct ?? ""}
            required
            className="flex min-h-11 w-full rounded-md border border-input bg-background px-3 text-base text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 focus-visible:border-secondary"
          >
            <option value="" disabled>
              Select a product
            </option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-details`}>Size, material or branding details</Label>
        <Textarea
          id={`${idPrefix}-details`}
          name="details"
          rows={3}
          maxLength={1000}
          className="bg-background"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      <TurnstileCaptcha onVerify={setTurnstileToken} />

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting || !isCaptchaConfigured}
      >
        {isSubmitting ? "Submitting..." : submitLabel}
      </Button>

      <div className="flex flex-col items-center justify-between gap-2 pt-1 text-center text-xs text-muted-foreground sm:flex-row">
        <span>
          Prefer WhatsApp?{" "}
          <a
            href={quoteWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-secondary underline"
          >
            Chat with us
          </a>
        </span>
        <span>
          Or email{" "}
          <a href={`mailto:${site.email}`} className="underline hover:text-foreground">
            {site.email}
          </a>
        </span>
      </div>
    </form>
  );
}
