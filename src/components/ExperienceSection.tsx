import { useEffect, useRef } from "react";
import { experiences, type ExperienceRole } from "../content/experience";
import { profile } from "../content/profile";
import { iconForTechnology } from "../content/skills";
import { trackEvent } from "../lib/analytics";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

function RoleDetails({ role }: { role: ExperienceRole }) {
  return (
    <>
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
    </>
  );
}

export function ExperienceSection({ level }: { level?: 1 | 2 }) {
  const timelineRef = useRef<HTMLOListElement>(null);

  // Each earlier job opens once as it scrolls into view; after that the visitor decides.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLDetailsElement).open = true;
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    timelineRef.current?.querySelectorAll("details").forEach((details) => observer.observe(details));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader
          id="experience-title"
          level={level}
          title="Experience"
          lede="Production backend work across live trading, healthcare data, and enterprise delivery."
        />

        <div className="experience-layout">
          <aside className="profile-card" aria-label="Profile summary">
            {/* On the home page he already stands in the hero. */}
            {level === 1 ? (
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
            ) : null}

            <div className="profile-body">
              <p className="profile-name">{profile.name}</p>
              <p className="profile-role">{profile.role}</p>

              <ul className="profile-facts">
                <li>
                  <Icon name="mapPin" size={16} />
                  <span>{profile.locationShort}</span>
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
                <a className="btn btn-primary" href="/resume/">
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

          <ol className="timeline" ref={timelineRef}>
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

                  {role.current ? (
                    <RoleDetails role={role} />
                  ) : (
                    <details className="more">
                      <summary>What I did</summary>
                      <RoleDetails role={role} />
                    </details>
                  )}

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
