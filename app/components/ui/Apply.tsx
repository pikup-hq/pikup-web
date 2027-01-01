import type { FormType } from "~/lib/forms";
import { SiteForm } from "~/components/forms/SiteForm";

/** Heading on the left, form on the right. Used wherever someone writes to us. */
export function Apply({ type, title, text }: { type: FormType; title: string; text: string }) {
  return (
    <section id="apply" className="wrap section-gap grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16">
      <div className="h-fit md:sticky md:top-28">
        <h2 className="title-section">{title}</h2>
        <p className="mt-5 max-w-sm text-lg text-slate">{text}</p>
      </div>
      <div className="relative"><SiteForm type={type} /></div>
    </section>
  );
}
