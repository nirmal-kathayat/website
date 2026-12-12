import { test as base, expect, type Page } from "@playwright/test";

type ConsoleError = { type: string; text: string };

type PortfolioFixtures = {
  /** Collects pageerror + severe console noise (ignores known third-party chatter). */
  consoleErrors: ConsoleError[];
};

const IGNORED_CONSOLE_PATTERNS = [
  // Tawk.to live-chat widget — third-party, not part of the app under test
  /tawk\.to/i,
  /twk-/i,
  // Browser / network noise that lacks a useful URL in the message
  /Failed to load resource: the server responded with a status of 404/i,
  // Browser extension / autofill noise
  /Download the React DevTools/i,
];

function isIgnored(message: string): boolean {
  return IGNORED_CONSOLE_PATTERNS.some((pattern) => pattern.test(message));
}

/**
 * Extends Playwright's base test with console/page error collection.
 */
export const test = base.extend<PortfolioFixtures>({
  consoleErrors: [
    async ({ page }, use) => {
      const errors: ConsoleError[] = [];

      page.on("pageerror", (error) => {
        if (!isIgnored(error.message)) {
          errors.push({ type: "pageerror", text: error.message });
        }
      });

      page.on("console", (msg) => {
        if (msg.type() !== "error") return;
        const text = msg.text();
        if (!isIgnored(text)) {
          errors.push({ type: "console", text });
        }
      });

      await use(errors);
    },
    { auto: true },
  ],
});

export { expect };

/** Wait until the hero heading is visible — meaningful ready state for the home page. */
export async function waitForHomeReady(page: Page): Promise<void> {
  await expect(page.getByRole("heading", { level: 1, name: /I build web apps end to end/i })).toBeVisible();
}
