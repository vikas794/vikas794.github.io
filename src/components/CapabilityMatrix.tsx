import { skillDomains } from "../content/skills";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

const keySkills = skillDomains.flatMap((domain) => domain.core.filter((skill) => skill.key));

export function CapabilityMatrix({ brief = false }: { brief?: boolean }) {
  return (
    <section id="capabilities" className="section capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <SectionHeader
          id="capabilities-title"
          title="What I work with"
        />

        {brief ? (
          <>
            <ul className="logo-list logo-board" aria-label="Main skills">
              {keySkills.map((skill) => (
                <li className="logo-tile" key={skill.label}>
                  <span className="logo-cube" aria-hidden="true">
                    <Icon name={skill.icon} size={30} />
                  </span>
                  <span>{skill.label}</span>
                </li>
              ))}
            </ul>
            <a className="btn btn-secondary" href="/about/#capabilities">
              <span>Every skill, by area</span>
              <Icon name="arrowUpRight" size={18} />
            </a>
          </>
        ) : (
          <>
        <div className="matrix-grid">
          {skillDomains.map((domain) => (
            <article className="domain-card" key={domain.id} aria-labelledby={`domain-${domain.id}`}>
              <div className="domain-head">
                <span className="domain-icon" aria-hidden="true">
                  <Icon name={domain.icon} size={20} />
                </span>
                  <h3 className="domain-title" id={`domain-${domain.id}`}>
                    {domain.title}
                  </h3>
              </div>

              <ul className="skill-list logo-list" aria-label={`${domain.title} main skills`}>
                {domain.core
                  .filter((skill) => skill.key)
                  .map((skill) => (
                    <li className="logo-tile" key={skill.label}>
                      <span className="logo-cube" aria-hidden="true">
                        <Icon name={skill.icon} size={30} />
                      </span>
                      <span>{skill.label}</span>
                    </li>
                  ))}
              </ul>
              <details className="more domain-rest">
                <summary>And more</summary>
                <p>
                {[...domain.core.filter((skill) => !skill.key), ...domain.supporting]
                  .map((skill) => skill.label)
                  .join(", ")}
                </p>
              </details>
            </article>
          ))}
        </div>

        <p className="matrix-note">
          <Icon name="info" size={15} />
          <span>
            React is not listed here as a backend skill. It is the build tool for this portfolio and
            appears only in the personal Atlas project stack.
          </span>
        </p>
          </>
        )}
      </div>
    </section>
  );
}
