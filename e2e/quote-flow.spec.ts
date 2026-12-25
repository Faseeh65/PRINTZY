import { test, expect, type Page } from "@playwright/test";

async function openQuotePage(page: Page, turnstileMode?: "pending" | "verified", path = "/quote") {
  if (turnstileMode) {
    await page.addInitScript((mode) => {
      window.turnstile = {
        render: (_container, options) => {
          const callback = options["callback"];
          if (mode === "verified" && typeof callback === "function") {
            (callback as (token: string) => void)("test-turnstile-token");
          }
          document.documentElement.dataset["quoteTurnstileTestToken"] = "ready";
          return "test-widget";
        },
        reset: () => undefined,
      };
    }, turnstileMode);
  }

  await page.goto(path);
  await expect(page.locator("h1")).toBeVisible();
  if (turnstileMode) {
    await page.waitForFunction(
      () => document.documentElement.dataset["quoteTurnstileTestToken"] === "ready",
    );
  }
}

test.describe("Quote Request Critical Flow", () => {
  test("displays the current quote request form", async ({ page }) => {
    await openQuotePage(page);

    await expect(page.locator("h1")).toContainText(/Get a Free Quote/i);
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="business"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="phone"]')).toBeVisible();
    await expect(page.locator('input[name="quantity"]')).toBeVisible();
    await expect(page.locator('select[name="product"]')).toBeVisible();
    await expect(page.locator('textarea[name="details"]')).toBeVisible();
    await expect(page.getByRole("button", { name: "Submit Quote Request" })).toBeVisible();
  });

  test("requires CAPTCHA verification before processing a submission", async ({ page }) => {
    await openQuotePage(page, "pending");

    await page.getByRole("button", { name: "Submit Quote Request" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText(
      /complete the security verification/i,
    );
  });

  test("shows validation error when required fields are missing", async ({ page }) => {
    await openQuotePage(page, "verified");

    await page.getByRole("button", { name: "Submit Quote Request" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText(/Please enter your name/i);
  });

  test("shows validation error when invalid phone is provided", async ({ page }) => {
    await openQuotePage(page, "verified");
    await page.locator('input[name="name"]').fill("Test Buyer");
    await page.locator('input[name="email"]').fill("buyer@example.com");
    await page.locator('input[name="phone"]').fill("123");
    await page.locator('input[name="quantity"]').fill("2500");
    await page.locator('select[name="product"]').selectOption({ index: 1 });

    await page.getByRole("button", { name: "Submit Quote Request" }).click();

    await expect(page.locator('p[role="alert"]')).toContainText(/Please enter a valid phone/i);
  });
});

for (const path of ["/", "/quote?product=custom-paper-cups"]) {
  test("quote validation, failure and retry on " + path, async ({ page }) => {
    let attempts = 0;
    let release!: () => void;
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route("**/*", async (route) => {
      const request = route.request();
      if (request.method() === "GET") return route.continue();
      if (request.method() !== "POST" || !request.url().includes("/_serverFn/"))
        return route.abort();
      attempts++;
      if (attempts === 1) return route.fulfill({ status: 500, body: "Server error" });
      await pending;
      return route.fulfill({ json: { result: { success: true } } });
    });
    await openQuotePage(page, "verified", path);
    const form = page.locator("form:has(input[name=quantity])");
    const submit = form.locator("button[type=submit]");
    const alert = form.locator("p[role=alert]");
    await form.locator("[name=name]").fill("Test Buyer");
    await form.locator("[name=phone]").fill("03001234567");
    const product = form.locator("select");
    if (path === "/") await product.selectOption({ index: 1 });
    else await expect(product).toHaveValue("custom-paper-cups");
    await form.locator("[name=email]").fill("invalid");
    await form.locator("[name=quantity]").fill("12abc");
    await submit.click();
    await expect(alert).toContainText(/valid email/i);
    await form.locator("[name=email]").fill("test@example.com");
    await submit.click();
    await expect(alert).toContainText(/numeric quantity/i);
    expect(attempts).toBe(0);
    await form.locator("[name=quantity]").fill("2500");
    await submit.click();
    await expect(alert).toContainText(/try again/i);
    await form.evaluate((el) => {
      (el as HTMLFormElement).requestSubmit();
      (el as HTMLFormElement).requestSubmit();
    });
    await expect(submit).toBeDisabled();
    release();
    await expect(page.getByText(/your quote request has been received/i)).toBeVisible();
    expect(attempts).toBe(2);
  });
}
