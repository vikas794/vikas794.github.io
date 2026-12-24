import { skillDomains, type Skill } from "../content/skills";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

const usedSkills = (skills: Skill[]) => skills.filter((skill) => skill.usedFor);

function SkillRows({ skills }: { skills: Skill[] }) {
  return (
    <dl className="skill-rows">
      {skills.map((skill) => (
        <div className="skill-row" key={skill.label}>
          <dt>{skill.label}</dt>
          <dd>{skill.usedFor}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CapabilityMatrix({ brief = false }: { brief?: boolean }) {
  return (
    <section id="capabilities" className="section capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <SectionHeader id="capabilities-title" title="What I work with, and where I used it" />

        {brief ? (
          <>
            <SkillRows skills={usedSkills(skillDomains.flatMap((domain) => domain.core))} />
            <a className="btn btn-secondary skills-more" href="/about/#capabilities">
              <span>Every skill, by area</span>
              <Icon name="arrowUpRight" size={18} />
            </a>
          </>
        ) : (
          <>
            {skillDomains.map((domain) => (
              <section className="skill-area" key={domain.id} aria-labelledby={`domain-${domain.id}`}>
                <h3 id={`domain-${domain.id}`}>{domain.title}</h3>
                <div>
                  <SkillRows skills={usedSkills(domain.core)} />
                  <p className="skill-also">
                    Also:{" "}
                    {[...domain.core.filter((skill) => !skill.usedFor), ...domain.supporting]
                      .map((skill) => skill.label)
                      .join(", ")}
                  </p>
                </div>
              </section>
            ))}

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
