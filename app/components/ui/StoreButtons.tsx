import { useLocation } from "react-router";
import { facts } from "~/content/facts";
import { countStoreClick } from "~/lib/track";
import { button } from "./button";

const Apple = () => (
  <svg viewBox="0 0 384 512" className="h-5 w-5" fill="currentColor" aria-hidden="true">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
  </svg>
);

const Play = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <path fill="#00c3ff" d="M3.6 1.9 13.5 12 3.6 22.1c-.4-.2-.6-.6-.6-1.1V3c0-.5.2-.9.6-1.1z" />
    <path fill="#00e676" d="m3.6 1.9 13 7.3-3.1 2.8z" />
    <path fill="#ff3a44" d="m3.6 22.1 13-7.3-3.1-2.8z" />
    <path fill="#ffd200" d="m16.6 9.2 3.8 2.1c.8.4.8 1 0 1.4l-3.8 2.1-3.1-2.8z" />
  </svg>
);

export function StoreButtons({ center = false }: { center?: boolean }) {
  const { pathname } = useLocation();
  return (
    <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
      <a href={facts.stores.ios} onClick={() => countStoreClick("ios", pathname)} className={button("dark")}><Apple />Get on iPhone</a>
      <a href={facts.stores.android} onClick={() => countStoreClick("android", pathname)} className={button("light")}><Play />Get on Android</a>
    </div>
  );
}
