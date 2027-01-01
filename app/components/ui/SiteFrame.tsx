import { type ReactNode, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { facts } from "~/content/facts";
import { button } from "./button";

const menu = [["About", "/about"], ["Vendors", "/vendors"], ["Riders", "/riders"], ["Blog", "/blog"]] as const;

const footer = [
  { title: "Eat", links: [["Get the app", "/get"], ["Delivery in Ikole", "/food-delivery/ikole-ekiti"], ["Bring Pikup to my campus", "/waitlist"], ["FAQ", "/faq"]] },
  { title: "Earn", links: [["Sell your food", "/vendors"], ["Ride with us", "/riders"], ["Careers", "/careers"]] },
  { title: "Pikup", links: [["About", "/about"], ["Blog", "/blog"], ["Contact", "/contact"], ["Feedback", "/feedback"]] },
] as const;

const legal = [["Terms", "/terms"], ["Privacy", "/privacy"], ["Delete your account", "/delete-account"]] as const;
const quiet = "text-slate transition-colors hover:text-navy";

/** "/get" has to load fresh, so phones can be sent straight to their store. */
const GetLink = ({ className, children }: { className: string; children: ReactNode }) => (
  <Link to="/get" reloadDocument className={className}>{children}</Link>
);

export function SiteFrame({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname; // Moving to another page closes the menu.

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-navy px-5 py-2.5 font-bold text-white focus:translate-y-0">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg">
        <div className="wrap flex h-18 items-center justify-between">
          <Link to="/" aria-label="Pikup home"><img src="/brand/logo.svg" alt="" width={104} height={28} /></Link>
          <nav aria-label="Main" className="hidden gap-9 md:flex">
            {menu.map(([label, to]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `font-medium ${isActive ? "text-navy" : quiet}`}>{label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <GetLink className={button("brand", "px-5! py-2.5!")}>Get the app</GetLink>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpenOn(open ? null : pathname)}
              className="grid h-11 w-11 place-items-center rounded-full bg-mist md:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
              </svg>
            </button>
          </div>
        </div>
        <nav id="menu" aria-label="Menu" hidden={!open} className="wrap absolute inset-x-0 top-18 h-[calc(100dvh-4.5rem)] bg-white pt-4 md:hidden">
          {[["Home", "/"], ...menu, ["Contact", "/contact"]].map(([label, to]) => (
            <Link key={to} to={to} onClick={() => setOpenOn(null)} className="block border-b border-line py-5 text-3xl font-black tracking-display">{label}</Link>
          ))}
        </nav>
      </header>

      <main id="main">{children}</main>

      <footer className="mt-24 border-t border-line pt-16 pb-10 md:mt-36">
        <div className="wrap grid grid-cols-2 gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <img src="/brand/logo.svg" alt="Pikup" width={104} height={28} />
            <p className="mt-5 max-w-60 text-2xl leading-tight font-black tracking-display">You’ve reached the bottom. Go and eat.</p>
            <address className="mt-6 space-y-2 not-italic">
              <a className={`block ${quiet}`} href={`mailto:${facts.email}`}>{facts.email}</a>
              <a className={`block ${quiet}`} href={`https://wa.me/${facts.phone.slice(1)}`}>WhatsApp {facts.phoneDisplay}</a>
              <span lang="yo" className="block max-w-60 text-slate">{facts.address}</span>
            </address>
          </div>
          {footer.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="font-bold">{group.title}</p>
              <ul className="mt-4 space-y-3">
                {group.links.map(([label, to]) => (
                  <li key={to}>{to === "/get" ? <GetLink className={quiet}>{label}</GetLink> : <Link to={to} className={quiet}>{label}</Link>}</li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="wrap mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-sm text-slate">
          <p>© {facts.legalName}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map(([label, to]) => <li key={to}><Link to={to} className={quiet}>{label}</Link></li>)}
            <li><a className={quiet} href={facts.social.x}>X</a></li>
            <li><a className={quiet} href={facts.social.instagram}>Instagram</a></li>
            <li><a className={quiet} href={facts.social.linkedin}>LinkedIn</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
