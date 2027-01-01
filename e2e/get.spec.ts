import { type Page, expect, test } from "@playwright/test";

// Catch store visits, so the tests never leave this computer.
const watchStores = async (page: Page) => {
  const visits: string[] = [];
  await page.route(/apps\.apple\.com|play\.google\.com/, (route) => {
    visits.push(route.request().url());
    return route.fulfill({ body: "store" });
  });
  return visits;
};

test.describe("iPhone", () => {
  test.use({ userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15" });
  test("goes to the App Store", async ({ page }) => {
    const visits = await watchStores(page);
    const counted = page.waitForRequest(/site\/events/);
    await page.goto("/get?from=ikole-gate").catch(() => {});
    expect((await counted).url()).toContain("event=qr_visit&source=ikole-gate&store=ios");
    await expect.poll(() => visits[0]).toContain("apps.apple.com");
  });
});

test.describe("Android", () => {
  test.use({ userAgent: "Mozilla/5.0 (Linux; Android 14; TECNO KJ5) AppleWebKit/537.36 Chrome/130 Mobile" });
  test("goes to Google Play", async ({ page }) => {
    const visits = await watchStores(page);
    await page.goto("/get").catch(() => {});
    await expect.poll(() => visits[0]).toContain("play.google.com");
  });
});

test.describe("laptop", () => {
  test.use({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130" });
  test("stays, with the code and both buttons", async ({ page }) => {
    const visits = await watchStores(page);
    await page.goto("/get");
    await expect(page.getByRole("img", { name: /QR code/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Get on iPhone" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Get on Android" })).toBeVisible();
    expect(visits).toEqual([]);
    const counted = page.waitForRequest(/event=store_click/);
    await page.getByRole("link", { name: "Get on Android" }).click();
    expect((await counted).url()).toContain("store=android&source=get");
  });
});
