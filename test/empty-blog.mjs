// Checks a site built while the blog has no posts. Run it with "npm run test:empty-blog", which builds that site first.
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { test } from "node:test";

const OUT = new URL("../build/client/", import.meta.url);

test("an empty blog still builds, and its stand-in post is never published", async () => {
  assert.match(await readFile(new URL("blog/index.html", OUT), "utf8"), /Nothing here yet/);
  assert.deepEqual((await readdir(OUT, { recursive: true })).filter((f) => f.includes("no-posts-yet")), []);
  for (const file of ["sitemap.xml", "llms.txt"]) assert.doesNotMatch(await readFile(new URL(file, OUT), "utf8"), /no-posts-yet/);
});

test("the package for AWS Amplify follows its rules", async () => {
  const host = new URL("../.amplify-hosting/", import.meta.url);
  const manifest = JSON.parse(await readFile(new URL("deploy-manifest.json", host), "utf8"));
  assert.match(manifest.framework.version, /^\d+\.\d+\.\d+/);
  assert.equal(manifest.routes.at(-1).path, "/*");
  const [app] = manifest.computeResources;
  await readFile(new URL(`compute/${app.name}/${app.entrypoint}`, host));
  await readFile(new URL(`compute/${app.name}/site/index.html`, host));
});
