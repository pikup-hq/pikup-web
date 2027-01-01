import type { CSSProperties } from "react";
import { Link } from "react-router";
import { Hero } from "~/components/home/Hero";
import { Phone } from "~/components/ui/Phone";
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

const steps = [
  { title: "Crave it.", text: "See the food spots open around you, with the full menu.", src: "/app/home.webp", alt: "The Pikup home screen, showing food spots nearby", look: "bg-mist", quiet: "text-slate" },
  { title: "Tap it.", text: "Pick your meal, add your extras, and pay in the app.", src: "/app/meal.webp", alt: "Choosing a meal and extras in the Pikup app", look: "bg-peach", quiet: "text-slate" },
  { title: "Open door.", text: "Follow your order live, then give your rider the code.", src: "/app/track.webp", alt: "Following an order in the Pikup app, with its delivery code", look: "bg-navy text-white", quiet: "text-white/75" },
];

// A photo path in the middle of the sentence is shown as a small picture.
const story =
  "Someone in Ikole is hungry. Someone else’s pot /food/egusi.webp is hot. Pikup is the short road between them, so nobody /food/jollof.webp has to suffer for supper.".split(" ");

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section-gap overflow-hidden">
        <div className="wrap">
          <h2 className="title-section max-w-2xl">Garri is a snack, not a personality.</h2>
          <p className="mt-5 text-lg text-slate">Order real food from the spots around you.</p>
        </div>
        <div className="marquee-frame mt-10 md:mt-14">
          <ul className="marquee flex w-max">
            {[...foods, ...foods].map((food, i) => (
              <li key={i} aria-hidden={i >= foods.length} className="group relative mr-5 w-52 overflow-hidden rounded-card md:w-68">
                <img src={food.photo} alt="" width={480} height={570} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 font-bold">{food.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how" className="wrap section-gap">
        <h2 className="title-section max-w-2xl">Three steps. None of them is cooking.</h2>
        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.title} className={`reveal flex h-[33rem] flex-col overflow-hidden rounded-card px-7 pt-8 ${step.look}`}>
              <h3 className="title-card">{step.title}</h3>
              <p className={`mt-3 text-lg ${step.quiet}`}>{step.text}</p>
              <Phone src={step.src} alt={step.alt} className="climb mx-auto mt-8 w-56 shrink-0" />
            </article>
          ))}
        </div>
      </section>

      <section className="read wrap section-gap">
        <p className="mx-auto max-w-4xl py-4 text-[2.1rem] leading-[1.12] font-black tracking-display md:text-6xl md:leading-[1.1]">
          {story.map((word, i) => (
            <span key={i} className="read-word" style={{ "--i": i } as CSSProperties}>
              {word.startsWith("/") ? (
                <img src={word} alt="" width={96} height={64} loading="lazy" className="inline-block h-[0.8em] w-[1.25em] rounded-full object-cover align-[-0.08em]" />
              ) : word}{" "}
            </span>
          ))}
        </p>
      </section>

      <section className="wrap section-gap grid gap-5 md:grid-cols-2">
        <article className="reveal group flex flex-col overflow-hidden rounded-card bg-peach">
          <div className="flex grow flex-col items-start p-8 md:p-12">
            <p className="font-bold text-slate">For vendors</p>
            <h2 className="title-card mt-4 md:text-5xl!">Your jollof deserves more witnesses.</h2>
            <p className="mt-5 mb-8 max-w-sm text-lg text-slate">Put your menu in front of hungry students. You cook, we carry.</p>
            <Link to="/vendors" className={button("dark", "mt-auto")}>Start selling</Link>
          </div>
          <div className="h-60 overflow-hidden"><img src="/food/jollof.webp" alt="" width={480} height={570} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
        </article>
        <article className="reveal group flex flex-col overflow-hidden rounded-card bg-navy text-white">
          <div className="flex grow flex-col items-start p-8 md:p-12">
            <p className="font-bold text-white/70">For riders</p>
            <h2 className="title-card mt-4 md:text-5xl!">You already know every shortcut. Start charging for it.</h2>
            <p className="mt-5 mb-8 max-w-sm text-lg text-white/75">Deliver around Ikole and get paid for the roads you know.</p>
            <Link to="/riders" className={button("brand", "mt-auto")}>Start riding</Link>
          </div>
          <svg viewBox="0 0 560 240" className="h-60 w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
            <path d="M-20 200C80 200 70 90 170 90s80 110 180 110 90-150 230-150" stroke="#2c3050" strokeWidth="44" strokeLinecap="round" />
            <path d="M-20 200C80 200 70 90 170 90s80 110 180 110 90-150 230-150" stroke="#fe7622" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 18" />
            <circle cx="170" cy="90" r="15" fill="#fe7622" /><circle cx="170" cy="90" r="5" fill="#191c2f" />
            <circle cx="480" cy="74" r="15" fill="#fff" /><circle cx="480" cy="74" r="5" fill="#191c2f" />
          </svg>
        </article>
      </section>

      <section id="towns" className="wrap section-gap">
        <h2 className="title-section">Where we are.</h2>
        <Towns />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-card bg-mist p-7 md:px-10">
          <p className="text-2xl font-black tracking-display">We’re not in your school yet? Snitch on it.</p>
          <Link to="/waitlist" className={button("dark")}>Join the campus waitlist</Link>
        </div>
      </section>

      <section id="faq" className="wrap section-gap grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <div>
          <h2 className="title-section">Questions you’d ask if you weren’t so hungry.</h2>
          <Link to="/faq" className={button("light", "mt-8")}>See all questions</Link>
        </div>
        <Questions items={questionsFor("home")} />
      </section>

      <section className="wrap section-gap">
        <div className="reveal flex flex-col items-center gap-10 rounded-stage bg-pikup px-7 py-14 text-center md:flex-row md:justify-between md:px-16 md:text-left">
          <div>
            <h2 className="title-section max-w-lg">Your pot deserves a day off.</h2>
            <p className="mt-5 text-lg">Get the app and eat something good.</p>
            <div className="mt-8 flex justify-center md:justify-start"><StoreButtons center /></div>
          </div>
          <figure className="hidden shrink-0 rounded-card bg-white p-5 text-center md:block">
            <img src="/qr/get.svg" width={190} height={190} alt="QR code that opens the Pikup app page" loading="lazy" />
            <figcaption className="mt-3 font-bold">Scan to download</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
