import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("vendors", "routes/vendors.tsx"),
  route("riders", "routes/riders.tsx"),
  route("food-delivery/ikole-ekiti", "routes/ikole.tsx"),
  route("waitlist", "routes/waitlist.tsx"),
  route("careers", "routes/careers.tsx"),
  route("blog", "routes/blog.tsx"),
  route("blog/:slug", "routes/blog-post.tsx"),
  route("faq", "routes/faq.tsx"),
  route("contact", "routes/contact.tsx"),
  route("feedback", "routes/feedback.tsx"),
  route("get", "routes/get.tsx"),
  route("terms", "routes/terms.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("delete-account", "routes/delete-account.tsx"),
  // For making the sharing picture. Never part of the real site.
  ...(process.env.NODE_ENV === "production" ? [] : [route("share-card", "routes/share-card.tsx")]),
  route("*", "routes/missed-call.tsx"),
] satisfies RouteConfig;
