import { expect, test } from "@playwright/test";

test("packaging photographs support keyboard navigation and wrap around", async ({ page }) => {
  await page.goto("/");
  await page
    .locator(".trust.is-visible, .trust.reveal-ready")
    .first()
    .waitFor({ state: "attached" });
  const carousel = page.getByRole("region", { name: "Packaging photography" });
  const photo = carousel.getByRole("img");
  await expect(photo).toHaveAttribute("alt", /pizza box/i);
  await carousel.press("ArrowLeft");
  await expect(photo).toHaveAttribute("alt", /paper bags/i);
  await carousel.getByRole("button", { name: "Next photograph" }).click();
  await expect(photo).toHaveAttribute("alt", /pizza box/i);
  await carousel.press("ArrowRight");
  await expect(photo).toHaveAttribute("alt", /coffee cups/i);
});

test("navigation restores focus and all product links carry their quote selections", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page
    .locator(".trust.is-visible, .trust.reveal-ready")
    .first()
    .waitFor({ state: "attached" });
  const trigger = page.getByRole("button", {
    name: isMobile ? "Open navigation menu" : "Browse Products",
  });
  await trigger.click();
  const panel = isMobile ? page.getByRole("dialog") : page.locator("#browse");
  await expect(panel).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
  if (isMobile) {
    const preview = page.getByRole("button", { name: "Preview Custom Packaging" });
    await preview.click();
    await expect(preview).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#solutions .inline-photo")).toBeVisible();
  }
  const products = page.locator(".portfolio .print-item");
  await expect(products).toHaveCount(6);
  for (const product of await products.all()) {
    const href = await product.getByText("Details").locator("..").getAttribute("href");
    expect(href).toMatch(/^\/products\//);
    await expect(product.getByText("Get Quote")).toHaveAttribute(
      "href",
      "/quote?product=" + href?.split("/").pop(),
    );
  }
});
