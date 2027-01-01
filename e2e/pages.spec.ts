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

test("old addresses still lead somewhere", async ({ page }) => {
  await page.goto("/support");
  await expect(page).toHaveURL(/\/contact$/);
  await page.goto("/privacy#terms");
  await expect(page).toHaveURL(/\/terms$/);
});

test("the FAQ search finds, and says when it doesn't", async ({ page }) => {
  await page.goto("/faq");
  const search = page.getByRole("searchbox");
  await search.fill("delivery code");
  await expect(page.getByRole("main").locator("summary").first()).toBeVisible();
  await search.fill("submarine");
  await expect(page.getByText("Nothing matches")).toBeVisible();
});

// Entrance animations fade text in, so colours are checked once everything is still.
test.use({ contextOptions: { reducedMotion: "reduce" } });

const PAGES = [
  "/", "/about", "/vendors", "/riders", "/food-delivery/ikole-ekiti", "/waitlist", "/careers", "/blog", "/blog/where-to-eat",
  "/faq", "/contact", "/feedback", "/get", "/terms", "/privacy", "/delete-account", "/no-such-page",
];

for (const path of PAGES) {
  test(`${path} passes the accessibility check and never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("About shows both founders with their photos, and everyone on the team", async ({ page }) => {
  await page.goto("/about");
  for (const [name, file] of [["Akintunde Owojori", "akintunde"], ["Oluwayimika Michael", "oluwayimika"]]) {
    const photo = page.getByRole("img", { name });
    await expect(photo).toHaveAttribute("src", `/team/${file}.webp`);
    await photo.evaluate((el) => el.scrollIntoView());
    await expect.poll(() => photo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    await expect(page.getByRole("heading", { name })).toBeVisible();
  }
  for (const name of ["Xela", "Kisira", "Sarah", "Temitayo", "Boluwatife", "Peter", "Handy"])
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
});
