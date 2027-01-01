import { StoreButtons } from "~/components/ui/StoreButtons";
import { facts } from "~/content/facts";
import { storeFor } from "~/lib/device";
import { organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Get the Pikup App for iPhone and Android",
    description: "Download Pikup, the food delivery app for Ikole-Ekiti, on iPhone or Android.",
    path: "/get",
    noindex: true,
    jsonLd: [organizationLd],
  });

// Runs before the page draws, so phones go straight to their store.
const redirect = `(${storeFor.toString()})(navigator.userAgent)`;
const script = `var s=${redirect};if(s)location.replace(${JSON.stringify(facts.stores)}[s]);`;

export default function GetTheApp() {
  return (
    <section className="wrap grid items-center gap-12 py-16 md:grid-cols-2 md:py-28">
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div>
        <h1 className="text-5xl leading-none md:text-8xl">Point. Scan. Eat.</h1>
        <p className="mt-6 max-w-md text-xl text-slate">Scan the code with your phone’s camera, or pick your store.</p>
        <div className="mt-8"><StoreButtons /></div>
      </div>
      <div className="flex justify-center rounded-[2.5rem] bg-pikup p-10 md:p-16">
        <img src="/qr/get.svg" width={280} height={280} alt="QR code that opens the Pikup app page" className="rounded-card bg-white p-3" />
      </div>
    </section>
  );
}
