import { test, expect, waitForHomeReady } from "./fixtures";

/**
 * Visual regression for the main landing viewport.
 * Update baselines after intentional UI changes:
 *   npm run test:e2e:update
 */
test.describe("Home page visual regression", () => {
  test.describe.configure({ mode: "serial" });

  test.use({
    colorScheme: "light",
    viewport: { width: 1280, height: 720 },
  });

  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      // Match site default (light) so visual baselines reflect first-visit appearance
      localStorage.setItem("portfolio-theme", "white");
    });
  });

  test("hero viewport matches snapshot", async ({ page }) => {
    await page.goto("/");
    await waitForHomeReady(page);

    const workButton = page.getByRole("button", { name: /View My Work/i });
    await expect(workButton).toBeVisible();

    // Wait until Framer Motion has finished fading the CTA in
    await expect
      .poll(async () =>
        workButton.evaluate((el) => Number.parseFloat(getComputedStyle(el).opacity)),
      )
      .toBeGreaterThan(0.99);

    await page.evaluate(async () => {
      await document.fonts.ready;
      window.scrollTo(0, 0);
    });

    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation: none !important;
          animation-duration: 0s !important;
          transition: none !important;
          caret-color: transparent !important;
        }
        .hero-orb,
        .section-dots {
          visibility: hidden !important;
          opacity: 0 !important;
        }
        iframe[src*="tawk"],
        div[id^="tawk"],
        .widget-visible {
          display: none !important;
        }
      `,
    });

    // Full viewport (fixed clip) avoids min-h-screen element crop flakiness
    await expect(page).toHaveScreenshot("home-hero.png", {
      fullPage: false,
      animations: "disabled",
    });
  });
});
