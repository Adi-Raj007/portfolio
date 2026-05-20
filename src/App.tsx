import { useState } from "react";
import { BuildModules } from "./components/BuildModules";
import { ContactSection } from "./components/ContactSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { TechNebula } from "./components/TechNebula";
import heroVideo from "../180036-863401667.mp4";
import {
  buildModules,
  projects,
  techPanels,
  type RoleId,
} from "./content/portfolio";

function App() {
  const [activeMode, setActiveMode] = useState<RoleId>("backend");

  const orderedProjects = [...projects].sort(
    (left, right) => right.priorities[activeMode] - left.priorities[activeMode],
  );

  const orderedTechPanels = [...techPanels].sort((left, right) => {
    const leftScore = left.role === activeMode ? 1 : 0;
    const rightScore = right.role === activeMode ? 1 : 0;
    return rightScore - leftScore;
  });

  const orderedModules = [...buildModules].sort((left, right) => {
    const leftScore = left.role === activeMode ? 1 : 0;
    const rightScore = right.role === activeMode ? 1 : 0;
    return rightScore - leftScore;
  });

  return (
    <div className="app-shell" data-mode={activeMode}>
      <div className="app-shell__media" aria-hidden="true">
        <video
          className="app-shell__video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </div>
      <div className="app-shell__glow app-shell__glow--one" aria-hidden="true" />
      <div className="app-shell__glow app-shell__glow--two" aria-hidden="true" />
      <div className="app-shell__grid" aria-hidden="true" />

      <Header activeMode={activeMode} />

      <main className="page-main">
        <HeroSection activeMode={activeMode} onModeChange={setActiveMode} />
        <FeaturedProjects activeMode={activeMode} projects={orderedProjects} />
        <TechNebula activeMode={activeMode} panels={orderedTechPanels} />
        <BuildModules activeMode={activeMode} panels={orderedModules} />
        <ExperienceSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
