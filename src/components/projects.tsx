import { MapPin } from "lucide-react";
import { Logo } from "@/components/logo";
import ImageCompare from "@/components/ui/image-compare";

type Transformation = {
  title: string;
  location: string;
  summary: string;
  scope: string[];
  image: string;
  /** Placeholder: the "before" shot is the finished photo graded to look neglected. Swap for a real before photo. */
  beforeImage?: string;
  beforeAlt: string;
  afterAlt: string;
};

/** Tints a finished photo murky green and flat, standing in for a real "before" shot. */
const NEGLECTED = "saturate(.4) sepia(.55) hue-rotate(28deg) contrast(.8) brightness(.9)";

const TRANSFORMATIONS: Transformation[] = [
  {
    title: "The Ocean Edge",
    location: "Coastal residence",
    summary:
      "A tired, leaking shell rebuilt as an infinity edge pool with sunken steps that look straight out to sea.",
    scope: ["Shell repair", "Infinity edge", "Stone coping"],
    image: "/projects/ocean-edge.png",
    beforeAlt: "Infinity pool with murky green water and faded finishes before renovation",
    afterAlt: "Restored infinity pool with clear blue water overlooking the ocean",
  },
  {
    title: "The Palm Court",
    location: "Resort complex",
    summary:
      "Green water and cracked paving replaced with a resurfaced resort pool, new filtration and a palm-lined sun deck.",
    scope: ["Resurfacing", "Filtration upgrade", "Sun deck"],
    image: "/projects/palm-court.png",
    beforeAlt: "Resort pool with green, cloudy water and worn paving before renovation",
    afterAlt: "Resurfaced resort pool with clear water, palm trees and white villas",
  },
  {
    title: "The Skyline Terrace",
    location: "City rooftop",
    summary:
      "An unused rooftop pool brought back to life with fresh tiling, travertine paving and a frameless glass balustrade.",
    scope: ["Retiling", "Travertine paving", "Glass balustrade"],
    image: "/projects/skyline-terrace.png",
    beforeAlt: "Rooftop pool with dull, discoloured water before renovation",
    afterAlt: "Rooftop infinity pool with travertine deck and glass railing",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 text-neutral-900 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white py-1 pl-2 pr-3 text-xs font-medium uppercase tracking-wide text-neutral-500 ring-1 ring-neutral-200">
            <Logo className="size-3.5 text-pool" />
            Our Projects
          </span>
          <h2
            id="projects-heading"
            className="mt-4 font-display text-4xl font-bold tracking-tight text-neutral-800 sm:text-5xl"
          >
            Pools We&rsquo;ve Transformed
          </h2>
          <p className="mt-4 text-base text-neutral-500 sm:text-lg">
            Drag the slider on each project to see where it started and how it finished.
          </p>
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TRANSFORMATIONS.map((project) => (
            <li key={project.title} className="flex flex-col">
              <ImageCompare
                aspectRatio="4 / 3"
                label={`${project.title}, before and after`}
                className="shadow-lg shadow-navy/10"
                before={
                  <img
                    src={project.beforeImage ?? project.image}
                    alt={project.beforeAlt}
                    loading="lazy"
                    style={project.beforeImage ? undefined : { filter: NEGLECTED }}
                  />
                }
                after={<img src={project.image} alt={project.afterAlt} loading="lazy" />}
              />

              <div className="mt-5 flex flex-1 flex-col">
                <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-pool">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {project.location}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-800">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Scope of work">
                  {project.scope.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-white px-3 py-1 text-xs font-medium text-neutral-600 ring-1 ring-neutral-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
