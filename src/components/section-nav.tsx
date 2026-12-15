import { useEffect, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { Columns2, House, Images, ListChecks, MessageSquareQuote, Target } from "lucide-react";
import {
  LiquidGlassContourNavigation,
  useSectionSpy,
  type ContourItem,
} from "@/components/ui/liquid-glass-contour-navigation";

// Each id matches a section's id on the page.
const ITEMS: ContourItem[] = [
  { id: "home", href: "#home", label: "Home", icon: <House /> },
  { id: "approach", href: "#approach", label: "Approach", icon: <Target /> },
  { id: "process", href: "#process", label: "Process", icon: <ListChecks /> },
  { id: "services", href: "#services", label: "Services", icon: <Images /> },
  { id: "projects", href: "#projects", label: "Projects", icon: <Columns2 /> },
  { id: "testimonials", href: "#testimonials", label: "Reviews", icon: <MessageSquareQuote /> },
];

const IDS = ITEMS.map((item) => item.id);

/** The site navbar: pinned over every section, including the hero. */
export default function SectionNav() {
  const [sectionInView] = useSectionSpy(IDS);
  const lenis = useLenis();
  // Where a click is taking us. Holds the selection so the contour travels once
  // instead of visiting every section the scroll passes.
  const [target, setTarget] = useState<string>();

  // Any manual scroll hands the selection back to the section in view.
  useEffect(() => {
    if (!target) return;
    const release = () => setTarget(undefined);
    const events = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, release, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, release));
  }, [target]);

  const onNavigate = (item: ContourItem, event: MouseEvent<HTMLAnchorElement>) => {
    if (!lenis) return; // Fall back to the native anchor jump.
    event.preventDefault();
    setTarget(item.id);
    // Lenis owns page scrolling; a native smooth scrollIntoView would fight it.
    lenis.scrollTo(item.href, {
      immediate: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      onComplete: () => setTarget((current) => (current === item.id ? undefined : current)),
    });
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3">
      <LiquidGlassContourNavigation
        className="[&_.lgc-bar]:pointer-events-auto"
        items={ITEMS}
        activeId={target ?? sectionInView}
        onNavigate={onNavigate}
        label="Page sections"
      />
    </div>
  );
}
