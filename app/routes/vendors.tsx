import { Apply } from "~/components/ui/Apply";
import { PageHero, Points, Steps } from "~/components/ui/PageHero";
import { Questions } from "~/components/ui/Questions";
import { button } from "~/components/ui/button";
import { questionsFor } from "~/content/faq";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Sell Your Food on Pikup in Ikole-Ekiti",
    description: "Restaurants, food spots and student cooks in Ikole-Ekiti can sell on Pikup. You cook, a Pikup rider carries it. Apply with a short form.",
    path: "/vendors",
    jsonLd: [organizationLd, breadcrumbLd(["Vendors", "/vendors"])],
  });

export default function Vendors() {
  return (
    <>
      <PageHero eyebrow="Sell food on Pikup in Ikole-Ekiti" title="Your jollof deserves more witnesses." text="Put your menu in front of hungry students. You cook, we carry. Restaurants, food spots and student cooks can apply.">
        <a href="#apply" className={button("dark")}>Apply to sell</a>
      </PageHero>
      <div className="wrap mt-14 md:mt-20">
        <div className="grid h-72 grid-cols-3 gap-3 md:h-[28rem] md:gap-5">
          {["jollof", "efo", "puff"].map((food, i) => (
            <img key={food} src={`/food/${food}.webp`} alt="" width={480} height={570} className={`rise h-full w-full rounded-card object-cover ${i === 1 ? "translate-y-5" : ""}`} style={{ "--d": `${0.2 + i * 0.08}s` } as React.CSSProperties} />
          ))}
        </div>
      </div>

      <section className="wrap section-gap">
        <h2 className="title-section max-w-2xl">You have the sauce. We have the legs.</h2>
        <Points items={[
          { title: "More people see it.", text: "Your menu sits in the app that hungry students open when they want food." },
          { title: "No rider wahala.", text: "You cook and pack. A Pikup rider picks it up and takes it to the customer." },
          { title: "Your menu, your prices.", text: "Add meals and extras, mark what has finished, and open or close your shop from the Pikup Vendor app." },
        ]} />
      </section>

      <section className="wrap section-gap">
        <h2 className="title-section max-w-2xl">From pot to paid.</h2>
        <Steps items={[
          { title: "Apply", text: "Fill the form below. It asks who you are and what you cook." },
          { title: "Talk to us", text: "We contact you, go through your menu and set up your shop with you." },
          { title: "Start selling", text: "Orders reach your phone. You earn from each one and withdraw to your bank account." },
        ]} />
      </section>

      <Apply type="vendor" title="Show us what you’re cooking." text="It takes about two minutes. Applying doesn’t create an account; we do that together." />

      <section className="wrap section-gap grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <h2 className="title-section">Vendor questions.</h2>
        <Questions items={questionsFor("vendors")} />
      </section>
    </>
  );
}
