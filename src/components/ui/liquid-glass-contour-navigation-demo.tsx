"use client";

import { useState, type MouseEvent } from "react";
import { BookOpen, Building2, Eye, Layers, Palette, Sun } from "lucide-react";
import "@fontsource-variable/manrope";
import LiquidGlassContourNavigation, {
  type ContourItem,
} from "@/components/ui/liquid-glass-contour-navigation";

const settings = {
  frost: 8,
  glassOpacity: 0.58,
  refraction: 16,
  edgeLight: 1,
  contourHeight: 0.8,
  stretch: 0.5,
};

const items: ContourItem[] = [
  { id: "overview", href: "#overview", label: "Overview", icon: <Eye /> },
  { id: "materials", href: "#materials", label: "Materials", icon: <Layers /> },
  { id: "light", href: "#light", label: "Light", icon: <Sun /> },
  { id: "colour", href: "#colour", label: "Colour", icon: <Palette />, badge: "updated this week" },
  { id: "structure", href: "#structure", label: "Structure", icon: <Building2 /> },
  { id: "reading", href: "#reading", label: "Reading", icon: <BookOpen /> },
];

// Photo: Walt Disney Concert Hall, Tobias Keller on Unsplash. A light scrim in the theme background colour keeps it in step with light and dark mode.
const demoStyles = `
.stage { font-family: "Manrope Variable", Manrope, system-ui, sans-serif; }
.stage-field {
  background: var(--color-muted) url("https://cdn.21st.dev/assets/mirror/59/5974bd7c740f8b28fa00efa5bf448747d2c0fa8e769b096e2605e6f546c9b714.jpg") center / cover no-repeat;
}
.stage-scrim {
  background: linear-gradient(180deg, color-mix(in srgb, var(--color-background) 30%, transparent), color-mix(in srgb, var(--color-background) 8%, transparent) 55%, color-mix(in srgb, var(--color-background) 22%, transparent));
}
`;

export default function LiquidGlassContourNavigationDemo(props: Partial<typeof settings> = {}) {
  const s = { ...settings, ...props };
  const [activeId, setActiveId] = useState("light");

  const onNavigate = (item: ContourItem, event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setActiveId(item.id);
  };

  return (
    <main className="stage grid h-svh min-h-[360px] w-full place-items-center bg-background p-4 text-foreground sm:p-6">
      <style>{demoStyles}</style>
      <div className="stage-field relative isolate grid h-full max-h-[520px] w-full max-w-[920px] place-items-center overflow-hidden rounded-3xl border border-border px-3 sm:px-6">
        <div className="stage-scrim absolute inset-0 -z-10" aria-hidden="true" />
        <div className="w-full min-w-0 max-w-[680px]">
          <LiquidGlassContourNavigation
            items={items}
            activeId={activeId}
            onNavigate={onNavigate}
            label="Guide sections"
            contourHeight={s.contourHeight * 1.25}
            effects={{ stretch: s.stretch }}
            glass={{ blur: s.frost, opacity: s.glassOpacity, edge: s.edgeLight, distortion: s.refraction }}
          />
        </div>
      </div>
    </main>
  );
}
