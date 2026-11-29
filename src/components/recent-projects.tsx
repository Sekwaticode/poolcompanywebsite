import AccordionGallery, { type AccordionGalleryItem } from "@/components/ui/AccordionGallery";
import { Logo } from "@/components/logo";
import { AquaButton } from "@/components/ui/aqua-button";

const PROJECTS: AccordionGalleryItem[] = [
  {
    image: "/projects/palm-court.png",
    label: "The Palm Court Pool",
    tags: ["Resort Pool", "Sun Deck", "Palm Landscaping"],
    alt: "Resort pool lined with palm trees and white villas",
    link: "#",
  },
  {
    image: "/projects/ocean-edge.png",
    label: "The Ocean Edge",
    tags: ["Infinity Pool", "Sunken Steps", "Stone Coping"],
    alt: "Infinity pool with submerged steps overlooking the ocean",
    link: "#",
  },
  {
    image: "/process/design.jpg",
    label: "The Alder Grove Pool",
    tags: ["Garden Pool", "Stone Wall", "Landscape Integration"],
    alt: "Rectangular pool with stone garden wall and lawn",
    link: "#",
  },
  {
    image: "/projects/skyline-terrace.png",
    label: "The Skyline Terrace",
    tags: ["Rooftop Pool", "Glass Balustrade", "Travertine Paving"],
    alt: "Rooftop infinity pool with travertine deck and glass railing",
    link: "#",
  },
];

export default function RecentProjects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-white py-20 text-neutral-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 py-1 pl-2 pr-3 text-xs font-medium uppercase tracking-wide text-neutral-500">
              <Logo className="size-3.5 text-pool" />
              Recent Projects
            </span>
            <h2
              id="projects-heading"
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
          items={PROJECTS}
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
