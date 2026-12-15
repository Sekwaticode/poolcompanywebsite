import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

/**
 * Submits to Netlify Forms. Netlify only registers forms it finds in static HTML at deploy time, so
 * index.html carries a hidden copy of this form with the same name and field names: keep them in sync.
 */
const FORM_NAME = "quote";

const POOL_TYPES = [
  "New pool build",
  "Pool renovation",
  "Resort or commercial pool",
  "Not sure yet",
];

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1.5 block w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-800 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-pool focus:ring-4 focus:ring-pool/15";
const labelClass = "text-sm font-medium text-neutral-700";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const body = new URLSearchParams(
        Array.from(new FormData(form), ([key, value]) => [key, String(value)]),
      );
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(`Form submit failed: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center rounded-3xl border border-neutral-200 bg-white p-10 text-center shadow-xl shadow-navy/5"
      >
        <CheckCircle2 className="size-12 text-pool" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-bold text-neutral-800">Thanks, we&rsquo;ve got it!</h3>
        <p className="mt-2 text-sm text-neutral-500">
          We&rsquo;ll be in touch within one business day to arrange your free site visit.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-pool hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      name={FORM_NAME}
      method="POST"
      data-netlify="true"
      netlify-honeypot="company"
      onSubmit={onSubmit}
      className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl shadow-navy/5 sm:p-8"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      {/* Spam trap: hidden from people, filled in by bots. */}
      <p className="hidden">
        <label>
          Leave this empty: <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <h3 className="font-display text-2xl font-bold text-neutral-800">Request a Quote</h3>
      <p className="mt-1 text-sm text-neutral-500">Free, with no obligation.</p>

      <div className="mt-6 grid gap-5">
        <label className={labelClass}>
          Full name
          <input name="name" required autoComplete="name" placeholder="Jane Smith" className={field} />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>
            Email
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="jane@example.com"
              className={field}
            />
          </label>
          <label className={labelClass}>
            Phone
            <input name="phone" type="tel" autoComplete="tel" placeholder="Optional" className={field} />
          </label>
        </div>

        <label className={labelClass}>
          What are you looking for?
          <select name="project" defaultValue={POOL_TYPES[0]} className={field}>
            {POOL_TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Tell us about your project
          <textarea
            name="message"
            rows={4}
            placeholder="Yard size, style ideas, timeline…"
            className={`${field} resize-y`}
          />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          Something went wrong sending your request. Please try again, or call us on (072) 123 4567.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-pool px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-pool/25 transition hover:bg-pool/90 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {status === "sending" ? "Sending…" : "Send Request"}
      </button>
    </form>
  );
}
