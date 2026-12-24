import { experiences } from "../content/experience";
import { profile } from "../content/profile";
import { iconForTechnology } from "../content/skills";
import { trackEvent } from "../lib/analytics";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection({ level }: { level?: 1 | 2 }) {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader
          id="experience-title"
          level={level}
          title="Experience"
          lede="5+ years of production backend work across live trading, healthcare data, and enterprise delivery."
        />

        <ol className="station-line" aria-label="Career route">
          {[...experiences].reverse().map((role) => (
            <li key={role.company} className={role.current ? "station is-current" : "station"}>
              <span className="station-year">{role.period.split(" – ")[0]}</span>
              <span className="station-name">{role.company.split(",")[0]}</span>
              <span className="station-role">{role.role}</span>
            </li>
          ))}
        </ol>

        <div className="experience-layout">
          <aside className="profile-card" aria-label="Profile summary">
            <div className="profile-portrait">
              <picture>
                <source srcSet="/media/portrait-day-640.avif" type="image/avif" />
                <img
                  src="/media/portrait-day-640.webp"
                  alt="Portrait of Vikas Jaiswal, Java Spring Boot Backend Developer"
                  width={640}
                  height={785}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>

            <div className="profile-body">
              <p className="profile-name">{profile.name}</p>
              <p className="profile-role">{profile.role}</p>

              <ul className="profile-facts">
                <li>
                  <Icon name="mapPin" size={16} />
                  <span>Santacruz, Mumbai 400055</span>
                </li>
                <li>
                  <Icon name="calendar" size={16} />
                  <span>5+ years in production, since {profile.experienceSince}</span>
                </li>
                <li>
                  <Icon name="badgeCheck" size={16} />
                  <span>Azure-certified (AZ-900, DP-900)</span>
                </li>
                <li>
                  <Icon name="globe" size={16} />
                  <span>{profile.languages}</span>
                </li>
              </ul>

              <div className="profile-actions">
                <a className="btn btn-cyan" href="/resume/">
                  <Icon name="fileText" size={18} />
                  <span>View Résumé</span>
                </a>
                <a
                  className="profile-link"
                  href={profile.resumePath}
                  download={profile.resumeFilename}
                  onClick={() => trackEvent("resume_pdf_download", { location: "profile_card" })}
                >
                  <Icon name="download" size={16} />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </aside>

          <ol className="timeline">
            {experiences.map((role) => (
              <li className="role-card" key={role.company}>
                <article aria-labelledby={`role-${role.company}`}>
                  <div className="role-head">
                    <div>
                      <h3 className="role-title" id={`role-${role.company}`}>
                        {role.role}
                      </h3>
                      <p className="role-company">
                        {role.company}
                      </p>
                    </div>
                    <div className="role-period-wrap">
                      <span className="role-period mono">{role.period}</span>
                      {role.current ? <span className="current-badge">Current</span> : null}
                    </div>
                  </div>

                  <details className="more">
                    <summary>What I did</summary>
                  <p className="role-context">{role.context}</p>

                  <div className="role-groups">
                    {role.groups.map((group) => (
                      <div className="role-group" key={group.label}>
                        <h4 className="role-group-label">
                          {group.label}
                        </h4>
                        <ul className="role-bullets">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {role.metricNote ? <p className="role-metric-note">{role.metricNote}</p> : null}

                  </details>

                  <ul className="tech-row" aria-label={`${role.company} technologies`}>
                    {role.tech.map((tech) => (
                      <li className="tech-chip" key={tech}>
                        <Icon name={iconForTechnology(tech)} size={16} />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
