import type { ReactNode } from "react";

/** The top of every inner page: what it is, one joke, then the plain version. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: ReactNode; children?: ReactNode }) {
  return (
    <section className="wrap pt-12 md:pt-20">
      <p className="rise font-bold text-slate">{eyebrow}</p>
      <h1 className="title-page mt-4 max-w-4xl">{title}</h1>
      <p className="rise mt-6 max-w-xl text-lg text-slate md:text-xl" style={{ "--d": "0.1s" } as React.CSSProperties}>{text}</p>
      {children && <div className="rise mt-8" style={{ "--d": "0.16s" } as React.CSSProperties}>{children}</div>}
    </section>
  );
}

/** Short cards used on the Vendors, Riders and town pages. */
export function Points({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="reveal rounded-card bg-mist p-7 md:p-8">
          <h3 className="title-card">{item.title}</h3>
          <p className="mt-3 text-lg text-slate">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ol className="mt-10 border-t border-line md:mt-14">
      {items.map((item, i) => (
        <li key={item.title} className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[5rem_1fr_1.4fr] md:items-baseline md:py-9">
          <span aria-hidden="true" className="text-3xl font-black text-pikup">{i + 1}</span>
          <h3 className="title-card">{item.title}</h3>
          <p className="text-lg text-slate">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
