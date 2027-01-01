import { StoreButtons } from "~/components/ui/StoreButtons";
import { facts } from "~/content/facts";
import { API_URL } from "~/lib/config";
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

// Runs before the page draws, so phones go straight to their store. It first counts the visit, unless it
// came from a button on this site. "?from=ikole-gate" names the poster.
const script = `(function(){var s=(${storeFor.toString()})(navigator.userAgent);
try{if(document.referrer.indexOf(location.origin)!==0){var f=new URLSearchParams(location.search).get("from")||"direct";
navigator.sendBeacon(${JSON.stringify(`${API_URL}/site/events`)}+"?event=qr_visit&source="+encodeURIComponent(f)+(s?"&store="+s:""))}}catch(e){}
if(s)location.replace(${JSON.stringify(facts.stores)}[s])})()`;

export default function GetTheApp() {
  return (
    <section className="wrap grid items-center gap-12 py-16 md:grid-cols-2 md:py-28">
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div>
        <h1 className="title-page">Point. Scan. Eat.</h1>
        <p className="mt-6 max-w-md text-xl text-slate">Scan the code with your phone’s camera, or pick your store.</p>
        <div className="mt-8"><StoreButtons /></div>
      </div>
      <div className="flex justify-center rounded-stage bg-pikup p-10 md:p-16">
        <img src="/qr/get.svg" width={280} height={280} alt="QR code that opens the Pikup app page" className="rounded-card bg-white p-3" />
      </div>
    </section>
  );
}
