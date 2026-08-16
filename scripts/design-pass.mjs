/**
 * Attach to the persistent design browser (CDP :9222), reload, scroll the full page,
 * and save section screenshots — without opening/closing a new window.
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";

const CDP = process.env.DESIGN_CDP ?? "http://127.0.0.1:9222";
const outDir = "test-results/design-pass";
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.connectOverCDP(CDP);
const context = browser.contexts()[0] ?? (await browser.newContext());
const page = context.pages()[0] ?? (await context.newPage());

await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
await page.evaluate(() => localStorage.setItem("portfolio-theme", "white"));
await page.reload({ waitUntil: "networkidle" });
await page.getByRole("heading", { name: "Nirmal", exact: true }).waitFor();
await page.waitForTimeout(600);

const sections = [
  { name: "01-hero", y: 0 },
  { name: "02-about", sel: "#about" },
  { name: "03-experience", sel: "#experience" },
  { name: "04-projects", sel: "#projects" },
  { name: "05-skills", sel: "#skills" },
  { name: "06-contact", sel: "#contact" },
];

for (const section of sections) {
  if (section.sel) {
    await page.locator(section.sel).scrollIntoViewIfNeeded();
  } else {
    await page.evaluate((y) => window.scrollTo(0, y), section.y);
  }
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${outDir}/${section.name}.png`, fullPage: false });
  console.log(`saved ${section.name}.png`);
}

await page.evaluate(() => window.scrollTo(0, 0));
console.log("Full-page design pass complete (browser left open).");
process.exit(0);
