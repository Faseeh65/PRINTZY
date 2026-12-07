import { getEnvConfig } from "@/lib/env";
import { buildWhatsAppUrl } from "@/config/business-facts";

// Single source of truth for brand + contact details.
export const site = {
  name: "Printzy",
  tagline: "Packaging & Branding",
  url: getEnvConfig().siteUrl,
  email: "sales.printzy@gmail.com",
  phoneDisplay: "0321 9091707",
  phoneIntl: "+92 321 9091707",
  phoneHref: "tel:+923219091707",
  whatsapp: buildWhatsAppUrl(),
  whatsappNumber: "923219091707",
  about: "Complete Packaging, Printing & Branding Solutions for Growing Brands.",
  social: {
    instagram: null,
    facebook: null,
  },
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/industries", label: "Industries" },
  { to: "/blog", label: "Guides" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/export-custom-packaging", label: "Exports" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
