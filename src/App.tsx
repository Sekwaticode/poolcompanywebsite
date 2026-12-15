import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import Contact from "@/components/ui/contact-01";
import Footer from "@/components/ui/footer-column";
import Hero from "@/components/hero";
import OurApproach from "@/components/our-approach";
import OurProcess from "@/components/our-process";
import Projects from "@/components/projects";
import SectionNav from "@/components/section-nav";
import Services from "@/components/services";
import Testimonials from "@/components/ui/testimonial";
import VisionMissionValues from "@/components/vision-mission-values";

export default function App() {
  return (
    <ReactLenis root>
      {/* Page background: white with a soft blue glow at the top of the viewport. Fixed so it sits
          behind every section; Hero and Process paint their own backgrounds over it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[-2] bg-white bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"
      />
      <SectionNav />
      <main>
        <Hero />
        <OurApproach />
        <VisionMissionValues />
        <OurProcess />
        <Services />
        <Projects />
        <Contact />
        <Testimonials />
      </main>
      <Footer />
    </ReactLenis>
  );
}
