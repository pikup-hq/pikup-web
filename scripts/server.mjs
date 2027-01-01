// The live server, and the one tests use. It only hands out the built files: no packages, no secrets.
// SITE_DIR is the folder with the built site. On the host it sits beside this file.
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { pipeline } from "node:stream";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const ROOT = process.env.SITE_DIR ?? fileURLToPath(new URL("./site", import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".data": "text/x-script; charset=utf-8",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json",
};
const REDIRECTS = { "/support": "/contact" };

const isFile = (path) => stat(path).then((s) => s.isFile(), () => false);

const server = createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") return res.writeHead(405, { Allow: "GET, HEAD" }).end();
  let path, query;
  try {
    const url = new URL(req.url, "http://localhost");
    path = decodeURIComponent(url.pathname);
    query = url.search;
  } catch {
    return res.writeHead(400).end();
  }
  // One address per page: no trailing slash. Extra slashes are merged so this can never lead to another site.
  const clean = path.replace(/\/{2,}/g, "/").replace(/(.)\/+$/, "$1");
  const moved = REDIRECTS[clean] ?? (clean === path ? null : encodeURI(clean));
  if (moved) return res.writeHead(301, { Location: moved + query }).end();

  // "normalize" removes any "..", so nothing outside the site folder can be read.
  const safe = normalize(clean);
  let file = join(ROOT, safe);
  let status = 200;
  if (!(await isFile(file))) file = join(ROOT, safe, "index.html");
  if (!(await isFile(file))) {
    status = 404;
    file = join(ROOT, "404.html");
  }
  const type = TYPES[extname(file)] ?? "application/octet-stream";
  const zip = /text|javascript|svg|json|xml/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "");
  res.writeHead(status, {
    "Content-Type": type,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    Vary: "Accept-Encoding",
    "Cache-Control": status === 200 && clean.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "public, max-age=0, must-revalidate",
    ...(zip && { "Content-Encoding": "gzip" }),
  });
  if (req.method === "HEAD") return res.end();
  // A visitor leaving halfway must not stop the server.
  pipeline(zip ? [createReadStream(file), createGzip(), res] : [createReadStream(file), res], () => {});
});

server.listen(PORT, () => console.log(`http://localhost:${PORT}`));
