import { expect, test } from "@playwright/test";

test("hero has one prioritized original Pizza House photo", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator(".launch");
  const photo = hero.locator("img");
  await expect(photo).toHaveCount(1);
  await expect(photo).toHaveAttribute("alt", /Pizza House/);
  await expect(photo).toHaveAttribute("loading", "eager");
  await expect(photo).toHaveAttribute("fetchpriority", "high");
  await expect(hero.getByRole("button")).toHaveCount(0);
  await expect(hero.getByRole("link")).toHaveCount(2);
  await expect
    .poll(() =>
      photo.evaluate(
        (img) =>
          img instanceof HTMLImageElement &&
          img.naturalWidth > 0 &&
          img.currentSrc.includes("/images/food-"),
      ),
    )
    .toBe(true);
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
