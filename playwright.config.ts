import { defineConfig, devices } from "@playwright/test";

const PORT = 8080;
const BASE_URL = `http://127.0.0.1:${PORT}`;

/**
 * Playwright E2E config for the Vite + React portfolio.
 * Chromium-only by default — enough for a single-page marketing site.
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      testIgnore: /\.visual\.spec\.ts$/,
      use: { ...devices["Desktop Chrome"] },
    },
    {
      // Visual shots are serial — parallel GPU/font rendering flakes on Windows
      name: "chromium-visual",
      testMatch: /\.visual\.spec\.ts$/,
      fullyParallel: false,
      use: { ...devices["Desktop Chrome"] },
    },
  ],

  webServer: {
    command: "npm run dev",
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },

  expect: {
    toHaveScreenshot: {
      // Font AA / subpixel differences across runs (esp. Windows)
      maxDiffPixelRatio: 0.05,
      threshold: 0.2,
    },
  },

  outputDir: "test-results",
});
