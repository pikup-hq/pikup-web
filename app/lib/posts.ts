import { API_URL } from "./config.ts";

export type PostCard = {
  title: string; slug: string; summary: string; coverImage: string; coverAlt: string; category: string; publishedAt: string; updatedAt: string;
};
export type Post = PostCard & { body: string };

const get = async (path: string) => {
  const res = await fetch(`${API_URL}/site/posts${path}`, { signal: AbortSignal.timeout(20_000) });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`The blog could not be loaded (status ${res.status}).`);
  return res.json();
};

/** Every published post, newest first. */
export async function fetchPosts(): Promise<PostCard[]> {
  const posts: PostCard[] = [];
  for (let page = 1, pages = 1; page <= pages; page += 1) {
    const body = await get(`?limit=50&page=${page}`);
    if (!body) throw new Error("The blog could not be found on the API.");
    posts.push(...body.data);
    pages = body.pagination.pages;
  }
  return posts;
}

export async function fetchPost(slug: string): Promise<Post | null> {
  return (await get(`/${encodeURIComponent(slug)}`))?.data ?? null;
}

export const postDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });
