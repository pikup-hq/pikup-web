import assert from "node:assert/strict";
import { test } from "node:test";
import { storeFor } from "../app/lib/device.ts";

const cases = [
  ["ios", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15"],
  ["ios", "Mozilla/5.0 (iPad; CPU OS 12_2 like Mac OS X) AppleWebKit/605.1.15"],
  ["android", "Mozilla/5.0 (Linux; Android 14; TECNO KJ5) AppleWebKit/537.36 Chrome/130 Mobile"],
  [null, "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130"],
  [null, "Mozilla/5.0 (Windows Phone 10.0; Android 6.0.1; Microsoft; Lumia 950)"],
  [null, ""],
];
for (const [store, agent] of cases) {
  test(`${store ?? "no store"} for ${agent.slice(0, 45) || "an empty browser name"}`, () =>
    assert.equal(storeFor(agent), store));
}
