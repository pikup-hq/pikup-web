import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse } from "react-router";
import type { Route } from "./+types/root";
import { MissedCall } from "./components/ui/MissedCall";
import { SiteFrame } from "./components/ui/SiteFrame";
import senFont from "@fontsource-variable/sen/files/sen-latin-wght-normal.woff2?url";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preload", as: "font", type: "font/woff2", href: senFont, crossOrigin: "anonymous" },
  { rel: "icon", type: "image/svg+xml", href: "/brand/icon.svg" },
  { rel: "apple-touch-icon", href: "/brand/icon.png" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <SiteFrame><Outlet /></SiteFrame>;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return <SiteFrame><MissedCall broken={!missing} /></SiteFrame>;
}
