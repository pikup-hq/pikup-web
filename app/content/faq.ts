import { facts } from "./facts.ts";

export const faq = [
  { q: "What is Pikup?", a: `${facts.summary} You order from food spots around town and a rider brings it to your door.` },
  { q: "Where does Pikup deliver?", a: "Pikup delivers in Ikole-Ekiti, including the FUOYE Ikole campus. Oye, Ado and Ido are next." },
  { q: "How do I get the app?", a: "Pikup is free on the App Store for iPhone and on Google Play for Android." },
  { q: "How do I sell my food on Pikup?", a: `Send us a message on WhatsApp at ${facts.phoneDisplay} and we’ll talk you through it.` },
] as const;
