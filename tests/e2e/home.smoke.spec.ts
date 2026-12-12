import { test, expect, waitForHomeReady } from "./fixtures";

test.describe("Home page smoke", () => {
  test("loads successfully with main heading and no page errors", async ({
    page,
    consoleErrors,
  }) => {
    await page.goto("/");
    await waitForHomeReady(page);

    await expect(page).toHaveTitle(/Nirmal|Kathayat|Vite|Portfolio/i);

    // Hero: one statement h1, name + role right below it
    await expect(page.getByRole("heading", { level: 1, name: /I build web apps end to end/i })).toBeVisible();
    await expect(page.getByText(/Nirmal Kathayat — Full-Stack Developer/i)).toBeVisible();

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
    await expect(page.getByRole("link", { name: "Resume", exact: true })).toBeVisible();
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
