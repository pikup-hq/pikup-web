const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-bold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:translate-y-0 disabled:cursor-wait disabled:opacity-60";

const looks = {
  dark: "bg-navy text-white",
  brand: "bg-pikup text-navy",
  light: "bg-white text-navy ring-1 ring-line",
};

/** The only button styles on the site. Works on links and buttons. */
export const button = (look: keyof typeof looks, extra = "") => `${base} ${looks[look]} ${extra}`;
