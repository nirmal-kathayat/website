import { test, expect, waitForHomeReady } from "./fixtures";

test.describe("Home page smoke", () => {
  test("loads successfully with main heading and no page errors", async ({
    page,
    consoleErrors,
  }) => {
    await page.goto("/");
    await waitForHomeReady(page);

    await expect(page).toHaveTitle(/Nirmal|Kathayat|Vite|Portfolio/i);

    // Brand name is split across two h1s in the hero
    await expect(page.getByRole("heading", { name: "Nirmal", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Kathayat/i })).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /Laravel Backend Engineer/i }),
    ).toBeVisible();

    await expect(page.getByRole("button", { name: /View My Work/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /Get In Touch/i })).toBeVisible();

    await expect(page.getByRole("img", { name: "Nirmal Kathayat" })).toBeVisible();
    await expect
      .poll(async () =>
        page.getByRole("img", { name: "Nirmal Kathayat" }).evaluate((img: HTMLImageElement) => img.naturalWidth),
      )
      .toBeGreaterThan(0);

    // Primary nav landmarks
    await expect(page.getByRole("button", { name: "About" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Resume" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Nirmal Kathayat/i }).first()).toBeVisible();

    expect(
      consoleErrors,
      `Unexpected page/console errors:\n${consoleErrors.map((e) => `- [${e.type}] ${e.text}`).join("\n")}`,
    ).toEqual([]);
  });

  test("navigates to projects section from hero CTA", async ({ page }) => {
    await page.goto("/");
    await waitForHomeReady(page);

    await page.getByRole("button", { name: /View My Work/i }).click();

    const projects = page.locator("#projects");
    await expect(projects).toBeInViewport();
    await expect(page.getByRole("heading", { name: "Projects" })).toBeVisible();
  });
});
