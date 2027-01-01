import { Link } from "react-router";
import { SectionHead } from "~/components/ui/SectionHead";
import { button } from "~/components/ui/button";
import { founders, team, values } from "~/content/about";
import { SITE_URL } from "~/content/facts";
import { absoluteUrl, breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "About Pikup: Who We Are and Why We Started",
    description: "Pikup is a food delivery company from Ikole-Ekiti, started by two engineers after a 90-minute wait for food. Meet the founders, the team and what we stand for.",
    path: "/about",
    jsonLd: [
      organizationLd,
      breadcrumbLd(["About", "/about"]),
      ...founders.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.role, image: absoluteUrl(f.photo), worksFor: { "@id": `${SITE_URL}/#organization` } })),
    ],
  });

// Colour blocks keep the grid lively until there are photos.
const tiles = ["bg-peach text-pikup", "bg-navy text-pikup", "bg-pikup text-navy", "bg-mist text-navy"];
const valueLooks = ["bg-pikup lg:col-span-3", "bg-peach lg:col-span-3", "bg-mist lg:col-span-2", "bg-navy text-white lg:col-span-2", "bg-peach lg:col-span-2"];

export default function About() {
  return (
    <>
      <section className="wrap pt-12 md:pt-20">
        <p className="rise font-bold text-slate">About Pikup</p>
        <h1 className="title-page mt-4 max-w-5xl">It started with an empty stomach and a 90-minute wait.</h1>
      </section>

      <section className="wrap mt-12 md:mt-16">
        <div className="rise relative grid overflow-hidden rounded-stage bg-pikup md:min-h-[34rem] md:grid-cols-[1.1fr_1fr] md:items-center">
          <div className="p-8 pt-10 md:p-14">
            <h2 className="text-lg font-bold tracking-normal!">Our mission</h2>
            <p className="mt-4 text-3xl leading-[1.08] font-black tracking-display md:text-4xl lg:text-5xl">Get good food to students and their neighbours without the stress, and put money in the pockets of the people who cook it and carry it.</p>
          </div>
          <div aria-hidden="true" className="relative h-80 md:h-full">
            <img src={founders[1].photo} alt="" width={720} height={900} className="snap-2 absolute top-4 right-[12%] w-44 rotate-6 rounded-2xl border-[8px] border-white object-cover shadow-float md:top-16 md:right-10 md:w-60 lg:w-72" />
            <img src={founders[0].photo} alt="" width={720} height={900} className="snap-1 absolute top-12 left-[12%] w-44 -rotate-6 rounded-2xl border-[8px] border-white object-cover shadow-float md:top-32 md:left-0 md:w-60 lg:w-72" />
          </div>
        </div>
      </section>

      <section className="wrap section-gap grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <h2 className="title-section h-fit md:sticky md:top-28">The short story.</h2>
        <blockquote className="space-y-6 text-2xl leading-snug font-medium tracking-tight md:text-4xl md:leading-snug">
          <p className="reveal">I work remotely, and getting food was a daily battle. One day I was in my hostel, hungry, with nothing to eat.</p>
          <p className="reveal">I finally managed to order from a vendor on WhatsApp. The food took almost an hour and a half. By the time it came, I was nearly a memory.</p>
          <p className="reveal">I’d seen what was possible out there. So I said: nah, this needs to be better.</p>
          <footer className="text-lg font-bold tracking-normal text-slate">Akintunde Owojori, CEO</footer>
        </blockquote>
      </section>

      <section className="section-gap">
        <div className="bg-navy py-24 text-white md:py-36">
          <div className="wrap reveal">
            <h2 className="text-lg font-bold tracking-normal! text-white/70">Our vision</h2>
            <p className="mt-5 max-w-5xl text-5xl leading-none font-black tracking-display md:text-8xl">Every campus town in Nigeria, properly fed. <span className="text-pikup">Starting from Ikole.</span></p>
          </div>
        </div>
      </section>

      <section className="wrap section-gap">
        <SectionHead title="What we stand for." text="Five rules. All of them involve food." />
        <ul className="mt-10 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-6">
          {values.map((value, i) => (
            <li key={value.name} className={`reveal flex min-h-64 flex-col justify-between gap-10 rounded-card p-8 md:last:col-span-2 lg:min-h-80 lg:p-10 ${valueLooks[i]}`}>
              <h3 className="title-card">{value.name}</h3>
              <p className={`max-w-md text-lg ${i === 3 ? "text-white/75" : i === 0 ? "" : "text-slate"}`}>{value.meaning}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section-gap">
        <SectionHead title="Two nerds and a hunger problem." text="They started it. Blame them." />
        <ul className="mt-10 grid gap-x-7 gap-y-12 md:mt-16 md:grid-cols-2">
          {founders.map((founder) => (
            <li key={founder.name} className="reveal group">
              <div className="aspect-[4/5] overflow-hidden rounded-stage bg-mist">
                <img src={founder.photo} alt={founder.name} width={720} height={900} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105" />
              </div>
              <h3 className="title-card mt-6">{founder.name}</h3>
              <p className="mt-2 text-lg font-bold">{founder.role}</p>
              <p className="mt-1 text-lg text-slate">{founder.bio}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section-gap">
        <SectionHead title="The people behind your plate." text="Photos are coming. Some of us are still eating." />
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-16 md:grid-cols-4 md:gap-x-6 md:gap-y-10">
          {team.map((person, i) => (
            <li key={person.name} className="reveal group">
              <div className={`grid aspect-square place-items-center overflow-hidden rounded-card ${tiles[(i + Math.floor(i / 4)) % tiles.length]}`}>
                {person.photo ? (
                  <img src={person.photo} alt="" width={480} height={480} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="text-8xl font-black tracking-display transition-transform duration-500 ease-out-soft group-hover:scale-125 group-hover:-rotate-12 md:text-9xl">{person.name[0]}</span>
                )}
              </div>
              <h3 className="mt-4 text-2xl md:text-3xl">{person.name}</h3>
              {person.role && <p className="mt-1 text-slate">{person.role}</p>}
            </li>
          ))}
          <li className="reveal">
            <Link to="/careers" className="group block">
              <span className="grid aspect-square place-items-center rounded-card border-2 border-dashed border-slate/40 transition-colors group-hover:border-pikup">
                <span aria-hidden="true" className="text-8xl font-black text-slate/50 transition-colors group-hover:text-pikup md:text-9xl">?</span>
              </span>
              <span className="mt-4 block text-2xl font-black tracking-display md:text-3xl">You, one day</span>
              <span className="mt-1 block text-slate">Not hiring yet. See Careers.</span>
            </Link>
          </li>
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
