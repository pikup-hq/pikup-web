import { button } from "./button";

/** Shown when something from the API can't be fetched. Never shown as if there were nothing to see. */
export function LoadFailed({ what }: { what: string }) {
  return (
    <section role="alert" className="wrap flex min-h-[60svh] flex-col items-center justify-center py-20 text-center">
      <h1 className="title-section max-w-2xl">{what} didn’t load.</h1>
      <p className="mt-5 text-lg text-slate">Check your connection, then try again.</p>
      <button type="button" onClick={() => location.reload()} className={button("dark", "mt-8")}>Try again</button>
    </section>
  );
}
