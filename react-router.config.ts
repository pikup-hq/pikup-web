import type { Config } from "@react-router/dev/config";
import { NO_POSTS } from "./app/lib/no-posts";
import { API_URL, fetchSlugs } from "./scripts/posts-at-build";

export default {
  // Plain files only: every page is built ahead of time and served from the CDN.
  ssr: false,
  async prerender({ getStaticPaths }) {
    if (!API_URL) throw new Error("Set VITE_API_URL to the Pikup API before building.");
    // If the API can't be reached the build stops, so the site is never published with its blog missing.
    const slugs = await fetchSlugs();
    // The post page must be built at least once or the build stops, so an empty blog builds a stand-in. It is deleted afterwards.
    if (slugs.length === 0) slugs.push(NO_POSTS);
    // "/404" matches no real page, so it builds the "Missed call" page the host shows for unknown addresses.
    return [...getStaticPaths(), ...slugs.map((slug) => `/blog/${slug}`), "/404"];
  },
} satisfies Config;
