import { SiteForm } from "~/components/forms/SiteForm";
import { PageHero } from "~/components/ui/PageHero";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Give Pikup Feedback",
    description: "Tell Pikup how your food delivery went, good or bad. It takes a minute and you don’t have to give your name.",
    path: "/feedback",
    jsonLd: [organizationLd, breadcrumbLd(["Feedback", "/feedback"])],
  });

export default function Feedback() {
  return (
    <div className="wrap grid items-start gap-12 md:grid-cols-2 md:gap-8">
      <div className="-mx-5"><PageHero eyebrow="Feedback" title="Leave us a voicemail. We’ll cry, then we’ll fix it." text="Tell us what was good and what wasn’t. You don’t have to give your name." /></div>
      <div className="relative md:pt-20"><SiteForm type="feedback" /></div>
    </div>
  );
}
