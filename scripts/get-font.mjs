// Fetches Satoshi from its makers before the site runs or builds.
// Its licence lets Pikup host it on this site, but not share the file in a public repository, so it is never committed.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const SOURCE =
  "https://cdn.fontshare.com/wf/NWBQYJIM7GCZ5XWD7D26ARB3VDY55ZRT/K63EV2KZIGKLE7RANQ2U42S6SVHU5RJ7/X6XYTKIVDUW7GZTZPZNN4EUM5KH54KHF.woff2";
const folder = new URL("../app/fonts/", import.meta.url);
const file = new URL("satoshi.woff2", folder);

const isFont = (bytes) => bytes.subarray(0, 4).toString() === "wOF2";
const saved = await readFile(file).catch(() => null);

if (!saved || !isFont(saved)) {
  const download = async (triesLeft) => {
    try {
      const res = await fetch(SOURCE, { signal: AbortSignal.timeout(20_000) });
      const bytes = Buffer.from(await res.arrayBuffer());
      if (!res.ok || !isFont(bytes)) throw new Error(`The font site answered with status ${res.status}.`);
      return bytes;
    } catch (error) {
      if (!triesLeft) throw new Error("Could not fetch the Satoshi font. Check the connection and try again.", { cause: error });
      return download(triesLeft - 1);
    }
  };
  const bytes = await download(3);
  await mkdir(folder, { recursive: true });
  await writeFile(file, bytes);
  console.log("Satoshi font saved.");
}
