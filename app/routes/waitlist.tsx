import { SiteForm } from "~/components/forms/SiteForm";
import { PageHero } from "~/components/ui/PageHero";
import { Towns } from "~/components/ui/Towns";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Campus Waitlist: Bring Pikup Food Delivery to Your School",
    description: "Pikup is live in Ikole-Ekiti, with Oye, Ado and Ido next. Tell us your school and we’ll email you when food delivery reaches your campus.",
    path: "/waitlist",
    jsonLd: [organizationLd, breadcrumbLd(["Campus waitlist", "/waitlist"])],
  });

export default function Waitlist() {
  return (
    <>
      <div className="wrap grid items-start gap-12 md:grid-cols-2 md:gap-8">
        <div className="-mx-5"><PageHero eyebrow="Campus waitlist" title="We’re not in your school yet? Snitch on it." text="Tell us where you school. We’ll email you when Pikup starts delivering there." /></div>
        <div className="relative md:pt-20"><SiteForm type="waitlist" /></div>
      </div>
      <section className="wrap section-gap">
        <h2 className="title-section">Where we are.</h2>
        <Towns />
      </section>
    </>
  );
}
