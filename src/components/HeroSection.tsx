import { motion } from "framer-motion";
import { portfolioMeta, roleModes, type RoleId } from "../content/portfolio";
import { ModeSwitcher } from "./ModeSwitcher";
import { TechBadge } from "./TechBadge";

type HeroSectionProps = {
  activeMode: RoleId;
  onModeChange: (mode: RoleId) => void;
};

export function HeroSection({ activeMode, onModeChange }: HeroSectionProps) {
  const role = roleModes[activeMode];

  return (
    <section className="hero" id="top">
      <div className="shell hero__layout">
        <div className="hero__content">
          <motion.div
            className="hero__lead-in"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="hero__eyebrow">{role.eyebrow}</span>
            <span className="hero__availability">Open to backend, GenAI, and data roles</span>
          </motion.div>

          <motion.div
            className="hero__headline-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
          >
            <p className="hero__intro">Adaptive portfolio for product, platform, and AI teams</p>
            <h1>{role.headline}</h1>
          </motion.div>

          <motion.p
            className="hero__summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.16 }}
          >
            {portfolioMeta.summary} {role.summary}
          </motion.p>

          <motion.div
            className="hero__meta-strip"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            <div className="hero__meta-card">
              <span>Currently tuned for</span>
              <strong>{role.label}</strong>
            </div>
            <div className="hero__meta-card">
              <span>Operating base</span>
              <strong>{portfolioMeta.location}</strong>
            </div>
            <div className="hero__meta-card">
              <span>Primary emphasis</span>
              <strong>{role.accentLabel}</strong>
            </div>
          </motion.div>

          <motion.div
            className="hero__chips"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.24 }}
          >
            {role.chips.map((chip) => (
              <TechBadge key={chip.label} tag={chip} />
            ))}
          </motion.div>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.32 }}
          >
            <a className="button button--primary" href="#projects">
              Explore projects
            </a>
            <a
              className="button button--secondary"
              href={portfolioMeta.website}
              target="_blank"
              rel="noreferrer"
            >
              Visit PrepOzone
            </a>
            <a
              className="button button--ghost"
              href={portfolioMeta.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a className="button button--ghost" href={portfolioMeta.resumePath}>
              Resume
            </a>
          </motion.div>

          <motion.div
            className="hero__metrics"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
          >
            {role.metrics.map((metric) => (
              <div key={metric.label} className="hero__metric-card">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.aside
          className="hero__side"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.18 }}
        >
          <div className="hero__signal-card hero__signal-card--lead">
            <span className="hero__signal-kicker">Portfolio system</span>
            <h2>{portfolioMeta.title}</h2>
            <p>
              Cinematic presentation in front, practical decision-making underneath.
              Switch the role mode to reorder projects, retune the accent system,
              and surface the version of the work that matters fastest.
            </p>
          </div>

          <ModeSwitcher activeMode={activeMode} onChange={onModeChange} />

          <div className="hero__signal-card hero__signal-card--compact">
            <div>
              <span className="hero__signal-kicker">Base</span>
              <strong>{portfolioMeta.location}</strong>
            </div>
            <div>
              <span className="hero__signal-kicker">Live product</span>
              <strong>PrepOzone.com</strong>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
