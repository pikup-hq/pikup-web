import { SITE_URL, facts } from "../content/facts.ts";

type PageSeo = {
  title: string;
  description: string;
  /** Path on the site, starting with "/". */
  path: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: object[];
};

/** Full address of a page or file. "/" has no trailing slash, so each page has one address. */
export const absoluteUrl = (path: string) =>
  path === "/" ? SITE_URL : `${SITE_URL}${path.replace(/\/+$/, "")}`;

/** Everything search engines and link previews need for one page. */
export function pageMeta({ title, description, path, image, noindex, jsonLd = [] }: PageSeo) {
  const url = absoluteUrl(path);
  const picture = absoluteUrl(image ?? "/og/home.png");
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: noindex ? "noindex, follow" : "index, follow" },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: facts.name },
    { property: "og:locale", content: "en_NG" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: picture },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@pikuphq" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: picture },
    ...jsonLd.map((data) => ({
      "script:ld+json": { "@context": "https://schema.org", ...data },
    })),
  ];
}

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: facts.name,
  legalName: facts.legalName,
  description: facts.summary,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/icon.png`,
  email: facts.email,
  telephone: facts.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Opposite Aloke N/P School, Ìlọ̀tin",
    addressLocality: "Ikole-Ekiti",
    addressRegion: "Ekiti",
    addressCountry: "NG",
  },
  sameAs: [...Object.values(facts.social), ...Object.values(facts.stores)],
};

/** Where an inner page sits in the site. Search engines show it above the title. */
export const breadcrumbLd = (...steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as const, ...steps].map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: absoluteUrl(path),
  })),
});

export const websiteLd = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: facts.name,
  alternateName: facts.legalName,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const appLd = {
  "@type": "MobileApplication",
  name: facts.name,
  description: facts.summary,
  applicationCategory: "FoodApplication",
  operatingSystem: "iOS, Android",
  offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
  installUrl: Object.values(facts.stores),
};
