"use client";

import { useRef } from "react";
import type { Variants } from "motion/react";
import { Logo } from "@/components/logo";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { cn } from "@/lib/utils";

type Tone = "grid" | "pool" | "navy";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  tone: Tone;
  /** Extra classes for the card's share of its column. */
  className?: string;
};

// Placeholder testimonials: replace with real client reviews.
const COLUMNS: Testimonial[][] = [
  [
    {
      quote:
        "Poolify turned an empty backyard into the place our whole family lives all summer. The design visit alone was worth it. They thought of things we never would have.",
      name: "Sarah M.",
      role: "Homeowner · Garden Pool",
      tone: "grid",
      className: "lg:flex-[7] flex-[6]",
    },
    {
      quote: "Finished on schedule, and the crew left the site spotless every single day.",
      name: "David K.",
      role: "Homeowner · Infinity Pool",
      tone: "pool",
      className: "lg:flex-[3] flex-[4] lg:h-fit lg:shrink-0",
    },
  ],
  [
    {
      quote:
        "Our old pool was green and leaking. Six weeks later it looks brand new, and the water has stayed crystal clear.",
      name: "Thandi N.",
      role: "Homeowner · Renovation",
      tone: "navy",
    },
    {
      quote:
        "They walked us through every piece of equipment at handover, so we actually know how to look after it.",
      name: "Mark & Lisa P.",
      role: "Homeowners · Family Pool",
      tone: "navy",
    },
    {
      quote: "Clear pricing up front and no surprises on the final bill. That alone sets them apart.",
      name: "James R.",
      role: "Apartment Owner · Rooftop Pool",
      tone: "navy",
    },
  ],
  [
    {
      quote: "Our guests comment on the pool every single week.",
      name: "Elena V.",
      role: "Resort Manager · Resort Pool",
      tone: "pool",
      className: "lg:flex-[3] flex-[4]",
    },
    {
      quote:
        "From the first sketch to the first swim, Poolify was professional, communicative and genuinely invested in getting it right. The stonework and finishes are better than we imagined, and their maintenance team keeps it looking perfect.",
      name: "Peter O.",
      role: "Homeowner · Garden Pool",
      tone: "grid",
      className: "lg:flex-[7] flex-[6]",
    },
  ],
];

const TONES: Record<Tone, { card: string; avatar: string; role: string }> = {
  grid: { card: "bg-white text-neutral-800 border-neutral-200", avatar: "bg-pool text-white", role: "text-neutral-500" },
  pool: { card: "bg-pool text-white border-pool", avatar: "bg-white text-pool", role: "text-white/75" },
  navy: { card: "bg-navy text-white border-navy", avatar: "bg-white/10 text-white", role: "text-white/60" },
};

const revealVariants: Variants = {
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    // Short stagger: on desktop the cards still cascade; on mobile each card reveals as it scrolls in.
    transition: { delay: i * 0.12, duration: 0.5 },
  }),
  hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
};

const initials = (name: string) =>
  name
    .split(/[\s&]+/)
    .filter((part) => /^[A-Z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

function ClientFeedback() {
  const testimonialRef = useRef<HTMLElement>(null);
  let order = 0;

  return (
    <section
      id="testimonials"
      ref={testimonialRef}
      aria-labelledby="testimonials-heading"
      className="relative py-20 text-neutral-900 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <article className="mx-auto max-w-2xl space-y-4 text-center">
          <TimelineContent
            as="p"
            animationNum={0}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
            className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 py-1 pl-2 pr-3 text-xs font-medium uppercase tracking-wide text-neutral-500"
          >
            <Logo className="size-3.5 text-pool" />
            Testimonials
          </TimelineContent>
          <TimelineContent
            as="h2"
            animationNum={0}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
            className="font-display text-4xl font-bold tracking-tight text-neutral-800 sm:text-5xl"
          >
            <span id="testimonials-heading">Loved by Pool Owners</span>
          </TimelineContent>
          <TimelineContent
            as="p"
            animationNum={1}
            customVariants={revealVariants}
            timelineRef={testimonialRef}
            className="mx-auto text-base text-neutral-500 sm:text-lg"
          >
            Hear from the families and businesses who trusted us with their pools.
          </TimelineContent>
        </article>

        <div className="flex w-full flex-col gap-3 pt-12 lg:grid lg:grid-cols-3">
          {COLUMNS.map((column, c) => (
            <div key={c} className="h-full gap-3 md:flex lg:flex-col">
              {column.map((item) => {
                const tone = TONES[item.tone];
                return (
                  <TimelineContent
                    key={item.name}
                    animationNum={order++}
                    customVariants={revealVariants}
                    timelineRef={testimonialRef}
                    className={cn(
                      "relative mb-3 flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border p-6 md:mb-0",
                      tone.card,
                      item.className,
                    )}
                  >
                    {item.tone === "grid" && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"
                      />
                    )}
                    <figure className="relative mt-auto">
                      <blockquote className="text-sm leading-relaxed sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                      <figcaption className="flex items-end justify-between gap-4 pt-5">
                        <div>
                          <p className="font-display text-lg font-bold lg:text-xl">{item.name}</p>
                          <p className={cn("text-sm", tone.role)}>{item.role}</p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "grid size-12 shrink-0 place-items-center rounded-xl font-display text-lg font-bold lg:size-14",
                            tone.avatar,
                          )}
                        >
                          {initials(item.name)}
                        </span>
                      </figcaption>
                    </figure>
                  </TimelineContent>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClientFeedback;
