import { type CSSProperties, type ReactNode, useState } from "react";
import { Phone } from "~/components/ui/Phone";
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

function Note({ n, icon, title, text, className }: { n: number; icon: ReactNode; title: string; text: ReactNode; className: string }) {
  return (
    <div aria-hidden="true" className={`note absolute z-10 ${className}`} style={at({ "--note": `note-${n}` })}>
      <div className="drift flex items-center gap-3 rounded-2xl bg-white py-2.5 pr-4 pl-2.5 text-left shadow-float" style={at({ "--i": n })}>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-peach text-pikup">{icon}</span>
        <span className="text-sm leading-tight whitespace-nowrap">
          <b className="block">{title}</b>
          <span className="text-slate">{text}</span>
        </span>
      </div>
    </div>
  );
}

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

export function Hero() {
  const [paused, setPaused] = useState(false);
  return (
    <section data-paused={paused} className="wrap pt-12 text-center md:pt-20">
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

      <div className="rise relative mt-12 h-[27rem] overflow-hidden rounded-stage bg-pikup md:mt-16 md:h-[39rem]" style={at({ "--d": "0.24s" })}>
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden="true" className="ring-out absolute top-[22%] left-1/2 -ml-72 h-[36rem] w-[36rem] rounded-full border-[3px] border-white/70 opacity-0" style={at({ "--i": i })} />
        ))}
        <div className="sink absolute inset-0 flex justify-center pt-12 md:pt-16">
          <Phone src="/app/menu.webp" alt="" className="fan-left absolute top-32 left-[8%] hidden w-64 -rotate-6 lg:block" />
          <Phone src="/app/track.webp" alt="" className="fan-right absolute top-32 right-[8%] hidden w-64 rotate-6 lg:block" />
          <Phone src="/app/home.webp" alt="The Pikup app, showing food spots nearby" eager className="relative w-60 self-start md:w-80" />
        </div>
        <Note n={1} title="Order placed" text="Jollof, extra plantain" icon={icon("M5 12.5 10 17l9-10")} className="top-[30%] left-3 md:top-[20%] md:left-[22%]" />
        <Note n={2} title="In the kitchen" text="Something smells good" icon={icon("M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM9 3v4M15 3v4")} className="top-[46%] right-3 md:top-[50%] md:right-[17%]" />
        <Note n={3} title="Rider on the way" text="Find your slippers" icon={icon("M5 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M15 18a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0M10 18h5l2-8h-4M5 10h5l3 8")} className="top-[62%] left-3 md:top-[60%] md:left-[20%]" />
        <Note n={4} title="Open door" text={<>Your code is <b className="text-navy">5636</b></>} icon={icon("M6 21V4h12v17M3 21h18M14 12h.01")} className="top-[78%] right-3 md:top-[77%] md:right-[22%]" />
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play animation" : "Pause animation"}
          className="absolute top-4 right-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/90 motion-reduce:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d={paused ? "M7 4v16l13-8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} /></svg>
        </button>
      </div>
    </section>
  );
}
