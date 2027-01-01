import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

const OUT = "build/client";

test.describe("search and sharing", () => {
  test("no built file mentions pikup.ng or localhost", async () => {
    const files = (await readdir(OUT, { recursive: true })).filter((f) => /\.(html|xml|txt|svg)$/.test(f));
    expect(files.length).toBeGreaterThan(5);
    for (const file of files) {
      const text = await readFile(join(OUT, file), "utf8");
      expect(text, file).not.toMatch(/pikup\.ng\b|localhost/);
    }
  });

  test("the sitemap lists real pages with their official address", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(urls).toEqual(expect.arrayContaining(["https://pikup.com.ng", "https://pikup.com.ng/food-delivery/ikole-ekiti", "https://pikup.com.ng/blog/where-to-eat"]));
    const titles = new Set<string>();
    for (const url of urls) {
      const res = await request.get(new URL(url).pathname);
      expect(res.status(), url).toBe(200);
      const html = await res.text();
      expect(html).toContain(`<link rel="canonical" href="${url}"/>`);
      expect(html.match(/<h1/g), url).toHaveLength(1);
      titles.add(html.match(/<title>(.*?)<\/title>/)![1]);
    }
    expect(titles.size, "every page has its own title").toBe(urls.length);
    expect(xml).not.toContain("/get");
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap: https://pikup.com.ng/sitemap.xml");
  });

  test("the sharing picture exists at the promised size", async ({ request }) => {
    const res = await request.get("/og/home.png");
    expect(res.status()).toBe(200);
    const png = await res.body();
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  });

  test("structured data is valid JSON and names Pikup", async ({ page }) => {
    await page.goto("/");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = blocks.map((b) => JSON.parse(b)["@type"]);
    expect(types).toEqual(expect.arrayContaining(["Organization", "WebSite", "MobileApplication"]));
  });

  test("the key words are in the page before any script runs", async ({ request }) => {
    const html = await (await request.get("/")).text();
    expect(html).toContain("Food delivery in Ikole-Ekiti");
    const headline = html.match(/<h1.*?<\/h1>/s)![0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    expect(headline).toBe("Your stomach is calling. Pikup.");
  });
});
