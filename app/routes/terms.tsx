import { Link } from "react-router";
import { LegalPage } from "~/components/ui/LegalPage";
import { facts } from "~/content/facts";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Terms of Service | Pikup",
    description: "The rules for using Pikup as a customer, vendor or rider: accounts, orders, payments, acceptable use and responsibility.",
    path: "/terms",
    jsonLd: [organizationLd, breadcrumbLd(["Terms of Service", "/terms"])],
  });

const sections = [
  { id: "agreement", title: "Agreeing to these terms", body: (
    <p>These terms are between you and {facts.legalName} (“Pikup”, “we”). By creating an account or using Pikup, you agree to them and to our <Link to="/privacy">Privacy Policy</Link>. If you don’t agree, please don’t use Pikup.</p>
  ) },
  { id: "what", title: "What Pikup does", body: (
    <p>Pikup lets you order food from independent vendors and have it delivered by a rider. Vendors prepare and sell the food. Pikup takes the order and payment, and arranges the delivery.</p>
  ) },
  { id: "accounts", title: "Your account", body: (
    <ul>
      <li>Give accurate details and keep them up to date.</li>
      <li>Keep your password private. Tell us quickly if you think someone else has used your account.</li>
      <li>If you’re under 18, use Pikup only with the permission of a parent or guardian.</li>
      <li>You can <Link to="/delete-account">delete your account</Link> at any time.</li>
    </ul>
  ) },
  { id: "orders", title: "Orders and delivery", body: (
    <>
      <p>Check your order and address before you pay. An order is placed once your payment is confirmed. A vendor may be unable to accept an order, for example when something has sold out.</p>
      <p>Delivery times are estimates. Make sure someone can receive the order at the address you gave. Give the delivery code to the rider only when you have your order, because it confirms the delivery.</p>
      <p>If you have an allergy, ask the vendor before you order. Vendors are responsible for what is in their food and for preparing it safely.</p>
    </>
  ) },
  { id: "payments", title: "Prices and payment", body: (
    <p>The app shows the full price, with any fees, before you pay. Vendors set the prices of their food. Payments are processed by Paystack. If you have a problem with a payment or an order, <Link to="/contact">contact us</Link> with your order number.</p>
  ) },
  { id: "vendors", title: "If you sell on Pikup", body: (
    <ul>
      <li>Follow the food safety and business rules that apply to you.</li>
      <li>Describe your food honestly, with correct prices, and mark items that have finished.</li>
      <li>Prepare accepted orders with care and pack them for delivery.</li>
      <li>Give correct bank details for your payouts.</li>
    </ul>
  ) },
  { id: "riders", title: "If you ride with Pikup", body: (
    <ul>
      <li>Hold the licence, papers and insurance that the law requires for how you travel.</li>
      <li>Follow traffic laws, and never put speed before safety.</li>
      <li>Keep orders sealed, and treat customers and vendors with respect.</li>
      <li>Use a customer’s details only for that delivery.</li>
    </ul>
  ) },
  { id: "use", title: "What isn’t allowed", body: (
    <>
      <p>Don’t use Pikup to break the law, commit fraud, harass anyone, place fake orders, misuse discounts or referrals, or interfere with how the service works.</p>
      <p>We may limit, suspend or close an account that breaks these terms or puts people at risk. Where we can, we’ll tell you why.</p>
    </>
  ) },
  { id: "liability", title: "Responsibility", body: (
    <>
      <p>We work to keep Pikup running well, but we can’t promise it will always be available or free of errors. As far as the law allows, we aren’t responsible for losses we couldn’t reasonably have expected, or that were caused by something outside our control.</p>
      <p>Nothing in these terms removes rights that the law gives you as a consumer, or responsibility that the law says we can’t limit.</p>
    </>
  ) },
  { id: "changes", title: "Changes to these terms", body: (
    <p>We may update these terms as Pikup grows. We’ll change the date at the top, and tell you in the app or by email about important changes before they apply.</p>
  ) },
  { id: "law", title: "The law that applies", body: (
    <p>These terms follow the laws of the Federal Republic of Nigeria. If something goes wrong, please contact us first so we can try to settle it. You can still use the courts or a consumer protection body.</p>
  ) },
  { id: "contact", title: "Contact", body: (
    <p>{facts.legalName}, <span lang="yo">{facts.address}</span>. Email <a href={`mailto:${facts.email}`}>{facts.email}</a> or call {facts.phoneDisplay}.</p>
  ) },
];

export default function Terms() {
  return <LegalPage title="Terms of Service" updated="1 January 2027" intro="The rules for using Pikup as a customer, vendor or rider, in plain language." sections={sections} />;
}
