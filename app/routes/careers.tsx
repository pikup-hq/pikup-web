import { Link } from "react-router";
import { PageHero } from "~/components/ui/PageHero";
import { button } from "~/components/ui/button";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Careers at Pikup in Ikole-Ekiti",
    description: "Pikup has no open roles right now. You can still earn with us as a vendor or a delivery rider in Ikole-Ekiti.",
    path: "/careers",
    jsonLd: [organizationLd, breadcrumbLd(["Careers", "/careers"])],
  });

export default function Careers() {
  return (
    <PageHero eyebrow="Careers" title="No open roles. The office fridge is empty too." text="We’re not hiring right now. When that changes, the roles will be on this page. You can still earn with Pikup by selling food or delivering it.">
      <div className="flex flex-wrap gap-3">
        <Link to="/vendors" className={button("dark")}>Sell your food</Link>
        <Link to="/riders" className={button("light")}>Ride with us</Link>
      </div>
    </PageHero>
  );
}
