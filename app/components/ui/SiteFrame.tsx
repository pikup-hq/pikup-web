import type { ReactNode } from "react";
import { Link } from "react-router";
import { facts } from "~/content/facts";

const menu = [
  ["How it works", "/#how"],
  ["Vendors", "/#vendors"],
  ["Riders", "/#riders"],
  ["Where we are", "/#towns"],
  ["FAQ", "/#faq"],
] as const;

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-xl bg-navy px-4 py-2 font-bold text-white focus:translate-y-0">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-lg">
        <div className="wrap flex h-18 items-center justify-between">
          <Link to="/" aria-label="Pikup home">
            <img src="/brand/logo.svg" alt="" width={104} height={28} />
          </Link>
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {menu.map(([label, href]) => (
              <Link key={href} to={href} className="font-medium text-slate hover:text-navy">{label}</Link>
            ))}
          </nav>
          <Link to="/get" reloadDocument className="rounded-xl bg-pikup px-5 py-2.5 font-bold">Get the app</Link>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="border-t border-line py-12">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_auto_auto] md:gap-20">
          <div>
            <img src="/brand/logo.svg" alt="Pikup" width={104} height={28} />
            <p className="mt-4 text-slate">You’ve reached the bottom. Go and eat.</p>
          </div>
          <address className="leading-loose not-italic">
            <p className="font-bold">Talk to us</p>
            <a className="block text-slate hover:text-navy" href={`mailto:${facts.email}`}>{facts.email}</a>
            <a className="block text-slate hover:text-navy" href={`https://wa.me/${facts.phone.slice(1)}`}>WhatsApp {facts.phoneDisplay}</a>
            <span className="block text-slate">{facts.address}</span>
          </address>
          <div className="leading-loose">
            <p className="font-bold">Follow</p>
            <a className="block text-slate hover:text-navy" href={facts.social.x}>X</a>
            <a className="block text-slate hover:text-navy" href={facts.social.instagram}>Instagram</a>
          </div>
        </div>
        <p className="wrap mt-10 text-sm text-slate">© {facts.legalName}</p>
      </footer>
    </>
  );
}
