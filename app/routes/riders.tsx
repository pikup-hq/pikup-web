import { Apply } from "~/components/ui/Apply";
import { PageHero, Points, Steps } from "~/components/ui/PageHero";
import { Questions } from "~/components/ui/Questions";
import { button } from "~/components/ui/button";
import { questionsFor } from "~/content/faq";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Become a Delivery Rider in Ikole-Ekiti | Pikup",
    description: "Deliver food around Ikole-Ekiti with Pikup and earn for each delivery. Tell us how you get around and apply with a short form.",
    path: "/riders",
    jsonLd: [organizationLd, breadcrumbLd(["Riders", "/riders"])],
  });

const road = "M-20 250C150 250 130 110 320 110s190 150 380 150 190-190 360-190 120 60 220 60";

export default function Riders() {
  return (
    <>
      <PageHero eyebrow="Deliver with Pikup in Ikole-Ekiti" title="You already know every shortcut. Start charging for it." text="Carry food from local spots to people’s doors, and get paid for the roads you know.">
        <a href="#apply" className={button("dark")}>Apply to ride</a>
      </PageHero>
      <div className="wrap mt-14 md:mt-20">
        <div className="overflow-hidden rounded-stage bg-navy">
          <svg viewBox="0 0 1240 360" className="h-64 w-full md:h-96" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            <path d={road} stroke="#2c3050" strokeWidth="64" />
            <path d={road} stroke="#fe7622" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 22" />
            <circle cx="320" cy="110" r="22" fill="#fff" /><circle cx="320" cy="110" r="8" fill="#191c2f" />
            <circle cx="1060" cy="70" r="22" fill="#fff" /><circle cx="1060" cy="70" r="8" fill="#191c2f" />
            <g className="ride"><rect x="-26" y="-26" width="52" height="52" rx="16" fill="#fe7622" /><path d="M-13-13h26v5h-26zM-13-4h26v17h-26z" fill="#191c2f" /></g>
          </svg>
        </div>
      </div>

      <section className="wrap section-gap">
        <h2 className="title-section max-w-2xl">Your bike has been idle since morning.</h2>
        <Points items={[
          { title: "Paid per delivery.", text: "You earn for every order you deliver, and you can see it in your wallet." },
          { title: "Roads you know.", text: "Deliveries are around Ikole, including the FUOYE campus. No trips to Lagos." },
          { title: "Straight to your bank.", text: "Withdraw your earnings to your own bank account from the Pikup Rider app." },
        ]} />
      </section>

      <section className="wrap section-gap">
        <h2 className="title-section max-w-2xl">How to get moving.</h2>
        <Steps items={[
          { title: "Apply", text: "Tell us who you are and how you get around." },
          { title: "Talk to us", text: "We contact you, answer your questions and check your details." },
          { title: "Ride", text: "Pick up the food, follow the address and collect the customer’s code at the door." },
        ]} />
      </section>

      <Apply type="rider" title="Helmet on. Form first." text="It takes about a minute. Applying doesn’t create an account; we do that together." />

      <section className="wrap section-gap grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <h2 className="title-section">Rider questions.</h2>
        <Questions items={questionsFor("riders")} />
      </section>
    </>
  );
}
