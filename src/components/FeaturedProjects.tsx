import { motion } from "framer-motion";
import { roleModes, type IconTag, type RoleId } from "../content/portfolio";
import { SectionHeader } from "./SectionHeader";
import { TechBadge } from "./TechBadge";

type FeaturedProjectsProps = {
  activeMode: RoleId;
  projects: Array<{
    title: string;
    type: string;
    summary: string;
    highlight: string;
    stack: IconTag[];
    outcome: string;
    liveLink?: string;
    repoLink?: string;
  }>;
};

export function FeaturedProjects({
  activeMode,
  projects,
}: FeaturedProjectsProps) {
  const role = roleModes[activeMode];

  return (
    <section className="section" id="projects">
      <div className="shell">
        <SectionHeader
          eyebrow="Featured Work"
          title={`${role.label} mode brings the most relevant systems to the front.`}
          description="The story stays consistent while the ordering changes, so recruiters can scan the strongest fit first without losing the wider picture."
        />

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className={`project-card ${index === 0 ? "is-lead" : ""}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.08 }}
            >
              <div className="project-card__meta">
                <span>{project.type}</span>
                {index === 0 ? <strong>{role.label} priority</strong> : null}
              </div>

              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <p className="project-card__highlight">{project.highlight}</p>

              <div className="project-card__stack">
                {project.stack.map((item) => (
                  <TechBadge key={`${project.title}-${item.label}`} tag={item} />
                ))}
              </div>

              <p className="project-card__outcome">{project.outcome}</p>

              <div className="project-card__actions">
                {project.liveLink ? (
                  <a href={project.liveLink} target="_blank" rel="noreferrer">
                    Open live
                  </a>
                ) : null}
                {project.repoLink ? (
                  <a href={project.repoLink} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                ) : (
                  <span>GitHub link pending</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
