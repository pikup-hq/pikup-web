import { Link } from "react-router";
import { Phone } from "~/components/ui/Phone";
import { PageHero, Steps } from "~/components/ui/PageHero";
import { Questions } from "~/components/ui/Questions";
import { StoreButtons } from "~/components/ui/StoreButtons";
import { button } from "~/components/ui/button";
import { SITE_URL, facts } from "~/content/facts";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Food Delivery in Ikole-Ekiti | Order on Pikup",
    description: "Order food in Ikole-Ekiti on Pikup, including the FUOYE Ikole campus. See local food spots, pay in the app and follow your order to your door.",
    path: "/food-delivery/ikole-ekiti",
    jsonLd: [
      organizationLd,
      breadcrumbLd(["Food delivery in Ikole-Ekiti", "/food-delivery/ikole-ekiti"]),
      {
        "@type": "Service",
        name: "Food delivery in Ikole-Ekiti",
        serviceType: "Food delivery",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "City", name: "Ikole-Ekiti", containedInPlace: { "@type": "State", name: "Ekiti State, Nigeria" } },
      },
    ],
  });

const questions = [
  { q: "Can I get food delivered to FUOYE Ikole campus?", a: "Yes, Pikup delivers to the FUOYE Ikole campus. Add your hostel or building as the address, with a landmark that helps the rider." },
  { q: "Do you deliver to homes in Ikole town?", a: "Yes, Pikup is for residents as well as students. Enter your address in the app and it shows the food spots you can order from." },
  { q: "How do I pay for food in Ikole?", a: "You pay in the Pikup app when you order. Payments are handled by Paystack." },
  { q: "Do you deliver in Oye, Ado or Ido?", a: "Not yet. Oye, Ado and Ido are next. Join the campus waitlist and we’ll email you when we arrive." },
];

export default function Ikole() {
  return (
    <>
      <PageHero eyebrow="Ikole-Ekiti" title="Food delivery in Ikole. Yes, this Ikole." text="Pikup delivers food in Ikole-Ekiti, including the FUOYE Ikole campus. Order from local food spots in the app and a rider brings it to your door.">
        <StoreButtons />
      </PageHero>

      <div className="wrap mt-14 md:mt-20">
        <div className="relative flex h-96 justify-center gap-10 overflow-hidden rounded-stage bg-pikup pt-12 md:h-[32rem]">
          <Phone src="/app/home.webp" alt="Food spots in the Pikup app" eager className="w-60 self-start md:w-72" />
          <Phone src="/app/menu.webp" alt="A food spot’s menu in the Pikup app" className="mt-16 hidden w-72 self-start md:block" />
        </div>
      </div>

      <section className="wrap section-gap">
        <h2 className="title-section max-w-2xl">How to order food in Ikole.</h2>
        <Steps items={[
          { title: "Get the app", text: "Pikup is free on iPhone and Android. Create an account with your email and phone number." },
          { title: "Add your address", text: "Your hostel, lodge, shop or house in Ikole. Add a landmark so the rider doesn’t become a tourist." },
          { title: "Choose and pay", text: "Pick a food spot, add your meal and extras, and pay in the app." },
          { title: "Open the door", text: "Follow the order live. When the rider arrives, give them your delivery code." },
        ]} />
      </section>

      <section className="wrap section-gap grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <h2 className="title-section">Ikole questions.</h2>
        <Questions items={questions} />
      </section>

      <section className="wrap section-gap grid gap-5 md:grid-cols-2">
        <div className="reveal flex flex-col items-start rounded-card bg-peach p-8 md:p-10">
          <h2 className="title-card">You cook in Ikole?</h2>
          <p className="mt-3 mb-7 text-lg text-slate">Put your menu on Pikup and let us carry the food.</p>
          <Link to="/vendors" className={button("dark", "mt-auto")}>Start selling</Link>
        </div>
        <div className="reveal flex flex-col items-start rounded-card bg-mist p-8 md:p-10">
          <h2 className="title-card">Need a person?</h2>
          <p className="mt-3 mb-7 text-lg text-slate">Our office is in Ikole too: <span lang="yo">{facts.address}</span>.</p>
          <Link to="/contact" className={button("dark", "mt-auto")}>Contact us</Link>
        </div>
      </section>
    </>
  );
}
