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
    const intro = page.getByText("Hi, my name is", { exact: true });
    const portrait = page.getByRole("img", { name: "Nirmal Kathayat" });

    await expect(workButton).toBeVisible();
    await expect(intro).toBeVisible();
    await expect(portrait).toBeVisible();

    // Wait until Framer Motion has finished fading the CTA in
    await expect
      .poll(async () =>
        workButton.evaluate((el) => Number.parseFloat(getComputedStyle(el).opacity)),
      )
      .toBeGreaterThan(0.99);

    await page.evaluate(async () => {
      await document.fonts.ready;
      const img = document.querySelector('img[alt="Nirmal Kathayat"]') as HTMLImageElement | null;
      if (img && !img.complete) {
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("profile image failed to load"));
        });
      }
      window.scrollTo(0, 0);
    });

    // Portrait should sit beside the intro line (not vertically centered down the column)
    const alignment = await page.evaluate(() => {
      const introEl = Array.from(document.querySelectorAll("p")).find((el) =>
        el.textContent?.trim() === "Hi, my name is",
      );
      const imgEl = document.querySelector('img[alt="Nirmal Kathayat"]');
      if (!introEl || !imgEl) return null;
      const introTop = introEl.getBoundingClientRect().top;
      const imgTop = imgEl.getBoundingClientRect().top;
      return { introTop, imgTop, delta: imgTop - introTop };
    });

    expect(alignment).not.toBeNull();
    // Allow a small gap for line-box vs image box; fail if image is clearly sunk
    expect(Math.abs(alignment!.delta)).toBeLessThan(48);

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
