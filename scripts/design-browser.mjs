/**
 * Keeps one headed Chromium window open for design review.
 * Exposes CDP on 9222 so other scripts can attach without opening new windows.
 *
 *   npm run design:browser
 */
import { chromium } from "@playwright/test";

const BASE_URL = process.env.DESIGN_URL ?? "http://127.0.0.1:8080/";
const CDP_PORT = process.env.DESIGN_CDP_PORT ?? "9222";

const browser = await chromium.launch({
  headless: false,
  args: [`--remote-debugging-port=${CDP_PORT}`, "--start-maximized"],
});

const context = await browser.newContext({
  viewport: null,
  colorScheme: "light",
});

await context.addInitScript(() => {
  localStorage.setItem("portfolio-theme", "white");
});

const page = await context.newPage();
await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

console.log(`Design browser open at ${BASE_URL}`);
console.log(`CDP endpoint: http://127.0.0.1:${CDP_PORT}`);
console.log("Leave this running — edits hot-reload. Press Ctrl+C when design work is done.");

await new Promise((resolve) => {
  browser.on("disconnected", resolve);
  process.on("SIGINT", async () => {
    await browser.close().catch(() => {});
    resolve(undefined);
  });
});
