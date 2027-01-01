import type { CSSProperties } from "react";
import { Link } from "react-router";
import { Hero } from "~/components/home/Hero";
import { Phone } from "~/components/ui/Phone";
import { Plate } from "~/components/ui/Plate";
import { SectionHead } from "~/components/ui/SectionHead";
import { StoreButtons } from "~/components/ui/StoreButtons";
import { Questions } from "~/components/ui/Questions";
import { Towns } from "~/components/ui/Towns";
import { button } from "~/components/ui/button";
import { foods } from "~/content/foods";
import { questionsFor } from "~/content/faq";
import { appLd, organizationLd, pageMeta, websiteLd } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Pikup: Food Delivery in Ikole-Ekiti for FUOYE Students",
    description:
      "Pikup is a food delivery app for students and residents in Ikole-Ekiti. Order from food spots around Ikole and get it brought to your door.",
    path: "/",
    jsonLd: [organizationLd, websiteLd, appLd],
  });

const at = (vars: Record<string, string | number>) => vars as CSSProperties;

const steps = [
  { title: "Crave it.", text: "See the food spots open around you, with the full menu.", src: "/app/menu.webp", alt: "A food spot’s menu in the Pikup app", look: "bg-peach", quiet: "text-slate" },
  { title: "Tap it.", text: "Pick your meal, add your extras, and pay in the app.", src: "/app/meal.webp", alt: "Choosing a meal and extras in the Pikup app", look: "bg-pikup", quiet: "text-navy" },
  { title: "Open door.", text: "Follow your order live, then give your rider the code.", src: "/app/track.webp", alt: "Following an order in the Pikup app, with its delivery code", look: "bg-navy text-white", quiet: "text-white/75" },
];

const chant = ["Crave it", "Tap it", "Open door", "Chop", "Lick plate", "Repeat"];

// A photo path in the middle of the sentence is shown as a small picture.
const story =
  "Someone in Ikole is hungry. Someone else’s pot /food/egusi.webp is hot. Pikup is the short road between them, so nobody /food/jollof.webp has to suffer for supper.".split(" ");

const Star = () => (
  <svg viewBox="0 0 24 24" className="h-[0.7em] w-[0.7em] shrink-0" fill="currentColor" aria-hidden="true"><path d="M12 0c1.2 7.2 4.8 10.8 12 12-7.2 1.2-10.8 4.8-12 12-1.2-7.2-4.8-10.8-12-12 7.2-1.2 10.8-4.8 12-12z" /></svg>
);

