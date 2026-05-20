import { motion } from "framer-motion";
import { portfolioMeta } from "../content/portfolio";
import { SectionHeader } from "./SectionHeader";

export function ContactSection() {
  return (
    <section className="section section--last" id="contact">
      <div className="shell">
        <SectionHeader
          eyebrow="Contact"
          title="Direct paths to reach out, review the work, or open the live product."
          description="Everything important stays one scroll away: email, resume, GitHub, and the shipped platform."
        />

        <motion.div
          className="contact-grid"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="contact-card contact-card--lead">
            <span>Open for</span>
            <h3>Backend, GenAI, and data-focused engineering roles.</h3>
            <p>
              The interface is built to grow with new case studies, shipped work,
              and credentials while keeping the core recruiter journey fast.
            </p>
            <div className="contact-card__actions">
              <a href={`mailto:${portfolioMeta.email}`}>Email</a>
              <a href={portfolioMeta.website} target="_blank" rel="noreferrer">
                Live product
              </a>
              <a href={portfolioMeta.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={portfolioMeta.resumePath}>Resume</a>
            </div>
          </div>

          <div className="contact-card">
            <span>Email</span>
            <strong>{portfolioMeta.email}</strong>
          </div>

          <div className="contact-card">
            <span>Phone</span>
            <strong>{portfolioMeta.phone}</strong>
          </div>

          <div className="contact-card">
            <span>Location</span>
            <strong>{portfolioMeta.location}</strong>
          </div>

          <div className="contact-card">
            <span>Website</span>
            <strong>prepozone.com</strong>
          </div>

          <div className="contact-card">
            <span>GitHub</span>
            <strong>Adi-Raj007</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
