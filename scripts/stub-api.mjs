// A pretend Pikup API for tests, so they never touch the real one. It saves nothing.
//   node scripts/stub-api.mjs            runs it until stopped
//   node scripts/stub-api.mjs <command>  runs it while that command runs
// Set STUB_POSTS=none for a blog with no posts.
import { spawn } from "node:child_process";
import { createServer } from "node:http";

export const STUB_URL = "http://127.0.0.1:4174";

const card = (title, slug, category, day) => ({
  title, slug, category, summary: `A short summary of ${title.toLowerCase()}.`, coverImage: "", coverAlt: "",
  publishedAt: `2026-12-${day}T09:00:00.000Z`, updatedAt: `2026-12-${day}T09:00:00.000Z`,
});
const posts = process.env.STUB_POSTS === "none" ? [] : [card("Where to eat in Ikole", "where-to-eat", "Guides", "20"), card("Eating during exams", "exam-food", "Campus life", "10")];
const body = "Start here.\n\n# A big heading\n\nEat **rice** & beans.\n\n<script>window.hacked = true</script>";

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, STUB_URL);
  const send = (status, data) => {
    res.writeHead(status, {
      "Access-Control-Allow-Origin": req.headers.origin ?? "*", "Access-Control-Allow-Headers": "Content-Type",
      "Cross-Origin-Resource-Policy": "cross-origin", "Content-Type": "application/json",
    });
    res.end(data && JSON.stringify(data));
  };
  req.resume();
  if (req.method === "OPTIONS") return send(204);
  if (pathname === "/site/events") return send(204);
  if (pathname.startsWith("/site/submissions/")) return send(201, { message: "Received" });
  if (pathname === "/site/posts") return send(200, { data: posts, pagination: { page: 1, pages: posts.length ? 1 : 0, total: posts.length } });
  const post = posts.find((p) => pathname === `/site/posts/${p.slug}`);
  return post ? send(200, { data: { ...post, body } }) : send(404, { error: "Post not found" });
});

server.listen(4174, "127.0.0.1", () => {
  const [command, ...args] = process.argv.slice(2);
  if (!command) return console.log(STUB_URL);
  spawn(command, args, { stdio: "inherit", env: { ...process.env, VITE_API_URL: STUB_URL } })
    .on("error", (e) => { console.error(e.message); process.exit(1); })
    .on("exit", (code) => process.exit(code ?? 1));
});