export default function Home() {
  return (
    <>
      <Hero />

      {/* The order of events, shouted. */}
      <div aria-hidden="true" className="mt-20 overflow-hidden py-6 md:mt-28">
        <div className="-mx-4 -rotate-2 bg-navy py-5 text-white md:py-7">
          <div className="marquee flex w-max" style={at({ "--speed": "36s" })}>
            {[0, 1, 2, 3].map((copy) => (
              <span key={copy} className="flex">
                {chant.map((word) => (
                  <span key={word} className="flex items-center gap-7 pr-7 text-3xl font-black tracking-display md:gap-10 md:pr-10 md:text-5xl">
                    {word}<span className="text-pikup"><Star /></span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="section-gap overflow-hidden">
        <div className="wrap"><SectionHead title="Garri is a snack, not a personality." text="Order real food from the spots around you." /></div>
        <div className="marquee-frame mt-10 md:mt-16">
          <ul className="marquee flex w-max py-4">
            {[...foods, ...foods].map((food, i) => (
              <li key={i} aria-hidden={i >= foods.length} className={`group relative mr-5 w-56 md:mr-7 md:w-80 ${i % 2 ? "rotate-2" : "-rotate-2"} transition-transform duration-500 ease-out-soft hover:z-10 hover:scale-105 hover:rotate-0`}>
                <img src={food.photo} alt="" width={480} height={570} loading="lazy" className="aspect-[4/5] w-full rounded-card object-cover" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 font-bold md:bottom-5 md:left-5 md:px-5 md:py-2.5 md:text-lg">{food.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how" className="wrap section-gap">
        <SectionHead title="Three steps. None of them is cooking." text="From “I’m hungry” to “who finished the meat?”" />
        <div className="stack mt-10 space-y-5 md:mt-16">
          {steps.map((step, i) => (
            <article key={step.title} style={at({ "--i": i })} className={`grid h-[34rem] grid-rows-[auto_1fr] overflow-hidden rounded-stage md:h-[32rem] md:grid-cols-2 md:grid-rows-1 ${step.look}`}>
              <div className="flex flex-col justify-between px-7 pt-8 md:p-14">
                <span aria-hidden="true" className="hidden text-2xl font-black md:block">{i + 1}<span className="opacity-60">/3</span></span>
                <div>
                  <h3 className="text-5xl leading-none md:text-7xl lg:text-8xl">{step.title}</h3>
                  <p className={`mt-3 max-w-sm text-lg md:mt-6 md:text-xl ${step.quiet}`}>{step.text}</p>
                </div>
              </div>
              <div className="relative overflow-hidden">
                <Phone src={step.src} alt={step.alt} className="climb mx-auto mt-8 w-60 md:mt-14 md:w-76" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="read section-gap">
        <div className="bg-navy py-24 text-white md:py-44">
          <p className="wrap max-w-6xl! text-[2.3rem] leading-[1.12] font-black tracking-display md:text-7xl md:leading-[1.08]">
            {story.map((word, i) => (
              <span key={i} className="read-word" style={at({ "--i": i })}>
                {word.startsWith("/") ? (
                  <img src={word} alt="" width={96} height={64} loading="lazy" className="inline-block h-[0.8em] w-[1.25em] rounded-full object-cover align-[-0.08em]" />
                ) : word}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="wrap section-gap">
        <SectionHead title="There’s food in it for everybody." text="Sell it, carry it or eat it. Nobody leaves hungry." />
        <div className="mt-10 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-7">
          <article className="reveal group flex flex-col overflow-hidden rounded-stage bg-peach">
            <div className="flex grow flex-col items-start p-8 md:p-12">
              <p className="font-bold text-slate">For vendors</p>
              <h3 className="title-card mt-4 md:text-5xl!">Your jollof deserves more witnesses.</h3>
              <p className="mt-5 mb-8 max-w-sm text-lg text-slate">Put your menu in front of hungry students. You cook, we carry.</p>
              <Link to="/vendors" className={button("dark", "mt-auto")}>Start selling</Link>
            </div>
            <div className="relative h-64 overflow-hidden md:h-80">
              <Plate food="fried" className="absolute top-10 -left-10 w-64 transition-transform duration-700 ease-out-soft group-hover:-translate-y-4 md:w-80" />
              <Plate food="efo" back className="absolute top-4 -right-10 w-64 transition-transform duration-700 ease-out-soft group-hover:-translate-y-4 md:w-80" />
            </div>
          </article>
          <article className="reveal group flex flex-col overflow-hidden rounded-stage bg-navy text-white">
            <div className="flex grow flex-col items-start p-8 md:p-12">
              <p className="font-bold text-white/70">For riders</p>
              <h3 className="title-card mt-4 md:text-5xl!">You already know every shortcut. Start charging for it.</h3>
              <p className="mt-5 mb-8 max-w-sm text-lg text-white/75">Deliver around Ikole and get paid for the roads you know.</p>
              <Link to="/riders" className={button("brand", "mt-auto")}>Start riding</Link>
            </div>
            <svg viewBox="0 0 560 300" className="h-64 w-full md:h-80" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
              <path d="M-20 230C80 230 70 110 170 110s80 120 180 120 90-170 230-170" stroke="#2c3050" strokeWidth="56" strokeLinecap="round" />
              <path d="M-20 230C80 230 70 110 170 110s80 120 180 120 90-170 230-170" stroke="#fe7622" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 18" />
              <circle cx="170" cy="110" r="16" fill="#fff" /><circle cx="170" cy="110" r="6" fill="#191c2f" />
              <circle cx="488" cy="86" r="16" fill="#fff" /><circle cx="488" cy="86" r="6" fill="#191c2f" />
              <g className="ride-home"><rect x="-22" y="-22" width="44" height="44" rx="14" fill="#fe7622" /><path d="M-11-11h22v4h-22zM-11-3h22v14h-22z" fill="#191c2f" /></g>
            </svg>
          </article>
        </div>
      </section>

      <section id="towns" className="mt-24 bg-mist py-20 md:mt-36 md:py-32">
        <div className="wrap">
          <SectionHead title="Where we are." text="We’re not in your school yet? Snitch on it.">
            <Link to="/waitlist" className={button("dark")}>Join the campus waitlist</Link>
          </SectionHead>
          <Towns />
        </div>
      </section>

      <section id="faq" className="wrap section-gap grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <div className="h-fit md:sticky md:top-28">
          <h2 className="title-section">Questions you’d ask if you weren’t so hungry.</h2>
          <Link to="/faq" className={button("light", "mt-8")}>See all questions</Link>
        </div>
        <Questions items={questionsFor("home")} />
      </section>

      <section className="wrap section-gap">
        <div className="reveal relative overflow-hidden rounded-stage bg-pikup px-7 pt-16 pb-44 text-center md:px-16 md:py-28">
          <Plate food="puff" className="absolute -bottom-24 -left-16 w-56 md:-bottom-28 md:-left-24 md:w-72 lg:-bottom-32 lg:-left-20 lg:w-96" />
          <Plate food="chicken" back className="absolute -right-16 -bottom-24 w-56 md:-top-28 md:-right-24 md:bottom-auto md:w-72 lg:-top-32 lg:-right-20 lg:w-96" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="title-section md:text-8xl!">Your pot deserves a day off.</h2>
            <p className="mt-6 text-lg md:text-xl">Get the app and eat something good.</p>
            <div className="mt-8"><StoreButtons center /></div>
            <figure className="mx-auto mt-10 hidden w-fit items-center gap-5 rounded-card bg-white p-4 pr-8 text-left md:flex">
              <img src="/qr/get.svg" width={112} height={112} alt="QR code that opens the Pikup app page" loading="lazy" />
              <figcaption className="text-lg leading-snug font-bold">On a laptop?<br />Scan to download.</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
