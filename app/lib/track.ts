import { API_URL } from "./config.ts";

/** Counts a store button click. Holds nothing about the visitor, and a failed count never gets in the way. */
export function countStoreClick(store: "ios" | "android", page: string) {
  const source = page.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "home";
  try {
    navigator.sendBeacon(`${API_URL}/site/events?${new URLSearchParams({ event: "store_click", store, source })}`);
  } catch {
    // Some browsers block this. The link still works.
  }
}
