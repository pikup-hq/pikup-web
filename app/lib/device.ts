export type Store = "ios" | "android";

/** Which store suits this browser, or null for laptops and anything unclear. */
export function storeFor(userAgent: string): Store | null {
  if (/windows phone/i.test(userAgent)) return null;
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  return null;
}
