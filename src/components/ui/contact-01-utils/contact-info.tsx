import type { ComponentType, SVGProps } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";

type Detail = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  href?: string;
};

// Email and hours are placeholders: replace with the real details.
const DETAILS: Detail[] = [
  { icon: Phone, label: "Call us", value: "(072) 123-4567", href: "tel:+27721234567" },
  { icon: Mail, label: "Email us", value: "hello@poolify.com", href: "mailto:hello@poolify.com" },
  { icon: Clock, label: "Working hours", value: "Mon–Sat, 8am–5pm" },
  { icon: MapPin, label: "Site visits", value: "Free on-site consultation and quote" },
];

export default function ContactInfo() {
  return (
    <div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 py-1 pl-2 pr-3 text-xs font-medium uppercase tracking-wide text-neutral-500">
        <Logo className="size-3.5 text-pool" />
        Contact Us
      </span>
      <h2
        id="contact-heading"
        className="mt-4 font-display text-4xl font-bold tracking-tight text-neutral-800 sm:text-5xl"
      >
        Let&rsquo;s Plan Your Pool
      </h2>
      <p className="mt-4 max-w-md text-base text-neutral-500 sm:text-lg">
        Tell us a little about your space and what you have in mind. We&rsquo;ll get back to you within
        one business day to book a free site visit.
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {DETAILS.map(({ icon: Icon, label, value, href }) => {
          const body = (
            <>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-pool/10 text-pool">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-wide text-neutral-400">{label}</span>
                <span className="mt-0.5 block break-words font-medium text-neutral-800">{value}</span>
              </span>
            </>
          );
          return (
            <li key={label}>
              {href ? (
                <a href={href} className="group flex items-start gap-3 [&>span:last-child>span:last-child]:transition-colors hover:[&>span:last-child>span:last-child]:text-pool">
                  {body}
                </a>
              ) : (
                <div className="flex items-start gap-3">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
