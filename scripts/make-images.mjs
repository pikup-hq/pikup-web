// node scripts/make-images.mjs [dev server address]
// Makes the sharing picture and app icon. Start the site with "npm run dev" first.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const site = process.argv[2] ?? "http://localhost:5173";
const out = (path) => fileURLToPath(new URL(`../public/${path}`, import.meta.url));

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
await page.goto(`${site}/share-card`, { waitUntil: "networkidle" });
await page.locator("#share-card").screenshot({ path: out("og/home.png") });

await page.setViewportSize({ width: 512, height: 512 });
await page.setContent(`<style>body{margin:0}svg{display:block;width:512px;height:512px}</style>${await readFile(out("brand/icon.svg"), "utf8")}`);
await page.screenshot({ path: out("brand/icon.png"), omitBackground: true });
await browser.close();
