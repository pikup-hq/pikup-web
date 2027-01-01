// Runs after the build. Lays the site out the way AWS Amplify expects:
// https://docs.aws.amazon.com/amplify/hosting/userguide/ssr-deployment-specification.html
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const OUT = ".amplify-hosting";
const APP = `${OUT}/compute/default`;

await rm(OUT, { recursive: true, force: true });
await mkdir(APP, { recursive: true });
await cp("scripts/server.mjs", `${APP}/server.mjs`);
await cp("build/client", `${APP}/site`, { recursive: true });
// Scripts, styles and fonts never change under the same name, so they skip the server.
await cp("build/client/assets", `${OUT}/static/assets`, { recursive: true });

// Amplify only accepts a full version, such as 8.5.5.
const { version } = JSON.parse(await readFile("node_modules/react-router/package.json", "utf8"));
await writeFile(
  `${OUT}/deploy-manifest.json`,
  JSON.stringify({
    version: 1,
    framework: { name: "react-router", version },
    routes: [
      { path: "/assets/*", target: { kind: "Static", cacheControl: "public, max-age=31536000, immutable" }, fallback: { kind: "Compute", src: "default" } },
      { path: "/*", target: { kind: "Compute", src: "default" } },
    ],
    computeResources: [{ name: "default", runtime: "nodejs22.x", entrypoint: "server.mjs" }],
  }, null, 2),
);
console.log(`Ready to host in ${OUT}.`);
