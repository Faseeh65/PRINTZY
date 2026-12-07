import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import {
  Hero,
  TrustBar,
  SolutionsSection,
  IndustriesSection,
  ProductsSection,
  HowItWorksSection,
  WhySection,
  Testimonials,
  HomeQuoteSection,
} from "@/components/site/sections";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Custom Packaging, Printing & Branding Partner in Pakistan | Printzy",
      description:
        "Launch your brand with one partner. Printzy manages custom packaging, printed boxes, paper bags, coffee cups, labels, and branding solutions across Pakistan.",
      path: "/",
    }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustBar />
      <SolutionsSection />
      <IndustriesSection />
      <ProductsSection />
      <HowItWorksSection />
      <WhySection />
      <Testimonials />
      <HomeQuoteSection />
    </>
  );
}
