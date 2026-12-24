import { skillDomains } from "../content/skills";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

export function CapabilityMatrix() {
  return (
    <section id="capabilities" className="section capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <SectionHeader
          id="capabilities-title"
          eyebrow="04 — Breadth"
          title="Capability matrix"
          lede="Five domains, each split into what I run in production and the supporting tools I reach for when the problem calls for them. Key strengths are highlighted."
        />

        <div className="matrix-grid">
          {skillDomains.map((domain, domainIndex) => (
            <article className="domain-card" key={domain.id} aria-labelledby={`domain-${domain.id}`}>
              <div className="domain-head">
                <span className="domain-icon" aria-hidden="true">
                  <Icon name={domain.icon} size={20} />
                </span>
                <div>
                  <span className="domain-index mono">0{domainIndex + 1}</span>
                  <h3 className="domain-title" id={`domain-${domain.id}`}>
                    {domain.title}
                  </h3>
                </div>
              </div>

              <div className="domain-group">
                <div className="tier-head">
                  <span className="tier-badge tier-core">Core production</span>
                </div>
                <ul className="skill-list" aria-label={`${domain.title} core production skills`}>
                  {domain.core.map((skill) => (
                    <li className={`skill-chip${skill.key ? " skill-chip--key" : ""}`} key={skill.label}>
                      <Icon name={skill.icon} size={18} />
                      <span>{skill.key ? <strong>{skill.label}</strong> : skill.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="domain-group">
                <div className="tier-head">
                  <span className="tier-badge tier-supporting">Supporting</span>
                </div>
                <ul className="skill-list" aria-label={`${domain.title} supporting skills`}>
                  {domain.supporting.map((skill) => (
                    <li className="skill-chip skill-chip--supporting" key={skill.label}>
                      <Icon name={skill.icon} size={18} />
                      <span>{skill.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="matrix-note">
          <Icon name="info" size={15} />
          <span>
            React is not listed here as a backend skill — it is the build tool for this portfolio and
            appears only in the personal Atlas project stack.
          </span>
        </p>
      </div>
    </section>
  );
}
