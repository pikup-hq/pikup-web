import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130" });

test("an unknown address shows Missed call, with a real 404", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Missed call");
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/no-such-page/);
  expect(errors).toEqual([]);
});

test("review pages are not in the real site", async ({ request }) => {
  expect((await request.get("/share-card")).status()).toBe(404);
});

// Entrance animations fade text in, so colours are checked once everything is still.
test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const path of ["/", "/get", "/no-such-page"]) {
  test(`${path} passes the accessibility check and never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}
