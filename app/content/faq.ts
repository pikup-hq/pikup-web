import { facts } from "./facts.ts";

type Topic = "customers" | "vendors" | "riders";
export type Question = { q: string; a: string; topic: Topic; home?: boolean };

/** Each answer starts with one sentence that makes sense on its own, so it can be quoted. */
export const faq: Question[] = [
  { topic: "customers", home: true, q: "What is Pikup?", a: `${facts.summary} You order from food spots around town and a rider brings it to your door.` },
  { topic: "customers", home: true, q: "Where does Pikup deliver?", a: "Pikup delivers in Ikole-Ekiti, including the FUOYE Ikole campus. Oye, Ado and Ido are next." },
  { topic: "customers", home: true, q: "How do I get the app?", a: "Pikup is free on the App Store for iPhone and on Google Play for Android." },
  { topic: "customers", q: "How do I order?", a: "Open the Pikup app, choose a food spot, pick your meal and extras, then pay in the app. You can follow the order until it reaches you." },
  { topic: "customers", q: "What is the delivery code for?", a: "The delivery code proves your food reached you. Give it to your rider only when they hand over your order." },
  { topic: "customers", q: "Can I order groceries or market items?", a: "Pikup delivers food only for now. Market items are on our list, so one day you’ll price tomatoes lying down." },
  { topic: "customers", q: "Something is wrong with my order. What do I do?", a: `Message us on WhatsApp at ${facts.phoneDisplay} or use the Contact page, with your order number. A person will read it.` },
  { topic: "vendors", home: true, q: "How do I sell my food on Pikup?", a: "Fill the short form on the Vendors page. We’ll contact you to talk through your menu and set you up." },
  { topic: "vendors", q: "Do I need a shop to sell on Pikup?", a: "You can apply with or without a shop. Students who cook can apply too. Tell us what you sell and where you cook." },
  { topic: "vendors", q: "Do I need my own rider?", a: "You don’t need your own rider. You cook and pack the food, and a Pikup rider carries it to the customer." },
  { topic: "riders", q: "How do I become a Pikup rider?", a: "Fill the short form on the Riders page and tell us how you get around. We’ll contact you about the next steps." },
  { topic: "riders", q: "Where will I be delivering?", a: "Pikup riders deliver around Ikole-Ekiti for now, including the FUOYE Ikole campus." },
];

export const questionsFor = (where: "home" | Topic) =>
  faq.filter((item) => (where === "home" ? item.home : item.topic === where));
