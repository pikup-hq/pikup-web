import { PageHero } from "~/components/ui/PageHero";
import { Link } from "react-router";
import { button } from "~/components/ui/button";
import { founders, values } from "~/content/about";
import { SITE_URL } from "~/content/facts";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "About Pikup: Who We Are and Why We Started",
    description: "Pikup is a food delivery company from Ikole-Ekiti, started by two engineers after a 90-minute wait for food. Meet the founders and what we stand for.",
    path: "/about",
    jsonLd: [
      organizationLd,
      breadcrumbLd(["About", "/about"]),
      ...founders.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.role, worksFor: { "@id": `${SITE_URL}/#organization` } })),
    ],
  });

/** A chess knight for Akintunde, a robot for Oluwayimika. */
const art = [
  <path key="knight" d="M34 82h40v8H34zM38 76h32c-2-10-4-15-3-25 1-14-8-27-24-29l-3-6-5 8c-6 4-9 11-12 20-1 5 3 9 8 8l9-4c3 0 5-1 7-3-1 8-12 14-9 31z" />,
  <path key="robot" d="M51 12h6v10h15a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8h15zM40 36v10h9V36zm19 0v10h9V36zM36 70h36a6 6 0 0 1 6 6v16H30V76a6 6 0 0 1 6-6zM16 34h7v18h-7zm69 0h7v18h-7z" fillRule="evenodd" />,
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Pikup" title="It started with an empty stomach and a 90-minute wait." text="Pikup is a food delivery company from Ikole-Ekiti. We bring food from local spots to students and their neighbours." />

      <section className="wrap mt-14 md:mt-20">
        <figure className="grid overflow-hidden rounded-stage bg-peach md:grid-cols-[1.3fr_1fr]">
          <blockquote className="space-y-5 p-8 text-xl leading-relaxed md:p-14 md:text-2xl md:leading-relaxed">
            <p>I work remotely, and getting food was a daily battle. One day I was in my hostel, hungry, with nothing to eat. I finally managed to order from a vendor on WhatsApp. The food took almost an hour and a half. By the time it came, I was nearly a memory.</p>
            <p>I’d seen what was possible out there. So I said: nah, this needs to be better.</p>
            <footer className="text-lg font-bold">Akintunde Owojori, CEO</footer>
          </blockquote>
          <img src="/food/egusi.webp" alt="A bowl of egusi soup held in two hands" width={480} height={570} className="h-full max-h-96 w-full object-cover md:max-h-none" />
        </figure>
      </section>

      <section className="wrap section-gap">
        <p className="font-bold text-slate">What we believe</p>
        <h2 className="title-section mt-4 max-w-4xl">Nobody should have to suffer for supper.</h2>
        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2">
          <article className="reveal rounded-card bg-navy p-8 text-white md:p-12">
            <h3 className="font-bold text-white/70 tracking-normal!">Our mission</h3>
            <p className="mt-4 text-2xl leading-snug font-bold tracking-tight md:text-3xl md:leading-snug">Get good food to students and their neighbours without the stress, and put money in the pockets of the people who cook it and carry it.</p>
          </article>
          <article className="reveal rounded-card bg-pikup p-8 md:p-12">
            <h3 className="font-bold tracking-normal!">Our vision</h3>
            <p className="mt-4 text-2xl leading-snug font-bold tracking-tight md:text-3xl md:leading-snug">Every campus town in Nigeria, properly fed. Starting from Ikole.</p>
          </article>
        </div>
      </section>

      <section className="wrap section-gap">
        <h2 className="title-section max-w-2xl">What we stand for.</h2>
        <ul className="mt-10 border-t border-line md:mt-14">
          {values.map((value) => (
            <li key={value.name} className="reveal grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-2 md:items-baseline md:py-9">
              <h3 className="title-card">{value.name}</h3>
              <p className="text-lg text-slate">{value.meaning}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section-gap">
        <h2 className="title-section max-w-2xl">Two nerds and a hunger problem.</h2>
        <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2">
          {founders.map((founder, i) => (
            <li key={founder.name} className="reveal group overflow-hidden rounded-card bg-mist">
              <div className={`grid h-64 place-items-center ${i ? "bg-navy text-pikup" : "bg-pikup text-navy"}`}>
                <svg viewBox="0 0 108 104" aria-hidden="true" fill="currentColor" className="h-36 w-36 transition-transform duration-500 ease-out-soft group-hover:-translate-y-2 group-hover:rotate-6">{art[i]}</svg>
              </div>
              <div className="p-7 md:p-9">
                <h3 className="title-card">{founder.name}</h3>
                <p className="mt-2 font-bold">{founder.role}</p>
                <p className="mt-3 text-lg text-slate">{founder.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section-gap text-center">
        <h2 className="title-section">Hungry now?</h2>
        <p className="mt-5 text-lg text-slate">We have an app for that.</p>
        <Link to="/get" reloadDocument className={button("brand", "mt-8")}>Get the app</Link>
      </section>
    </>
  );
}
