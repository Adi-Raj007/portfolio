import { type OrbitPanelData, type RoleId } from "../content/portfolio";
import { OrbitPanel } from "./OrbitPanel";
import { SectionHeader } from "./SectionHeader";

type TechNebulaProps = {
  activeMode: RoleId;
  panels: OrbitPanelData[];
};

export function TechNebula({ activeMode, panels }: TechNebulaProps) {
  return (
    <section className="section" id="stack">
      <div className="shell">
        <SectionHeader
          eyebrow="Core Stack"
          title="The tools are grouped like working systems, not a keyword wall."
          description="Backend, GenAI, and analytics capabilities stay distinct while still showing how they connect across shipped work."
        />

        <div className="orbit-grid">
          {panels.map((panel) => (
            <OrbitPanel
              key={panel.title}
              panel={panel}
              isPriority={panel.role === activeMode}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
