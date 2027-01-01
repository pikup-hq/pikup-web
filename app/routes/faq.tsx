import { useState } from "react";
import { Link } from "react-router";
import { PageHero } from "~/components/ui/PageHero";
import { Questions } from "~/components/ui/Questions";
import { button } from "~/components/ui/button";
import { faq } from "~/content/faq";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Pikup FAQ: Ordering, Vendors and Riders",
    description: "Answers about Pikup: where we deliver, how to order, what the delivery code is for, and how to sell food or ride with us in Ikole-Ekiti.",
    path: "/faq",
    jsonLd: [organizationLd, breadcrumbLd(["FAQ", "/faq"])],
  });

const groups = [["customers", "Ordering food"], ["vendors", "Selling food"], ["riders", "Riding"]] as const;

export default function Faq() {
  const [search, setSearch] = useState("");
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const found = faq.filter((item) => words.every((word) => `${item.q} ${item.a}`.toLowerCase().includes(word)));
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions you’d ask if you weren’t so hungry." text="Short answers about ordering, selling and riding with Pikup.">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search the questions"
          placeholder="Search, for example: delivery code"
          className="w-full max-w-xl rounded-full bg-mist px-6 py-4 text-lg ring-1 ring-line placeholder:text-slate"
        />
      </PageHero>
      <div className="wrap" aria-live="polite">
        {groups.map(([topic, title]) => {
          const items = found.filter((item) => item.topic === topic);
          return items.length > 0 && (
            <section key={topic} className="grid gap-6 pt-16 md:grid-cols-[1fr_2fr] md:gap-16 md:pt-24">
              <h2 className="title-card">{title}</h2>
              <Questions items={items} />
            </section>
          );
        })}
        {found.length === 0 && <p className="pt-16 text-xl">Nothing matches “{search}”. Try one word, or ask us directly.</p>}
      </div>
      <section className="wrap section-gap">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-mist p-7 md:px-10">
          <p className="text-2xl font-black tracking-display">Still confused? Ask a human.</p>
          <Link to="/contact" className={button("dark")}>Contact us</Link>
        </div>
      </section>
    </>
  );
}
