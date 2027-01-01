// Runs after the build: writes 404.html, sitemap.xml, robots.txt and llms.txt from the built pages.
import { copyFile, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, facts } from "../app/content/facts.ts";
import { NO_POSTS } from "../app/lib/no-posts.ts";

const OUT = fileURLToPath(new URL("../build/client", import.meta.url));

// Only there so an empty blog can be built. See react-router.config.ts.
for (const name of [NO_POSTS, `${NO_POSTS}.data`]) await rm(join(OUT, "blog", name), { recursive: true, force: true });

const files = (await readdir(OUT, { recursive: true })).filter((f) => f.endsWith("index.html"));
const pages = [];
for (const file of files.sort()) {
  const html = await readFile(join(OUT, file), "utf8");
  if (/name="robots" content="noindex/.test(html)) continue;
  const path = `/${relative(".", file).replace(/\/?index\.html$/, "")}`;
  pages.push({
    url: path === "/" ? SITE_URL : SITE_URL + path,
    title: html.match(/<title>(.*?)<\/title>/s)?.[1] ?? path,
  });
}

// Hosts look for the not-found page here.
await copyFile(join(OUT, "404/index.html"), join(OUT, "404.html"));

await writeFile(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${p.url}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);

const crawlers = ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot", "Googlebot", "Bingbot"];
await writeFile(
  join(OUT, "robots.txt"),
  `${crawlers.map((c) => `User-agent: ${c}`).join("\n")}\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);

await writeFile(
  join(OUT, "llms.txt"),
  `# ${facts.name}\n\n> ${facts.summary}\n\n- Company: ${facts.legalName}\n- Address: ${facts.address}\n- Email: ${facts.email}\n- Phone and WhatsApp: ${facts.phoneDisplay}\n- iPhone app: ${facts.stores.ios}\n- Android app: ${facts.stores.android}\n\n## Pages\n\n${pages
    .map((p) => `- [${p.title.replaceAll("&amp;", "&")}](${p.url})`)
    .join("\n")}\n`,
);
console.log(`Search files written for ${pages.length} page(s).`);
