import type { CSSProperties, ReactNode } from "react";
import { Phone } from "~/components/ui/Phone";
import { Plate } from "~/components/ui/Plate";
import { StoreButtons } from "~/components/ui/StoreButtons";

const at = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Foods that take turns calling. Only "Your stomach" is real text, so search engines and screen readers get one clear headline. */
const callers = [
  ["Your jollof", "/food/jollof.webp"],
  ["Your egusi", "/food/egusi.webp"],
  ["Your puff-puff", "/food/puff.webp"],
  ["Your chicken", "/food/chicken.webp"],
] as const;

const RingingPhone = () => (
  <span aria-hidden="true" className="grid h-[0.8em] w-[0.8em] shrink-0 place-items-center rounded-full bg-pikup">
    <svg viewBox="0 0 24 24" className="wiggle h-[0.44em] w-[0.44em]" fill="currentColor">
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.3 1z" />
    </svg>
  </span>
);

function Note({ n, icon, title, text, side }: { n: 1 | 2 | 3 | 4; icon: ReactNode; title: string; text: ReactNode; side: "left" | "right" }) {
  return (
    <div aria-hidden="true" className={`note absolute z-10 ${side === "left" ? "top-[58%] left-3 md:top-[44%] md:right-[calc(50%+6.25rem)] md:left-auto lg:right-[calc(50%+11.5rem)]" : "top-[79%] right-3 md:top-[62%] md:right-auto md:left-[calc(50%+6.25rem)] lg:left-[calc(50%+11.5rem)]"}`} style={at({ "--note": `note-${n}` })} data-note={n}>
      <div className="flex items-center gap-3 rounded-2xl bg-white py-3 pr-5 pl-3 text-left shadow-float xl:gap-4 xl:rounded-3xl xl:py-4 xl:pr-7 xl:pl-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-peach text-pikup xl:h-13 xl:w-13 xl:rounded-2xl">{icon}</span>
        <span className="text-sm leading-snug whitespace-nowrap xl:text-lg xl:leading-snug">
          <b className="block">{title}</b>
          <span className="text-slate">{text}</span>
        </span>
      </div>
    </div>
  );
}

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 xl:h-6 xl:w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

export function Hero() {
  return (
    <section className="wrap pt-10 text-center md:pt-16">
      <p className="rise font-bold text-slate">Food delivery in Ikole-Ekiti</p>
      <h1 className="mt-4 text-[clamp(2.7rem,12.4vw,7.5rem)] leading-[0.98]">
        <span className="roll">
          <span style={at({ "--i": 0 })}>Your stomach <RingingPhone /></span>
          {callers.map(([words, photo], i) => (
            <span key={words} aria-hidden="true" data-word={words} style={at({ "--i": i + 1 })}>
              <img src={photo} alt="" width={100} height={100} className="h-[0.8em] w-[0.8em] rounded-full object-cover" />
            </span>
          ))}
        </span>{" "}
        <span className="block">is calling. Pikup.</span>
      </h1>
      <p className="rise mx-auto mt-6 max-w-lg text-lg text-slate md:text-xl" style={at({ "--d": "0.1s" })}>
        Hot food from around Ikole, brought to your door. Your only job is to open it.
      </p>
      <div className="rise mt-8" style={at({ "--d": "0.16s" })}><StoreButtons center /></div>

      {/* One order, from craving to door. The phone changes screen as the messages arrive, one on each side.
          Hidden screens are a hair smaller and the block has no entrance movement, so browsers never count them as late main content. */}
      <div className="relative mt-12 h-[28rem] overflow-hidden rounded-stage bg-pikup md:mt-14 md:h-[36rem] lg:h-[40rem]">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden="true" className="ring-out absolute top-1/2 left-1/2 -mt-72 -ml-72 h-[36rem] w-[36rem] rounded-full border-[3px] border-white/70 opacity-0" style={at({ "--i": i })} />
        ))}
        <Plate food="jollof" className="absolute -bottom-24 -left-24 w-56 md:-bottom-28 md:-left-28 md:w-80 lg:-bottom-32 lg:-left-24 lg:w-[26rem]" />
        <Plate food="egusi" back className="absolute -top-24 -right-24 w-52 md:-top-28 md:-right-28 md:w-80 lg:-top-32 lg:-right-24 lg:w-[26rem]" />
        <div className="sink absolute inset-0 flex justify-center pt-12 md:pt-14">
          <div className="relative w-60 self-start md:w-72 lg:w-[21rem]">
            <Phone src="/app/home.webp" alt="The Pikup app, showing food spots nearby" eager />
            <Phone src="/app/meal.webp" alt="" className="screen-2 absolute inset-0 scale-[0.99]" />
            <Phone src="/app/track.webp" alt="" className="screen-3 absolute inset-0 scale-[0.99]" />
          </div>
        </div>
        <Note n={1} side="left" title="Order placed" text="Jollof, extra plantain" icon={icon("M5 12.5 10 17l9-10")} />
        <Note n={2} side="right" title="In the kitchen" text="Something smells good" icon={icon("M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM9 3v4M15 3v4")} />
        <Note n={3} side="left" title="Rider on the way" text="Find your slippers" icon={icon("M5 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M15 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M10 18h5l2-8h-4M5 10h5l3 8")} />
        <Note n={4} side="right" title="Open door" text={<>Your code is <b className="text-navy">5636</b></>} icon={icon("M6 21V4h12v17M3 21h18M14 12h.01")} />
      </div>
    </section>
  );
}
