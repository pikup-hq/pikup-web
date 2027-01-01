import { Apply } from "~/components/ui/Apply";
import { PageHero } from "~/components/ui/PageHero";
import { facts } from "~/content/facts";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Contact Pikup: WhatsApp, Phone, Email and Address",
    description: `Reach Pikup on WhatsApp or by phone at ${facts.phoneDisplay}, by email at ${facts.email}, or with the contact form.`,
    path: "/contact",
    jsonLd: [organizationLd, breadcrumbLd(["Contact", "/contact"])],
  });

const ways = [
  { title: "WhatsApp", value: facts.phoneDisplay, href: `https://wa.me/${facts.phone.slice(1)}` },
  { title: "Call", value: facts.phoneDisplay, href: `tel:${facts.phone}` },
  { title: "Email", value: facts.email, href: `mailto:${facts.email}` },
];

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us. We pick up." text="Something wrong with an order, or just curious? Reach us any of these ways, and a person will read it." />
      <section aria-label="Ways to reach us" className="wrap mt-12 grid gap-5 md:grid-cols-3">
        {ways.map((way) => (
          <a key={way.title} href={way.href} className="rounded-card bg-mist p-7 transition-colors hover:bg-peach">
            <span className="font-bold text-slate">{way.title}</span>
            <span className="mt-2 block text-xl font-bold break-words">{way.value}</span>
          </a>
        ))}
        <p className="rounded-card bg-mist p-7 md:col-span-3">
          <span className="font-bold text-slate">Office</span>
          <span lang="yo" className="mt-2 block text-xl font-bold">{facts.legalName}, {facts.address}</span>
        </p>
      </section>
      <Apply type="contact" title="Or write it down." text="Send a message and we’ll reply by email." />
    </>
  );
}
