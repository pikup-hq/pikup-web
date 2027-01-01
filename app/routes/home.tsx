import { Phone } from "~/components/ui/Phone";
import { StoreButtons } from "~/components/ui/StoreButtons";
import { faq } from "~/content/faq";
import { facts } from "~/content/facts";
import { towns } from "~/content/towns";
import { appLd, organizationLd, pageMeta, websiteLd } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Pikup: Food Delivery in Ikole-Ekiti for FUOYE Students",
    description:
      "Pikup is a food delivery app for students and residents in Ikole-Ekiti. Order from food spots around Ikole and get it brought to your door.",
    path: "/",
    jsonLd: [organizationLd, websiteLd, appLd],
  });

const whatsapp = (text: string) => `https://wa.me/${facts.phone.slice(1)}?text=${encodeURIComponent(text)}`;

const steps = [
  { title: "Crave it.", text: "See the food spots open around you, with the full menu.", src: "/app/home.webp", alt: "The Pikup home screen, showing food spots nearby" },
  { title: "Tap it.", text: "Pick your meal, add your extras, and pay in the app.", src: "/app/meal.webp", alt: "Choosing a meal and extras in the Pikup app" },
  { title: "Open door.", text: "Follow your order live, then give your rider the code.", src: "/app/track.webp", alt: "Following an order in the Pikup app, with its delivery code" },
];

const story = "Someone in Ikole is hungry. Someone else’s pot is hot. Pikup is the short road between them, so nobody has to suffer for supper.";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pt-12 text-center md:pt-20">
        <p className="rise font-bold text-slate">Food delivery in Ikole-Ekiti</p>
        <h1 className="rise mx-auto mt-4 max-w-4xl text-[2.9rem] leading-[0.98] md:text-8xl" style={{ "--d": "0.06s" } as React.CSSProperties}>
          Your stomach is calling. Pikup.
        </h1>
        <p className="rise mx-auto mt-6 max-w-lg text-lg text-slate md:text-xl" style={{ "--d": "0.12s" } as React.CSSProperties}>
          Hot food from around Ikole, brought to your door. Your only job is to open it.
        </p>
        <div className="rise mt-8" style={{ "--d": "0.18s" } as React.CSSProperties}><StoreButtons center /></div>
        <div className="rise relative mt-12 flex h-[26rem] justify-center overflow-hidden rounded-card bg-pikup pt-12 md:mt-16 md:h-[36rem] md:rounded-[2.5rem] md:pt-16" style={{ "--d": "0.24s" } as React.CSSProperties}>
          <Phone src="/app/menu.webp" alt="" className="absolute top-32 left-[9%] hidden w-64 -rotate-6 lg:block" />
          <Phone src="/app/track.webp" alt="" className="absolute top-32 right-[9%] hidden w-64 rotate-6 lg:block" />
          <Phone src="/app/home.webp" alt="The Pikup app, showing food spots nearby" eager className="relative w-60 self-start md:w-80" />
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="wrap pt-24 md:pt-36">
        <h2 className="display max-w-2xl">Three steps. None of them is cooking.</h2>
        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.title} className="reveal flex h-[32rem] flex-col overflow-hidden rounded-card bg-mist px-7 pt-8">
              <h3 className="text-3xl">{step.title}</h3>
              <p className="mt-2 text-slate">{step.text}</p>
              <Phone src={step.src} alt={step.alt} className="mx-auto mt-8 w-56 shrink-0" />
            </article>
          ))}
        </div>
      </section>

      {/* What we believe */}
      <section className="read wrap py-28 md:py-44">
        <p className="mx-auto max-w-4xl text-3xl leading-tight font-extrabold tracking-display md:text-6xl md:leading-[1.08]">
          {story.split(" ").map((word, i) => (
            <span key={i} className="read-word" style={{ "--i": i } as React.CSSProperties}>{word} </span>
          ))}
        </p>
      </section>

      {/* Vendors and riders */}
      <section className="wrap grid gap-5 md:grid-cols-2">
        <article id="vendors" className="reveal flex min-h-96 flex-col rounded-card bg-peach p-8 md:min-h-[30rem] md:p-12">
          <p className="font-bold text-slate">For vendors</p>
          <h2 className="mt-4 text-4xl leading-[1.02] md:text-5xl">Your jollof deserves more witnesses.</h2>
          <p className="mt-5 mb-10 max-w-sm text-lg text-slate">Put your menu in front of hungry students. You cook, we carry.</p>
          <a href={whatsapp("Hello Pikup, I want to sell my food.")} className="mt-auto self-start rounded-2xl bg-navy px-6 py-3.5 font-bold text-white">Start selling</a>
        </article>
        <article id="riders" className="reveal flex min-h-96 flex-col rounded-card bg-navy p-8 text-white md:min-h-[30rem] md:p-12">
          <p className="font-bold text-white/70">For riders</p>
          <h2 className="mt-4 text-4xl leading-[1.02] md:text-5xl">You already know every shortcut. Start charging for it.</h2>
          <p className="mt-5 mb-10 max-w-sm text-lg text-white/75">Deliver around Ikole and get paid for the roads you know.</p>
          <a href={whatsapp("Hello Pikup, I want to ride.")} className="mt-auto self-start rounded-2xl bg-pikup px-6 py-3.5 font-bold text-navy">Start riding</a>
        </article>
      </section>

      {/* Towns */}
      <section id="towns" className="wrap pt-24 md:pt-36">
        <h2 className="display">Where we are.</h2>
        <ul className="mt-10 border-t border-line md:mt-14">
          {towns.map((town) => (
            <li key={town.name} className="grid items-baseline gap-x-6 gap-y-1 border-b border-line py-6 md:grid-cols-[1fr_1fr_1.5fr_8rem] md:py-8">
              <h3 className="text-3xl md:text-4xl">{town.name}</h3>
              <p className="font-bold">{town.school}</p>
              <p className="text-slate">{town.note}</p>
              <span className={`mt-2 justify-self-start rounded-full md:justify-self-end px-3.5 py-1.5 text-sm font-bold md:mt-0 ${town.live ? "bg-pikup" : "bg-mist text-slate"}`}>
                {town.live ? "Live now" : "Coming soon"}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Questions */}
      <section id="faq" className="wrap grid gap-10 pt-24 md:grid-cols-[1fr_1.3fr] md:gap-20 md:pt-36">
        <h2 className="display">Questions you’d ask if you weren’t so hungry.</h2>
        <div className="border-t border-line">
          {faq.map((item) => (
            <details key={item.q} name="faq" className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold">
                {item.q}
                <span aria-hidden="true" className="text-2xl font-normal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-lg pb-7 text-lg text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Last call */}
      <section className="wrap py-24 md:py-36">
        <div className="flex flex-col items-center gap-10 rounded-card bg-pikup px-7 py-14 text-center md:flex-row md:justify-between md:rounded-[2.5rem] md:px-16 md:text-left">
          <div>
            <h2 className="display max-w-lg">Garri is a snack, not a personality.</h2>
            <p className="mt-5 text-lg">Get the app and eat something real.</p>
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
