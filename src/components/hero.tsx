import { Logo } from "@/components/logo";
import { AquaButton } from "@/components/ui/aqua-button";
import { GoogleRating } from "@/components/ui/google-rating";
import { WaterRipple } from "@/components/ui/water-ripple";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-dvh bg-pool w-full overflow-hidden pb-[28vh] sm:pb-0">
      <WaterRipple text="POOLIFY" backgroundColor="#0077BE" />

      {/* SectionNav is pinned at the top: beside these on lg, above them on smaller screens. */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 pt-24 pb-6 lg:px-10 lg:pt-6">
        <a href="#" className="flex items-center gap-2" aria-label="Poolify home">
          <Logo />
        </a>

        <AquaButton href="tel:+27721234567" size="sm" aria-label="Call (072) 123 4567">
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
          </svg>
          <span className="hidden sm:inline">Call (072) 123 4567</span>
        </AquaButton>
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

        <AquaButton href="#quote" className="mt-9">
          Request a Quote
        </AquaButton>
      </section>
    </section>
  );
}
