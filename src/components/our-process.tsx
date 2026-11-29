import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

type Step = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

const STEPS: Step[] = [
  {
    title: "We Design Around You",
    description:
      "We visit your property, learn how you want to use the space, and create a pool design that fits your yard, style, and budget.",
    image: "/process/design.jpg",
    alt: "Rectangular pool with stone garden wall and lawn",
  },
  {
    title: "We Build It Properly",
    description:
      "Our crew handles excavation, construction, and finishing with attention to precision and lasting quality.",
    image: "/process/build.jpg",
    alt: "Newly tiled pool with stainless steel ladder",
  },
  {
    title: "We Balance & Hand Over",
    description:
      "We fill, treat, and balance the water, then walk you through equipment and care so you're confident from day one.",
    image: "/process/balance.jpg",
    alt: "Water treatment being poured into a pool",
  },
  {
    title: "You Dive Right In",
    description:
      "Your pool is ready to enjoy. We stay on call for maintenance and support, long after the last tile is set.",
    image: "/process/swim.jpg",
    alt: "Swimmer gliding through clear blue water from above",
  },
];

/**
 * Sticky stacking cards (CSS `position: sticky`, same technique as
 * `components/ui/css-image-stacking`) over a sticky full-screen background
 * that cross-fades to whichever card is currently in front.
 */
export default function OurProcess() {
  const [active, setActive] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // The front card is the last one whose top has risen past ~65% of the viewport.
      const threshold = window.innerHeight * 0.65;
      let next = 0;
      cardRefs.current.forEach((card, i) => {
        if (card && card.getBoundingClientRect().top < threshold) next = i;
      });
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="process" aria-labelledby="process-heading" className="relative bg-navy">
      {/* Background: pinned for the whole section, fades to the front card's image. */}
      <div className="sticky top-0 h-screen overflow-hidden" aria-hidden>
        {STEPS.map((step, i) => (
          <img
            key={step.image}
            src={step.image}
            alt=""
            className={cn(
              "absolute inset-0 size-full object-cover transition-[opacity,transform] duration-1000 ease-out",
              i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
            )}
          />
        ))}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Foreground: pulled up over the pinned background. */}
      <div className="relative -mt-[100vh]">
        <div className="flex h-screen flex-col items-center justify-center px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 py-1 pl-1.5 pr-3 text-xs font-semibold uppercase tracking-wide ring-1 ring-white/20 backdrop-blur-md">
            <span className="grid size-5 place-items-center rounded-full bg-white text-pool">
              <Logo className="size-3.5" />
            </span>
            Our Process
          </span>
          <h2
            id="process-heading"
            className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight drop-shadow-sm sm:text-6xl"
          >
            How We Bring
            <br />
            Your Pool To Life
          </h2>
        </div>

        {STEPS.map((step, i) => (
          <div
            key={step.title}
            className="sticky flex h-screen items-center justify-center px-4"
            style={{ top: `${i * 1.25}rem` }}
          >
            <article
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="w-full max-w-md rounded-3xl bg-white p-2 text-center text-neutral-800 shadow-[0_-8px_30px_rgba(0,0,0,0.25)] sm:max-w-lg"
            >
              <img
                src={step.image}
                alt={step.alt}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
                loading="lazy"
              />
              <div className="px-6 pt-4 pb-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-neutral-500 sm:text-base">
                  {step.description}
                </p>
              </div>
            </article>
          </div>
        ))}

        {/* Lets the final card hold in place briefly before the section scrolls away. */}
        <div className="h-[30vh]" />
      </div>
    </section>
  );
}
