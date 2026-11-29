import { Logo } from "@/components/logo";
import { GoogleRating } from "@/components/ui/google-rating";
import { WaterRipple } from "@/components/ui/water-ripple";

const NAV_LINKS = ["Home", "About Us", "Services", "Projects", "Blogs"];

export default function Hero() {
  return (
    <section className="relative min-h-dvh w-full overflow-hidden pb-[28vh] sm:pb-0">
      <WaterRipple text="POOLIFY" backgroundColor="#0077BE" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#" className="flex items-center gap-2" aria-label="Poolify home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-semibold uppercase tracking-wide transition hover:text-white/70"
            >
              {link}
            </a>
          ))}
          <button className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wide transition hover:text-white/70">
            More Pages
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </nav>

        <a
          href="tel:+15550194827"
          className="flex items-center gap-3 rounded-full bg-white/15 py-1.5 pl-1.5 pr-1.5 text-sm font-semibold uppercase ring-1 ring-white/20 backdrop-blur-md transition hover:bg-white/25 sm:pr-5"
        >
          <span className="grid size-9 place-items-center rounded-full bg-white text-navy">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
            </svg>
          </span>
          <span className="hidden sm:inline">Call (555) 019-4827</span>
        </a>
      </header>

      <section className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-[6vh] text-center sm:pt-[9vh]">
        <GoogleRating rating={4.9} reviewCount="500+" />

        <h1 className="mt-7 font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
          A Pool You’ll Be Proud to Come Home To
        </h1>

        <p className="mt-6 max-w-2xl text-base text-white/85 sm:text-lg">
          From initial design to final installation, Poolify creates beautiful, built-to-last pools
          designed around your property, lifestyle, and budget.
        </p>

        <a
          href="#quote"
          className="group mt-9 flex items-center gap-6 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-sm font-semibold uppercase text-navy shadow-lg shadow-black/10 transition hover:shadow-xl"
        >
          Request a Quote
          <span className="grid size-10 place-items-center rounded-full bg-navy text-white transition group-hover:rotate-45">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </span>
        </a>
      </section>
    </section>
  );
}
