import CountUp from "@/components/ui/CountUp";
import { Logo } from "@/components/logo";
import { AquaButton } from "@/components/ui/aqua-button";

type Stat = { value: number; suffix: string; label: string };

const STATS: Stat[] = [
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 250, suffix: "+", label: "Pools Installed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 1000, suffix: "+", label: "Homeowners Served" },
];

export default function OurApproach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="py-20 text-neutral-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <img
            src="/projects/ocean-edge.png"
            alt="Resort pool lined with palm trees and white villas"
            className="aspect-[3/2] w-full rounded-2xl object-cover lg:aspect-auto lg:h-full lg:min-h-[420px]"
            loading="lazy"
          />

          <div className="flex flex-col justify-between gap-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 py-1 pl-2 pr-3 text-xs font-medium uppercase tracking-wide text-neutral-500">
                  <Logo className="size-3.5 text-pool" />
                  Our Approach
                </span>
                <h2
                  id="approach-heading"
                  className="mt-4 font-display text-4xl leading-[1.05] font-bold tracking-tight text-neutral-800 sm:text-5xl"
                >
                  Built Around
                  <br />
                  Your Vision
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-neutral-500">
                  Whether you&rsquo;re looking for a place to relax, entertain, exercise, or bring the family
                  together, we&rsquo;ll help you create a pool that fits the way you live.
                </p>

                         <AquaButton href="#quote" className="mt-9">
                                 Contact Us
                               </AquaButton>
              </div>
              <img
                src="/projects/ocean-edge.png"
                alt="Infinity pool with submerged steps overlooking the ocean"
                className="hidden aspect-square w-36 shrink-0 rounded-xl object-cover sm:block lg:w-44"
                loading="lazy"
              />
            </div>

            <p className="max-w-xl text-xl leading-relaxed text-neutral-500 sm:text-2xl">
              A well-designed pool should feel like it belongs in your home. Poolify handles every stage of the
              installation process, creating outdoor spaces that look exceptional, function beautifully, and are
              made to last.
            </p>
            
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-20 lg:flex lg:justify-between">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-3 text-sm text-neutral-500">{stat.label}</dt>
              <dd className="flex items-baseline gap-2 font-display text-4xl font-bold tracking-tight text-neutral-800 min-[360px]:text-5xl sm:text-6xl">
                <CountUp to={stat.value} separator=" " duration={2} delay={i * 0.12} mode="roll" replayOnHover />
                <span>{stat.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
