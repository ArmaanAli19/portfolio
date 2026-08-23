import { useEffect, useRef, useState } from "react";
import "./index.css";

import Testimonials from "./components/Testimonials";
import { AuthProvider } from "./context/AuthContext";
import AuthModal from "./components/AuthModal";
import SceneBackground from "./components/SceneBackground";
import StatsDashboard from "./components/StatsDashboard";
import TechOrbit from "./components/TechOrbit";
import ExperienceTimeline from "./components/ExperienceTimeline";
import SkillsSection from "./components/SkillsSection.tsx";
import CommandPalette from "./components/CommandPalette";
import FloatingStatus from "./components/FloatingStatus";
import BackgroundGlow from "./components/BackgroundGlow";
import ScrollProgress from "./components/ScrollProgress";
import GlassNavbar from "./components/GlassNavbar";
import CursorAura from "./components/CursorAura";
import ThemeMorpher from "./components/ThemeMorpher";
import MiniMap from "./components/MiniMap";
import Hero from "./components/Hero";
import ProjectShowcase from "./components/ProjectShowcase";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  const [scroll, setScroll] = useState(0);

  const [activeSection, setActiveSection] =
    useState("Home");

  const containerRef =
    useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;

      const maxScroll =
        container.scrollHeight -
        container.clientHeight;

      const progress =
        maxScroll > 0
          ? (scrollTop / maxScroll) * 100
          : 0;

      setScroll(progress);

      const sections =
        document.querySelectorAll(
          "[data-section]"
        );

      let current = "Home";
      let closest = Infinity;

      sections.forEach((section) => {
        const rect =
          (
            section as HTMLElement
          ).getBoundingClientRect();

        const distance = Math.abs(
          rect.top -
            window.innerHeight * 0.35
        );

        if (distance < closest) {
          closest = distance;

          const name =
            section.getAttribute(
              "data-section"
            );

          if (name) {
            current = name;
          }
        }
      });

      setActiveSection(current);
    };

    handleScroll();

    container.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      container.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
     <AuthProvider>
      <AuthModal open={false} onClose={function (): void {
        throw new Error("Function not implemented.");
      } } />
    <div
      ref={containerRef}
      className="
      h-screen
      overflow-y-auto
      bg-black
      text-white
      "
    >
      <ThemeMorpher
        currentSection={activeSection}
      />
      <BackgroundGlow />

      <CursorAura />
      <SceneBackground />
      <FloatingStatus
        currentSection={activeSection}
      />
      <CommandPalette
  currentSection={activeSection}
/>
      <MiniMap
  currentSection={activeSection}
/>
      <GlassNavbar
        currentSection={activeSection}
      />

      <ScrollProgress value={scroll} />
       
      <div data-section="Home">
        <Hero />
      </div>
      <TechOrbit />
      <div data-section="Projects">
        <ProjectShowcase />
      </div>

      <AboutSection /> 
      <ExperienceTimeline />
      <StatsDashboard />
      <SkillsSection />
      <ContactSection />
      <Testimonials />
    </div>
    </AuthProvider>
  );
}