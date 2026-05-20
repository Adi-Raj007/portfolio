import { motion } from "framer-motion";
import { certifications, timeline } from "../content/portfolio";
import { SectionHeader } from "./SectionHeader";
import { BrandIcon } from "./BrandIcon";

export function ExperienceSection() {
  return (
    <section className="section" id="experience">
      <div className="shell">
        <SectionHeader
          eyebrow="Experience"
          title="Experience, education, and certifications organized for a fast scan."
          description="A cleaner work history section with dates, roles, companies, and proof points separated so recruiters can verify the profile quickly."
        />

        <div className="experience-layout">
          <div className="timeline">
            {timeline.map((entry, index) => (
              <motion.article
                key={`${entry.company}-${entry.period}`}
                className="timeline__item"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.06 }}
              >
                <div className="timeline__heading">
                  <span className="timeline__period">{entry.period}</span>
                  <div>
                    <h3>{entry.title}</h3>
                    <strong>{entry.company}</strong>
                  </div>
                </div>
                <p>{entry.body}</p>
                <ul>
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          <motion.aside
            className="experience-side"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="experience-side__card">
              <span>Certifications</span>
              <div className="certificate-grid">
                {certifications.map((certification) => (
                  <article className="certificate-card" key={certification.title}>
                    <div className="certificate-card__media">
                      <BrandIcon
                        className="certificate-card__icon"
                        icon={certification.assetType === "image" ? "image" : "certificate"}
                        title={certification.title}
                      />
                      {certification.assetPath ? (
                        <span className="certificate-card__status">
                          {certification.assetType === "image" ? "image ready" : "pdf ready"}
                        </span>
                      ) : (
                        <span className="certificate-card__status">upload slot ready</span>
                      )}
                    </div>

                    <div className="certificate-card__body">
                      <strong>{certification.title}</strong>
                      <p>{`${certification.issuer} | ${certification.date}`}</p>
                      {certification.detail ? <p>{certification.detail}</p> : null}
                      {certification.assetPath || certification.link ? (
                        <div className="certificate-card__actions">
                          {certification.assetPath ? (
                            <a href={certification.assetPath} target="_blank" rel="noreferrer">
                              Open certificate
                            </a>
                          ) : null}
                          {certification.link ? (
                            <a href={certification.link} target="_blank" rel="noreferrer">
                              Verify
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="experience-side__card">
              <span>Profile Structure</span>
              <p>
                Timeline entries, project cards, skills, and certificates are all
                driven from one content file, so updates stay simple and the design
                remains consistent.
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
