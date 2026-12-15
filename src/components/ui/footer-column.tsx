import type { ComponentType, SVGProps } from "react";
import { Clock, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/logo";

type IconProps = SVGProps<SVGSVGElement>;

// lucide-react v1 dropped brand icons, so these are inline.
const FacebookIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4z" />
  </svg>
);
const InstagramIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>
);
const XIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.18h1.7L7.4 4.73H5.58z" />
  </svg>
);

const data = {
  // Placeholders: replace with the real profile URLs and inbox.
  facebookLink: "#",
  instaLink: "#",
  xLink: "#",
  contact: {
    email: "hello@poolify.com",
    phone: { display: "(072) 123-4567", href: "tel:+27721234567" },
    hours: "Mon–Sat, 8am–5pm",
  },
  company: {
    name: "Poolify",
    description:
      "Beautiful, built-to-last pools designed around your property, lifestyle, and budget. From first sketch to first swim.",
  },
};

const socialLinks: { icon: ComponentType<IconProps>; label: string; href: string }[] = [
  { icon: FacebookIcon, label: "Facebook", href: data.facebookLink },
  { icon: InstagramIcon, label: "Instagram", href: data.instaLink },
  { icon: XIcon, label: "X (Twitter)", href: data.xLink },
];

const aboutLinks = [
  { text: "Our Approach", href: "#approach" },
  { text: "Our Values", href: "#values" },
  { text: "Our Process", href: "#process" },
  { text: "Testimonials", href: "#testimonials" },
];

const serviceLinks = [
  { text: "Resort & Commercial Pools", href: "#services" },
  { text: "Infinity Pools", href: "#services" },
  { text: "Garden Pools", href: "#services" },
  { text: "Rooftop Pools", href: "#services" },
];

const helpfulLinks = [
  { text: "Request a Quote", href: "#quote", hasIndicator: true },
  { text: "Our Projects", href: "#projects" },
  { text: "Back to Top", href: "#home" },
];

const contactInfo = [
  { icon: Phone, text: data.contact.phone.display, href: data.contact.phone.href },
  { icon: Mail, text: data.contact.email, href: `mailto:${data.contact.email}` },
  { icon: Clock, text: data.contact.hours },
];

const heading = "font-display text-lg font-bold text-neutral-800";
const link = "text-neutral-500 transition-colors hover:text-pool";

export default function Footer4Col() {
  return (
    // No fill or border of its own: the footer flows on from the page background.
    <div>
      <footer className="w-full text-neutral-800">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-6 lg:pt-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div>
              <a href="#home" className="flex items-center justify-center gap-2 text-pool sm:justify-start">
                <Logo className="size-8" />
                <span className="font-display text-2xl font-bold tracking-tight text-neutral-800">
                  {data.company.name}
                </span>
              </a>

              <p className="mx-auto mt-6 max-w-md text-center leading-relaxed text-neutral-500 sm:mx-0 sm:max-w-xs sm:text-left">
                {data.company.description}
              </p>

              <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <li key={label}>
                    <a href={href} className="text-pool transition hover:text-pool/80">
                      <span className="sr-only">{label}</span>
                      <Icon className="size-6" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2">
              <nav aria-label="About" className="text-center sm:text-left">
                <p className={heading}>About Us</p>
                <ul className="mt-8 space-y-4 text-sm">
                  {aboutLinks.map(({ text, href }) => (
                    <li key={text}>
                      <a className={link} href={href}>
                        {text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Services" className="text-center sm:text-left">
                <p className={heading}>Our Services</p>
                <ul className="mt-8 space-y-4 text-sm">
                  {serviceLinks.map(({ text, href }) => (
                    <li key={text}>
                      <a className={link} href={href}>
                        {text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Helpful links" className="text-center sm:text-left">
                <p className={heading}>Helpful Links</p>
                <ul className="mt-8 space-y-4 text-sm">
                  {helpfulLinks.map(({ text, href, hasIndicator }) => (
                    <li key={text}>
                      <a
                        href={href}
                        className={hasIndicator ? "group flex justify-center gap-1.5 sm:justify-start" : link}
                      >
                        <span className={hasIndicator ? link : undefined}>{text}</span>
                        {hasIndicator && (
                          <span className="relative flex size-2" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pool opacity-75 motion-reduce:animate-none" />
                            <span className="relative inline-flex size-2 rounded-full bg-pool" />
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="text-center sm:text-left">
                <p className={heading}>Contact Us</p>
                <ul className="mt-8 space-y-4 text-sm">
                  {contactInfo.map(({ icon: Icon, text, href }) => {
                    const content = (
                      <>
                        <Icon className="size-5 shrink-0 text-pool" aria-hidden="true" />
                        <span className="min-w-0 break-words">{text}</span>
                      </>
                    );
                    return (
                      <li key={text}>
                        {href ? (
                          <a href={href} className={`flex items-center justify-center gap-1.5 sm:justify-start ${link}`}>
                            {content}
                          </a>
                        ) : (
                          <p className="flex items-center justify-center gap-1.5 text-neutral-500 sm:justify-start">
                            {content}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-neutral-200 pt-6">
            <div className="text-center text-sm text-neutral-500 sm:flex sm:justify-between sm:text-left">
              <p>All rights reserved.</p>
              <p className="mt-4 sm:order-first sm:mt-0">
                &copy; {new Date().getFullYear()} {data.company.name}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
