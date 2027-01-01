import { expect, test } from "@playwright/test";

test.skip(({ isMobile }) => isMobile, "Checked once");

test("every page has one address", async ({ request }) => {
  for (const [from, to] of [["/about/", "/about"], ["/support", "/contact"], ["/get/?from=gate", "/get?from=gate"]]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect([res.status(), res.headers().location], from).toEqual([301, to]);
  }
});

test("odd addresses can't lead away from the site or out of its folder", async ({ request, baseURL }) => {
  const away = await request.get(`${baseURL}//evil.example/`, { maxRedirects: 0 });
  expect(away.headers().location ?? "/").toMatch(/^\/(?!\/)/);
  for (const path of ["/..%2f..%2fpackage.json", "/%2e%2e/%2e%2e/package.json", "/..%2fserver.mjs"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(404);
    expect(await res.text(), path).not.toContain("pikup-web");
  }
  expect((await request.get("/%E0%A4%A")).status()).toBe(400);
  expect((await request.post("/contact")).status()).toBe(405);
});

test("files that never change are kept by browsers, and pages are not", async ({ request }) => {
  const html = await request.get("/");
  expect(html.headers()["cache-control"]).toContain("must-revalidate");
  const asset = (await html.text()).match(/\/assets\/[^"]+\.js/)![0];
  expect((await request.get(asset)).headers()["cache-control"]).toContain("immutable");
});
