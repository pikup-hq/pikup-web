import { expect, test } from "@playwright/test";

test("the home page stays small and fast on a slow phone", async ({ page }, info) => {
  test.skip(info.project.name !== "phone", "Measured once, as a phone");
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 90_000 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    const seen = { lcp: 0, shift: 0 };
    Object.assign(window, { seen });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (seen.lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (seen.shift += (e as unknown as { value: number }).value))).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const r = await page.evaluate(() => {
    const files = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
    return {
      ...(window as unknown as { seen: { lcp: number; shift: number } }).seen,
      js: files.filter((f) => f.name.endsWith(".js")).reduce((t, f) => t + f.encodedBodySize, 0),
      fonts: files.filter((f) => f.name.endsWith(".woff2")).length,
    };
  });
  console.log(`content ${Math.round(r.lcp)} ms, shift ${r.shift.toFixed(3)}, JavaScript ${Math.round(r.js / 1000)} KB, fonts ${r.fonts}`);
  expect(r.lcp).toBeGreaterThan(0);
  expect(r.lcp).toBeLessThan(2500);
  expect(r.shift).toBeLessThan(0.05);
  expect(r.js).toBeLessThan(150_000);
});
