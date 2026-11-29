import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import Hero from "@/components/hero";
import OurApproach from "@/components/our-approach";
import OurProcess from "@/components/our-process";
import RecentProjects from "@/components/recent-projects";

export default function App() {
  return (
    <ReactLenis root>
      <main>
        <Hero />
        <OurApproach />
        <OurProcess />
        <RecentProjects />
      </main>
    </ReactLenis>
  );
}
