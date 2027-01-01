export const API_URL = (process.env.VITE_API_URL ?? "").replace(/\/+$/, "");

/** The address of every published blog post. Throws if the API can't be reached. */
export async function fetchSlugs(): Promise<string[]> {
  const slugs: string[] = [];
  for (let page = 1, pages = 1; page <= pages; page += 1) {
    const res = await fetch(`${API_URL}/site/posts?limit=50&page=${page}`, { signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`Could not list blog posts from the API (status ${res.status}).`);
    const body = await res.json();
    slugs.push(...body.data.map((post: { slug: string }) => post.slug));
    pages = body.pagination.pages;
  }
  return slugs;
}
