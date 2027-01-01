import assert from "node:assert/strict";
import { test } from "node:test";
import { absoluteUrl, pageMeta } from "../app/lib/seo.ts";

test("addresses always use pikup.com.ng, with no trailing slash", () => {
  assert.equal(absoluteUrl("/"), "https://pikup.com.ng");
  assert.equal(absoluteUrl("/about/"), "https://pikup.com.ng/about");
});

test("a page's official address and sharing details agree", () => {
  const meta = pageMeta({ title: "T", description: "D", path: "/about" });
  assert.equal(meta.find((m) => m.rel === "canonical").href, "https://pikup.com.ng/about");
  assert.equal(meta.find((m) => m.property === "og:url").content, "https://pikup.com.ng/about");
  assert.equal(meta.find((m) => m.property === "og:image").content, "https://pikup.com.ng/og/home.png");
  assert.equal(meta.find((m) => m.name === "robots").content, "index, follow");
});
