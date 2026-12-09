import { Eye, Gem, Target } from "lucide-react";
import { Logo } from "@/components/logo";
import { RoundCornerCards, type RoundCornerCard } from "@/components/ui/round-corner-cards";

const CARDS: RoundCornerCard[] = [
  {
    title: "Our Vision",
    description: "A backyard pool that becomes the heart of every home we build for.",
    icon: <Eye />,
    color: "#0077be",
    link: { label: "See Our Work", href: "#projects" },
  },
  {
    title: "Our Mission",
    description: "To design and build lasting pools with honest pricing and careful craft.",
    icon: <Target />,
    color: "#0a4e86",
    link: { label: "How We Work", href: "#process" },
  },
  {
    title: "Our Values",
    description: "Quality without shortcuts, clear communication, and care after handover.",
    icon: <Gem />,
    color: "#0b2545",
    link: { label: "Talk To Us", href: "tel:+15550194827" },
  },
];

export default function VisionMissionValues() {
  return (
    <section id="values" aria-labelledby="values-heading" className="bg-white pb-20 text-neutral-900 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 py-1 pl-2 pr-3 text-xs font-medium uppercase tracking-wide text-neutral-500">
            <Logo className="size-3.5 text-pool" />
            Who We Are
          </span>
          <h2
            id="values-heading"
            className="mt-4 font-display text-4xl font-bold tracking-tight text-neutral-800 sm:text-5xl"
          >
            Vision, Mission &amp; Values
          </h2>
        </div>

        <RoundCornerCards cards={CARDS} className="mt-12" />
      </div>
    </section>
  );
}
