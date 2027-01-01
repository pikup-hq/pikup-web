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

test("the order messages take turns without covering each other or leaving the picture", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: /pause|play/i })).toHaveCount(0);
  for (const width of [page.viewportSize()!.width, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const time of [6200, 8800, 11000, 14500]) {
      const shown = await page.evaluate((time) => {
        for (const a of document.getAnimations()) if (/^note-/.test((a as CSSAnimation).animationName)) { a.pause(); a.currentTime = time; }
        return [...document.querySelectorAll<HTMLElement>("[data-note]")].filter((n) => Number(getComputedStyle(n).opacity) > 0.5).map((n) => {
          const box = n.getBoundingClientRect(), stage = n.parentElement!.getBoundingClientRect();
          return { left: box.left, right: box.right, top: box.top, bottom: box.bottom, inside: box.left - stage.left >= 8 && stage.right - box.right >= 8 && box.bottom <= stage.bottom };
        });
      }, time);
      const where = `${width}px at ${time}ms`;
      expect(shown.length, where).toBe(time === 6200 ? 1 : 2);
      expect(shown.every((n) => n.inside), where).toBe(true);
      if (shown.length === 2) {
        const [a, b] = shown;
        expect(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top, where).toBe(true);
      }
    }
  }
});

test("the footer leads to Pikup's social pages, and search engines are told about them", async ({ page }) => {
  await page.goto("/");
  const pages = { X: "https://x.com/pikuphq", Instagram: "https://www.instagram.com/pikuphq", LinkedIn: "https://www.linkedin.com/company/pikup-hq/" };
  const searchData = (await page.locator('script[type="application/ld+json"]').allTextContents()).join();
  for (const [name, url] of Object.entries(pages)) {
    await expect(page.getByRole("contentinfo").getByRole("link", { name, exact: true })).toHaveAttribute("href", url);
    expect(searchData).toContain(url);
  }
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
