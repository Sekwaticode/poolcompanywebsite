import AccordionGallery, { type AccordionGalleryItem } from "@/components/ui/AccordionGallery";
import { Logo } from "@/components/logo";
import { AquaButton } from "@/components/ui/aqua-button";

const SERVICES: AccordionGalleryItem[] = [
  {
    image: "/projects/palm-court.png",
    label: "Resort & Commercial Pools",
    tags: ["Resort Pool", "Sun Deck", "Palm Landscaping"],
    alt: "Resort pool lined with palm trees and white villas",
    link: "#quote",
  },
  {
    image: "/projects/ocean-edge.png",
    label: "Infinity Pools",
    tags: ["Infinity Edge", "Sunken Steps", "Stone Coping"],
    alt: "Infinity pool with submerged steps overlooking the ocean",
    link: "#quote",
  },
  {
    image: "/process/design.jpg",
    label: "Garden Pools",
    tags: ["Garden Pool", "Stone Wall", "Landscape Integration"],
    alt: "Rectangular pool with stone garden wall and lawn",
    link: "#quote",
  },
  {
    image: "/projects/skyline-terrace.png",
    label: "Rooftop Pools",
    tags: ["Rooftop Pool", "Glass Balustrade", "Travertine Paving"],
    alt: "Rooftop infinity pool with travertine deck and glass railing",
    link: "#quote",
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-20 text-neutral-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 py-1 pl-2 pr-3 text-xs font-medium uppercase tracking-wide text-neutral-500">
              <Logo className="size-3.5 text-pool" />
              Our Services
            </span>
            <h2
              id="services-heading"
              className="mt-4 font-display text-4xl font-bold tracking-tight text-neutral-800 sm:text-5xl"
            >
              See What&rsquo;s Possible
            </h2>
          </div>

          <AquaButton href="#quote" className="shrink-0">
            Request a Quote
          </AquaButton>
        </div>

        <AccordionGallery
          className="mt-12"
          items={SERVICES}
          defaultIndex={2}
          expandRatio={0.57}
          height={520}
          gap={16}
          radius={20}
          tilt={0}
          parallax={0.4}
          grayscale={false}
          overlayColor="#0b2545"
          showArrow
          trigger="hover"
        />
      </div>
    </section>
  );
}
