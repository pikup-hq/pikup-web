import { Link } from "react-router";
import { button } from "./button";

/** Shown for unknown addresses, and with a plain message when a page breaks. */
export function MissedCall({ broken = false }: { broken?: boolean }) {
  return (
    <section className="wrap flex min-h-[70svh] flex-col items-center justify-center py-20 text-center">
      <h1 className="title-section max-w-2xl">
        {broken ? "Something broke on our side." : "Missed call. This page isn’t picking up."}
      </h1>
      <p className="mt-5 text-lg text-slate">
        {broken ? "Reload the page to try again." : "The address is wrong, or the page has moved."}
      </p>
      <Link to="/" reloadDocument={broken} className={button("dark", "mt-8")}>
        Back to the food
      </Link>
    </section>
  );
}
