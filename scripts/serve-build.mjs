// Serves build/client with the same rules as the live host, so tests match real hosting.
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const ROOT = fileURLToPath(new URL("../build/client", import.meta.url));
const PORT = Number(process.env.PORT) || 4173;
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
  const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  if (REDIRECTS[clean]) return res.writeHead(301, { Location: REDIRECTS[clean] }).end();

  const safe = normalize(clean).replace(/^(\.\.[/\\])+/, "");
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
    "Cache-Control": path.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache",
    ...(zip && { "Content-Encoding": "gzip" }),
  });
  const body = createReadStream(file);
  (zip ? body.pipe(createGzip()) : body).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => console.log(`http://localhost:${PORT}`));
