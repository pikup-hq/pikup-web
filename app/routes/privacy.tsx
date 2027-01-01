import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { LegalPage } from "~/components/ui/LegalPage";
import { facts } from "~/content/facts";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Privacy Policy | Pikup",
    description: "What personal information Pikup collects in its apps and on its website, why, who sees it, how long we keep it and your rights.",
    path: "/privacy",
    jsonLd: [organizationLd, breadcrumbLd(["Privacy Policy", "/privacy"])],
  });

const Email = () => <a href={`mailto:${facts.email}`}>{facts.email}</a>;

const sections = [
  { id: "who", title: "Who we are", body: (
    <p>{facts.legalName} (“Pikup”, “we”) runs the Pikup apps and this website. We decide how your personal information is used, and we follow the Nigeria Data Protection Act 2023. For anything about your information, write to <Email />.</p>
  ) },
  { id: "collect", title: "What we collect", body: (
    <>
      <p><strong>When you have an account:</strong> your name, email address, phone number, password (stored scrambled, so we can’t read it), and a profile photo if you add one.</p>
      <p><strong>When you order:</strong> your delivery addresses, what you ordered, what you paid, and your messages to us about the order.</p>
      <p><strong>If you sell or ride:</strong> your business or vehicle details, your bank account name and number for payouts, and a record of your orders, deliveries and earnings.</p>
      <p><strong>From your phone:</strong> a code that lets us send you notifications. The customer app uses your location only if you allow it, to suggest addresses and show nearby food spots. You can type an address instead.</p>
      <p><strong>From this website:</strong> what you type into a form. We also count how many people scan a QR code or tap a store button. Those counts don’t identify you.</p>
      <p>We don’t receive or store your full card details. Paystack handles payments.</p>
    </>
  ) },
  { id: "why", title: "Why we use it", body: (
    <ul>
      <li><strong>To provide the service you asked for:</strong> running your account, getting your order cooked and delivered, taking payments, and paying vendors and riders.</li>
      <li><strong>To keep Pikup safe and working:</strong> preventing fraud and abuse, fixing problems and answering you.</li>
      <li><strong>Because the law requires it:</strong> such as keeping financial records.</li>
      <li><strong>Because you agreed:</strong> such as marketing email, or using your phone’s location. You can change your mind at any time.</li>
    </ul>
  ) },
  { id: "share", title: "Who sees it", body: (
    <>
      <p>We never sell your personal information. We share only what each of these needs:</p>
      <ul>
        <li><strong>The vendor</strong> sees your order and the details needed to prepare it.</li>
        <li><strong>The rider</strong> sees your name, phone number and delivery address.</li>
        <li><strong>You</strong> can see your rider’s name and phone number during a delivery.</li>
        <li><strong>Companies that run parts of Pikup for us,</strong> such as Paystack for payments, Amazon Web Services for hosting, Cloudinary for photos and Expo for notifications.</li>
        <li><strong>The authorities,</strong> when the law requires it.</li>
      </ul>
      <p>Some of these companies store information outside Nigeria. Where that happens, we rely on the safeguards the law allows.</p>
    </>
  ) },
  { id: "keep", title: "How long we keep it", body: (
    <ul>
      <li><strong>Your account:</strong> until you delete it. See <Link to="/delete-account">how to delete your account</Link>.</li>
      <li><strong>Order and payment records:</strong> for as long as we need them for accounting, disputes and the law, even after an account is deleted.</li>
      <li><strong>Website forms:</strong> 12 months after you send them, then they are deleted automatically.</li>
    </ul>
  ) },
  { id: "rights", title: "Your rights", body: (
    <>
      <p>You can ask us to show you the information we hold about you, correct it, delete it, limit how we use it, or give you a copy to take elsewhere. You can also object to how we use it, or withdraw a permission you gave.</p>
      <p>Write to <Email /> from the email address on your account. We may need to check that it’s really you. If you’re not happy with our answer, you can complain to the Nigeria Data Protection Commission.</p>
    </>
  ) },
  { id: "cookies", title: "Cookies", body: (
    <p>This website doesn’t set cookies or use advertising trackers.</p>
  ) },
  { id: "safety", title: "Keeping it safe", body: (
    <p>We use encrypted connections, limit which staff can see personal information, and keep payment keys off our apps and website. No system is perfect. If a breach puts you at risk, we’ll tell you and the regulator as the law requires.</p>
  ) },
  { id: "children", title: "Children", body: (
    <p>Pikup is for adults. If you’re under 18, use it only with the permission of a parent or guardian. If a child has given us information without that, tell us and we’ll delete it.</p>
  ) },
  { id: "changes", title: "Changes to this policy", body: (
    <p>If we change this policy we’ll update the date at the top. For an important change, we’ll also tell you in the app or by email.</p>
  ) },
];

export default function Privacy() {
  const navigate = useNavigate();
  // The old site kept the terms at /privacy#terms.
  useEffect(() => { if (location.hash === "#terms") navigate("/terms", { replace: true }); }, [navigate]);
  return <LegalPage title="Privacy Policy" updated="1 January 2027" intro="What we collect, why, who sees it, and what you can ask us to do. It covers the Pikup apps and this website." sections={sections} />;
}
