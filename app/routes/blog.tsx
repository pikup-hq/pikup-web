import { useState } from "react";
import { Link } from "react-router";
import { LoadFailed } from "~/components/ui/LoadFailed";
import { PageHero } from "~/components/ui/PageHero";
import { fetchPosts, postDate } from "~/lib/posts";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";
import type { Route } from "./+types/blog";

export const meta = () =>
  pageMeta({
    title: "Pikup Blog: Food and Campus Life in Ekiti",
    description: "Where to eat, what to order and how campus food really works, from the Pikup team in Ikole-Ekiti.",
    path: "/blog",
    jsonLd: [organizationLd, breadcrumbLd(["Blog", "/blog"])],
  });

export const loader = async () => ({ posts: await fetchPosts() });

// The page already holds the posts from the last build. This checks for anything newer.
export const clientLoader = async ({ serverLoader }: Route.ClientLoaderArgs) =>
  fetchPosts().then((posts) => ({ posts }), () => serverLoader());
clientLoader.hydrate = true as const;

export const ErrorBoundary = () => <LoadFailed what="The blog" />;

export default function Blog({ loaderData: { posts } }: Route.ComponentProps) {
  const [category, setCategory] = useState("");
  const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))];
  const shown = posts.filter((p) => !category || p.category === category);
  return (
    <>
      <PageHero eyebrow="Blog" title="Food gossip, mostly true." text="Where to eat, what to order and how campus food really works, from the team in Ikole." />
      <section aria-label="Posts" className="wrap mt-12 md:mt-16">
        {categories.length > 1 && (
          <div role="group" aria-label="Choose a category" className="mb-8 flex flex-wrap gap-2">
            {["", ...categories].map((name) => (
              <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)} className="rounded-full bg-mist px-5 py-2.5 font-bold text-slate aria-pressed:bg-navy aria-pressed:text-white">
                {name || "All"}
              </button>
            ))}
          </div>
        )}
        {posts.length === 0 ? (
          <p className="rounded-card bg-mist p-8 text-xl md:p-12">Nothing here yet. The writer went out to eat.</p>
        ) : (
          <ul className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((post) => (
              <li key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-card bg-peach">
                    {post.coverImage && <img src={post.coverImage} alt={post.coverAlt} loading="lazy" width={640} height={480} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
                  </div>
                  <p className="mt-5 text-sm font-bold text-slate">{[post.category, postDate(post.publishedAt)].filter(Boolean).join(" · ")}</p>
                  <h2 className="mt-2 text-2xl leading-tight group-hover:underline">{post.title}</h2>
                  <p className="mt-2 text-slate">{post.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
