import Markdown from "react-markdown";
import { Link, data, isRouteErrorResponse } from "react-router";
import { LoadFailed } from "~/components/ui/LoadFailed";
import { MissedCall } from "~/components/ui/MissedCall";
import { button } from "~/components/ui/button";
import { SITE_URL } from "~/content/facts";
import { NO_POSTS } from "~/lib/no-posts";
import { type Post, fetchPost, postDate } from "~/lib/posts";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";
import type { Route } from "./+types/blog-post";

export const meta = ({ loaderData }: Route.MetaArgs) => {
  const post = loaderData?.post;
  if (!post) return [{ title: "Blog | Pikup" }, { name: "robots", content: "noindex, follow" }];
  const path = `/blog/${post.slug}`;
  return pageMeta({
    title: `${post.title} | Pikup`,
    description: post.summary,
    path,
    image: post.coverImage || undefined,
    jsonLd: [
      organizationLd,
      breadcrumbLd(["Blog", "/blog"], [post.title, path]),
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.summary,
        ...(post.coverImage && { image: post.coverImage }),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        mainEntityOfPage: SITE_URL + path,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  });
};

const load = async (slug: string): Promise<{ post: Post | null }> => {
  const post = await fetchPost(slug);
  if (!post) throw data("Post not found", { status: 404 });
  return { post };
};

export const loader = async ({ params }: Route.LoaderArgs) => (params.slug === NO_POSTS ? { post: null } : load(params.slug));

// Gets the newest version, so edits and unpublished posts are right before the next build.
// A page that was built ahead still shows its own copy if the API can't be reached.
export const clientLoader = async ({ params, serverLoader }: Route.ClientLoaderArgs) => {
  try {
    return await load(params.slug);
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    return serverLoader().catch(() => { throw error; });
  }
};
clientLoader.hydrate = true as const;

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  return isRouteErrorResponse(error) && error.status === 404 ? <MissedCall /> : <LoadFailed what="This post" />;
}

export default function BlogPost({ loaderData: { post } }: Route.ComponentProps) {
  if (!post) return <MissedCall />;
  return (
    <article className="wrap pt-12 md:pt-20">
      <header className="mx-auto max-w-3xl">
        <Link to="/blog" className="font-bold text-slate hover:text-navy">← Blog</Link>
        <h1 className="title-section mt-6">{post.title}</h1>
        <p className="mt-5 text-xl text-slate">{post.summary}</p>
        <p className="mt-4 font-bold text-slate"><time dateTime={post.publishedAt}>{postDate(post.publishedAt)}</time>{post.category && ` · ${post.category}`}</p>
      </header>
      {post.coverImage && <img src={post.coverImage} alt={post.coverAlt} width={1200} height={675} className="mt-10 aspect-video w-full rounded-stage object-cover md:mt-14" />}
      <div className="prose mx-auto mt-10 max-w-2xl md:mt-14">
        {/* Headings start at level 2, because the post's title is the only main heading. */}
        <Markdown components={{ h1: "h2" }}>{post.body}</Markdown>
      </div>
      <div className="mx-auto mt-16 flex max-w-2xl flex-wrap items-center justify-between gap-5 rounded-card bg-peach p-7">
        <p className="text-2xl font-black tracking-display">Reading about food is not eating.</p>
        <Link to="/get" reloadDocument className={button("dark")}>Get the app</Link>
      </div>
    </article>
  );
}
