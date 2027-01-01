import type { ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({ title, intro, updated, sections }: { title: string; intro: ReactNode; updated: string; sections: LegalSection[] }) {
  return (
    <div className="wrap pt-12 md:pt-20">
      <h1 className="title-page max-w-4xl">{title}</h1>
      <p className="mt-6 max-w-xl text-lg text-slate">{intro}</p>
      <p className="mt-3 text-slate">Last updated: {updated}</p>
      <div className="mt-14 grid gap-12 md:grid-cols-[16rem_1fr] md:gap-20">
        <nav aria-label="On this page" className="h-fit md:sticky md:top-28">
          <ul className="space-y-2.5">
            {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-slate hover:text-navy">{s.title}</a></li>)}
          </ul>
        </nav>
        <div className="prose max-w-2xl">
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
