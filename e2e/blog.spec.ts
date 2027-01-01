import { expect, test } from "@playwright/test";

test("posts can be filtered and opened", async ({ page }) => {
  await page.goto("/blog");
  await page.getByRole("button", { name: "Guides" }).click();
  await expect(page.getByRole("main").getByRole("listitem")).toHaveCount(1);
  await page.getByRole("link", { name: /Where to eat in Ikole/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Where to eat in Ikole");
  await expect(page.getByText("rice")).toBeVisible();
});

test("a post has one main heading, and scripts in it never run", async ({ page }) => {
  await page.goto("/blog/where-to-eat");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 2, name: "A big heading" })).toBeVisible();
  expect(await page.evaluate(() => "hacked" in window)).toBe(false);
});

test("posts are in the page before any script runs", async ({ request }) => {
  expect(await (await request.get("/blog")).text()).toContain("Where to eat in Ikole");
  const post = await (await request.get("/blog/where-to-eat")).text();
  expect(post).toContain("Start here.");
  expect(post).toContain('"BlogPosting"');
});

test("built posts still show when the API is down", async ({ page }) => {
  await page.route("**/site/posts**", (r) => r.abort());
  await page.goto("/blog/where-to-eat");
  await expect(page.getByText("Start here.")).toBeVisible();
  await page.goto("/blog");
  await expect(page.getByRole("link", { name: /Where to eat in Ikole/ })).toBeVisible();
});

test("a post that was taken down shows Missed call", async ({ page }) => {
  await page.route("**/site/posts/where-to-eat", (r) => r.fulfill({ status: 404, json: {} }));
  await page.goto("/blog/where-to-eat");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Missed call");
});
