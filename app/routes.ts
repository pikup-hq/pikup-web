import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("get", "routes/get.tsx"),
  // For making the sharing picture. Never part of the real site.
  ...(process.env.NODE_ENV === "production" ? [] : [route("share-card", "routes/share-card.tsx")]),
  route("*", "routes/missed-call.tsx"),
] satisfies RouteConfig;
