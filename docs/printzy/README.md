# Printzy redesign

## Screenshots

| View                      | Desktop                                     | Mobile                                    |
| ------------------------- | ------------------------------------------- | ----------------------------------------- |
| Homepage before           | [1440 px](before-1440-home.jpg)             | [390 px](before-390-home.jpg)             |
| Homepage after            | [1440 px](after-1440-home.jpg)              | [390 px](after-390-home.jpg)              |
| Hero and contact controls | [1440 px](hero-1440.jpg)                    | [390 px](hero-390.jpg)                    |
| Additional hero sizes     | [1024 px](hero-1024.jpg)                    | [320 px](hero-320.jpg)                    |
| Navigation                | [Products menu](nav-desktop.jpg)            | [Full-screen menu](nav-mobile.jpg)        |
| Paper cups                | [1440 px](after-1440-custom-paper-cups.jpg) | [390 px](after-390-custom-paper-cups.jpg) |
| Guides                    | [1440 px](after-1440-blog.jpg)              | [390 px](after-390-blog.jpg)              |
| About                     | [1440 px](after-1440-about.jpg)             | [390 px](after-390-about.jpg)             |
| Quote                     | [1440 px](after-1440-quote.jpg)             | [390 px](after-390-quote.jpg)             |

The baseline comes from the local working tree before the redesign. Full-page captures use reduced motion and load the offscreen images. The redesigned full-page captures hide fixed contact controls to keep them from covering page content. The hero captures show the controls in place. External requests, including the live CAPTCHA, were blocked for these captures.

## Design and motion

Printzy's original logo supplied the teal, deep teal and orange values of `#2B7A8B`, `#1F4E5E` and `#FF8A3D`. Instrument Sans is served locally. The site uses warm paper surfaces, thin rules, a 12-column portfolio and numbered directories. Three listing thumbnails use different photographs from the existing catalog to distinguish products that shared an image. The original product data and detail-page photographs remain in place.

The hero uses masked headline lines and a manually controlled photo sequence. The service preview draws a folding pattern before revealing the finished package. Scrolling updates the five-step timeline. Desktop menus and directories support keyboard focus, and mobile previews expand on tap. Reduced motion removes transitions. The export globe loads near the viewport and can be rotated manually. An existing packaging photo keeps the section usable if the globe fails.

## Verification

- The 43 sitemap URLs returned successful responses with one main heading each in Chromium. Server-rendered layouts were checked at 320, 390, 768, 1024 and 1440 px. The homepage was also checked at 375, 430, 1280 and 1920 px.
- On the five pages captured at both desktop and mobile widths, the rendered copy and sorted link destinations matched the baseline after normalizing whitespace, new controls and numbering. All images decoded on these pages. The original image files, route definitions, SEO data, tracking and submission code were retained.
- The automated suite passed 118 unit tests and 60 desktop and mobile browser tests, including axe checks. The browser suite ran before the final export fallback and menu image sizing adjustments. Both changes were checked separately in Chromium.
- The quote test used simulated CAPTCHA verification and intercepted the submission locally. Product selection and the success message were verified. No live inquiry, email or WhatsApp message was sent.
- A local development-server run measured a cold desktop LCP of 5.368 s. With the server warmed up, separate runs measured 0.264 s at 1440 px and 0.400 s at 390 px. Observed layout shift was zero. These runs used unthrottled headless Chromium with external requests blocked. They do not establish production Core Web Vitals. No Lighthouse or field INP score was measured.

## Changed files

| Area                   | Paths                                                                                                                                                                        |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared styles and font | `src/styles.css`, `src/studio.css`, `public/fonts/instrument-sans-latin-wght-normal.woff2`, `public/fonts/LICENSE`                                                           |
| Shared components      | `src/components/site/Layout.tsx`, `src/components/site/primitives.tsx`, `src/components/site/sections.tsx`, `src/components/site/studio.tsx`, `src/components/ui/button.tsx` |
| Catalog and forms      | `src/data/showcase.ts`, `src/components/site/product-range-gallery.tsx`, `src/components/site/TurnstileCaptcha.tsx`, `src/components/site/international-globe.tsx`           |
| Routes                 | `src/routes/__root.tsx`, `src/routes/about.tsx`, `src/routes/blog.index.tsx`, `src/routes/blog.$slug.tsx`, `src/routes/products.$slug.tsx`, `src/routes/quote.tsx`           |
| Tests                  | `e2e/accessibility.spec.ts`, `e2e/navigation.spec.ts`, `e2e/studio.spec.ts`                                                                                                  |
| Visual review          | `docs/printzy/README.md` and the linked JPEG screenshots                                                                                                                     |
