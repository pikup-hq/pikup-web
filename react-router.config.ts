import type { Config } from "@react-router/dev/config";

export default {
  // Plain files only: every page is built ahead of time and served from the CDN.
  ssr: false,
  // "/404" matches no real page, so it builds the "Missed call" page the host shows for unknown addresses.
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), "/404"],
} satisfies Config;
