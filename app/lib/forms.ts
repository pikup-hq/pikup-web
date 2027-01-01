/** The five forms. Field names, limits and choices match utils/siteForms.js in pikup-api, which has the final say. */
export type FormType = "contact" | "feedback" | "waitlist" | "vendor" | "rider";
export type Values = Record<string, string>;
export type Field = {
  name: string;
  label: string;
  /** What to say when it is empty. */
  missing: string;
  kind?: "text" | "email" | "tel" | "long" | "choice" | "rating";
  options?: readonly (readonly [value: string, label: string])[];
  suggestions?: readonly string[];
  hint?: string;
  optional?: boolean;
  autoComplete?: string;
};

const name: Field = { name: "name", label: "Your name", missing: "Enter your name", autoComplete: "name" };
const email: Field = { name: "email", label: "Email address", missing: "Enter your email address", kind: "email", autoComplete: "email" };
const phone: Field = { name: "phone", label: "Phone number", missing: "Enter your phone number", kind: "tel", autoComplete: "tel", hint: "We may call or message you on WhatsApp." };
const campus: Field = { name: "campus", label: "School or area", missing: "Enter your school or area", hint: "For example, FUOYE Ikole campus." };

export const forms: Record<FormType, { send: string; fields: Field[]; done: string }> = {
  contact: {
    send: "Send message",
    done: "We’ll reply to the email address you gave us.",
    fields: [
      name,
      email,
      {
        name: "topic", label: "What is it about?", missing: "Choose a topic", kind: "choice",
        options: [["order", "An order"], ["payment", "A payment or refund"], ["vendor", "Selling on Pikup"], ["rider", "Riding with Pikup"], ["partnership", "Press or partnership"], ["other", "Something else"]],
      },
      { name: "message", label: "Your message", missing: "Enter your message", kind: "long", hint: "If it’s about an order, add the order number. Never send a password or card details." },
    ],
  },
  feedback: {
    send: "Send feedback",
    done: "We read every one, including the painful ones.",
    fields: [
      {
        name: "rating", label: "How was Pikup?", missing: "Choose a rating", kind: "rating",
        options: [["1", "I suffered"], ["2", "Hmm"], ["3", "It’s okay"], ["4", "I’m full"], ["5", "I licked the plate"]],
      },
      { name: "message", label: "Tell us more", missing: "Tell us a little more", kind: "long" },
      { ...name, optional: true },
      { ...email, optional: true, hint: "Only if you want a reply." },
    ],
  },
  waitlist: {
    send: "Join the waitlist",
    done: "We’ll email you when Pikup gets to your campus.",
    fields: [
      email,
      {
        name: "campus", label: "Your school", missing: "Enter your school", hint: "Pick one or type your own.",
        suggestions: ["FUOYE, Oye campus", "FUOYE, Ido campus", "EKSU, Ado-Ekiti", "ABUAD, Ado-Ekiti", "Federal Polytechnic, Ado-Ekiti", "BOUESTI, Ikere-Ekiti"],
      },
      { name: "town", label: "Town", missing: "Enter your town" },
      { ...name, optional: true },
    ],
  },
  vendor: {
    send: "Apply to sell",
    done: "We’ll contact you about your menu and the next steps.",
    fields: [
      name,
      { name: "businessName", label: "Business name", missing: "Enter your business name", hint: "No name yet? Use what people call your food.", autoComplete: "organization" },
      phone,
      email,
      campus,
      { name: "sells", label: "What do you sell?", missing: "Tell us what you sell", kind: "long" },
    ],
  },
  rider: {
    send: "Apply to ride",
    done: "We’ll contact you about the next steps.",
    fields: [
      name,
      phone,
      email,
      campus,
      {
        name: "transport", label: "How do you get around?", missing: "Choose how you get around", kind: "choice",
        options: [["motorcycle", "Motorcycle"], ["bicycle", "Bicycle"], ["car", "Car"], ["on_foot", "On foot"], ["other", "Something else"]],
      },
    ],
  },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^(?:\+?234|0)0?[789]\d{9}$/;

/** The problem with one answer, or null. */
export function problemWith(field: Field, value = ""): string | null {
  const text = value.trim();
  if (!text) return field.optional ? null : field.missing;
  const max = field.kind === "long" ? 2000 : 120;
  if (text.length > max) return `Keep this under ${max.toLocaleString("en")} characters`;
  if (field.kind === "email" && !EMAIL.test(text)) return "Enter a valid email address";
  if (field.kind === "tel" && !PHONE.test(text.replace(/[\s().-]/g, ""))) return "Enter a Nigerian phone number, like 0808 123 4567";
  return null;
}

export function problemsWith(type: FormType, values: Values): Record<string, string> {
  const found = forms[type].fields.map((f) => [f.name, problemWith(f, values[f.name])] as const);
  return Object.fromEntries(found.filter((entry): entry is [string, string] => entry[1] !== null));
}
