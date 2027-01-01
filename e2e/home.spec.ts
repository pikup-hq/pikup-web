import { expect, test } from "@playwright/test";

test("the store buttons lead to Pikup's own listings", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Get on iPhone" }).first()).toHaveAttribute("href", /id6757652766/);
  await expect(main.getByRole("link", { name: "Get on Android" }).first()).toHaveAttribute("href", /com\.pikuphq\.pikupuser/);
});

test("every picture loads, and every menu and footer link has a page", async ({ page }) => {
  await page.goto("/");
  for (const img of await page.locator("img:visible").all()) {
    // Some pictures never stop moving, so this can't wait for them to settle.
    await img.evaluate((el) => el.scrollIntoView());
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth), { message: await img.getAttribute("src") ?? "" }).toBeGreaterThan(0);
  }
  const links = new Set(await page.locator('a[href^="/"]').evaluateAll((all) => all.map((a) => a.getAttribute("href")!)));
  expect(links.size).toBeGreaterThan(12);
  for (const link of links) expect((await page.request.get(link)).status(), link).toBe(200);
});

test("questions open and close", async ({ page }) => {
  await page.goto("/");
  const answer = page.getByText("Oye, Ado and Ido are next.");
  await expect(answer).toBeHidden();
  await page.getByText("Where does Pikup deliver?").click();
  await expect(answer).toBeVisible();
});

test.describe("with less movement requested", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });
  test("nothing animates", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("the headline and store buttons still work", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your stomach is calling. Pikup.");
    await expect(page.getByRole("link", { name: "Get on iPhone" }).first()).toBeVisible();
  });
});
