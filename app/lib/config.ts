/** The Pikup API. Set VITE_API_URL before building; there is no default, so tests can never reach the live one. */
export const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");
