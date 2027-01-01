import { towns } from "~/content/towns";

/** Each town is an order being tracked. */
export function Towns() {
  return (
    <ul className="mt-10 border-t border-line md:mt-14">
      {towns.map((town) => (
        <li key={town.name} className="grid items-center gap-x-6 gap-y-1 border-b border-line py-6 md:grid-cols-[1fr_1fr_1.5fr_10rem] md:py-8">
          <h3 className="text-4xl md:text-5xl">{town.name}</h3>
          <p className="font-bold">{town.school}</p>
          <p className="text-lg text-slate">{town.note}</p>
          <span className={`mt-3 flex items-center gap-2 justify-self-start rounded-full px-4 py-2 text-sm font-bold md:mt-0 md:justify-self-end ${town.live ? "bg-pikup" : "bg-white text-slate ring-1 ring-line"}`}>
            {town.live && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-navy motion-safe:animate-pulse" />}
            {town.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
