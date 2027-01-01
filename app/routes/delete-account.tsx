import { Link } from "react-router";
import { LegalPage } from "~/components/ui/LegalPage";
import { facts } from "~/content/facts";
import { breadcrumbLd, organizationLd, pageMeta } from "~/lib/seo";

export const meta = () =>
  pageMeta({
    title: "Delete Your Pikup Account",
    description: "How to delete your Pikup account in the app or by email, what is deleted and what we have to keep.",
    path: "/delete-account",
    jsonLd: [organizationLd, breadcrumbLd(["Delete your account", "/delete-account"])],
  });

const request = `mailto:${facts.email}?subject=${encodeURIComponent("Delete my Pikup account")}`;

const sections = [
  { id: "app", title: "Delete it in the app", body: (
    <>
      <ol>
        <li>Open the Pikup app and log in.</li>
        <li>Go to <strong>Profile</strong>.</li>
        <li>Tap <strong>Delete account</strong>.</li>
        <li>Enter your password and confirm.</li>
      </ol>
      <p>Your account is deleted straight away. This can’t be undone.</p>
    </>
  ) },
  { id: "email", title: "Or ask us to do it", body: (
    <p>If you can’t log in, or you have a vendor or rider account, <a href={request}>email us</a> from the address on your account with the subject “Delete my Pikup account”. We may ask a question to check that it’s really you. Withdraw any money in your wallet first.</p>
  ) },
  { id: "deleted", title: "What is deleted", body: (
    <ul>
      <li>Your name, email address, phone number, password and profile photo link</li>
      <li>Your saved addresses and favourite vendors</li>
      <li>Your vendor or rider profile, if you have one</li>
      <li>Your wallet balance and saved bank details</li>
    </ul>
  ) },
  { id: "kept", title: "What we keep", body: (
    <>
      <p>We keep records of past orders and payments, including the delivery address on each order, for accounting, disputes and the law. They are no longer linked to a working account.</p>
      <p>The <Link to="/privacy">Privacy Policy</Link> explains how we handle them. You can also ask us about them by email.</p>
    </>
  ) },
];

export default function DeleteAccount() {
  return <LegalPage title="Delete your account" updated="1 January 2027" intro="You can delete your Pikup account at any time. Here is how, and what happens to your information." sections={sections} />;
}
