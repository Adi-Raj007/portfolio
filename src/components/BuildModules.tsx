import { type OrbitPanelData, type RoleId } from "../content/portfolio";
import { OrbitPanel } from "./OrbitPanel";
import { SectionHeader } from "./SectionHeader";

type BuildModulesProps = {
  activeMode: RoleId;
  panels: OrbitPanelData[];
};

export function BuildModules({ activeMode, panels }: BuildModulesProps) {
  return (
    <section className="section section--tight" id="modules">
      <div className="shell">
        <SectionHeader
          eyebrow="Delivery Model"
          title="The workflow is shown as modules from ingestion to reasoning to output."
          description="This layer makes the operating model clear: how data is collected, transformed, routed, and delivered as something usable."
        />

        <div className="orbit-grid orbit-grid--compact">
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
