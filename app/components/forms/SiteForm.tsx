import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router";
import { button } from "~/components/ui/button";
import { API_URL } from "~/lib/config";
import { type Field, type FormType, type Values, forms, problemsWith } from "~/lib/forms";

const box = "w-full rounded-2xl bg-white px-4 py-3.5 text-navy ring-1 ring-line transition-shadow placeholder:text-slate/70 hover:ring-slate/50 aria-invalid:ring-2 aria-invalid:ring-alarm";

const LOST = "That didn’t go through. Your message is still here, so try again.";

function Row({ id, field, error, children }: { id: string; field: Field; error?: string; children: ReactNode }) {
  const group = field.kind === "rating";
  const Label = group ? "legend" : "label";
  const Wrap = group ? "fieldset" : "div";
  return (
    <Wrap {...(group && { "aria-describedby": `${id}-note` })}>
      <Label {...(!group && { htmlFor: id })} className="mb-2 block font-bold">
        {field.label}
        {field.optional && <span className="font-medium text-slate"> (optional)</span>}
      </Label>
      {children}
      <p id={`${id}-note`} className={`mt-2 text-sm empty:hidden ${error ? "font-bold text-alarm" : "text-slate"}`}>{error ?? field.hint}</p>
    </Wrap>
  );
}

const never = () => () => {};

export function SiteForm({ type }: { type: FormType }) {
  const { fields, send, done } = forms[type];
  const base = useId();
  const id = (name: string) => `${base}-${name}`;
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"ready" | "sending" | "sent">("ready");
  const [problem, setProblem] = useState("");
  // The button waits for the page's script, so a quick tap can't send the form the wrong way.
  const live = useSyncExternalStore(never, () => true, () => false);

  useEffect(() => { if (state === "sent") thanks.current?.focus(); }, [state]);

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([field]) => field !== name)));
  };
  const show = (found: Record<string, string>) => {
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    setProblem("");
    const found = problemsWith(type, values);
    if (Object.keys(found).length) return show(found);

    const extra = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch(`${API_URL}/site/submissions/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, marketingConsent: extra.has("marketingConsent"), website: extra.get("website") }),
        signal: AbortSignal.timeout(20_000),
      });
      if (res.status === 201) return setState("sent");
      const body = await res.json().catch(() => ({}));
      setState("ready");
      if (res.status === 400 && fields.some((f) => f.name === body.field)) show({ [body.field]: body.error });
      else setProblem(res.status === 429 && body.error ? body.error : LOST);
    } catch {
      setState("ready");
      setProblem(LOST);
    }
  };

  if (state === "sent") {
    return (
      <div className="rounded-card bg-peach p-8 md:p-12">
        <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-pikup">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5 10 17l9-10" /></svg>
        </span>
        <h2 ref={thanks} tabIndex={-1} className="title-card mt-6 outline-none">Call ended. We heard you.</h2>
        <p className="mt-3 text-lg text-slate">{done}</p>
      </div>
    );
  }

  return (
    <form ref={form} method="post" onSubmit={submit} noValidate className="space-y-6 rounded-card bg-mist p-6 md:p-10">
      <noscript><p className="font-bold">This form needs JavaScript. You can also reach us on WhatsApp or by email, at the bottom of the page.</p></noscript>
      {fields.map((field) => {
        const common = {
          id: id(field.name),
          name: field.name,
          "aria-invalid": errors[field.name] ? true : undefined,
          "aria-describedby": `${id(field.name)}-note`,
          "aria-required": !field.optional,
        };
        const text = { ...common, value: values[field.name] ?? "", className: box, onChange: (e: { target: { value: string } }) => set(field.name, e.target.value) };
        return (
          <Row key={field.name} id={id(field.name)} field={field} error={errors[field.name]}>
            {field.kind === "long" ? (
              <textarea {...text} rows={5} />
            ) : field.kind === "choice" ? (
              <select {...text}>
                <option value="">Choose one</option>
                {field.options?.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            ) : field.kind === "rating" ? (
              <div className="grid grid-cols-5 gap-2">
                {field.options?.map(([value, label]) => (
                  <label key={value} className="flex flex-col items-center gap-1 rounded-2xl bg-white px-1 py-4 text-center ring-1 ring-line transition-colors has-checked:bg-pikup has-checked:ring-pikup has-focus-visible:ring-3 has-focus-visible:ring-navy">
                    <input type="radio" name={field.name} value={value} checked={values[field.name] === value} onChange={() => set(field.name, value)} className="sr-only" />
                    <span className="text-2xl font-black">{value}</span>
                    <span className="text-xs leading-tight">{label}</span>
                  </label>
                ))}
              </div>
            ) : (
              <>
                <input {...text} type={field.kind ?? "text"} autoComplete={field.autoComplete ?? "off"} list={field.suggestions && `${id(field.name)}-list`} />
                {field.suggestions && <datalist id={`${id(field.name)}-list`}>{field.suggestions.map((s) => <option key={s} value={s} />)}</datalist>}
              </>
            )}
          </Row>
        );
      })}

      {/* A trap for bots. People never see or reach it. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {fields.some((f) => f.name === "email") && (
        <label className="flex items-start gap-3 text-slate">
          <input type="checkbox" name="marketingConsent" className="mt-1 h-5 w-5 shrink-0 accent-navy" />
          Send me Pikup news and offers by email too.
        </label>
      )}

      <div role="alert">{problem && <p className="rounded-2xl bg-white p-4 font-bold text-alarm ring-1 ring-alarm/40">{problem}</p>}</div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={!live || state === "sending"} className={button("dark")}>
          {state === "sending" ? "Sending…" : problem ? "Try again" : send}
        </button>
        <p className="text-sm text-slate">We keep this for 12 months. <Link to="/privacy" className="underline">Privacy Policy</Link></p>
      </div>
    </form>
  );
}
