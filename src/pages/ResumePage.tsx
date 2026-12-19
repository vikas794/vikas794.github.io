import { certifications } from "../content/certifications";
import { experiences } from "../content/experience";
import { profile } from "../content/profile";
import { resumeSkillGroups } from "../content/resumeSkills";
import { trackEvent } from "../lib/analytics";
import { Icon } from "../components/Icon";

export function ResumePage() {
  return (
    <>
      <div className="resume-toolbar" role="region" aria-label="Résumé actions">
        <div className="container resume-toolbar-inner">
          <a className="toolbar-back" href="/">
            <Icon name="arrowLeft" size={16} />
            <span>Back to Portfolio</span>
          </a>
          <div className="resume-toolbar-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => window.print()}
            >
              <Icon name="printer" size={16} />
              <span>Print Résumé</span>
            </button>
            <a
              className="btn btn-primary btn-sm"
              href={profile.resumePath}
              download={profile.resumeFilename}
              onClick={() =>
                trackEvent("resume_pdf_download", { location: "resume_toolbar" })
              }
            >
              <Icon name="download" size={16} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      <main id="main" tabIndex={-1} className="resume-main">
        <div className="container">
          <article className="resume-sheet" aria-labelledby="resume-name">
            <header className="resume-head">
              <div>
                <h1 id="resume-name" className="resume-name">
                  {profile.name}
                </h1>
                <p className="resume-role">Java Spring Boot Backend Developer</p>
              </div>
              <ul className="resume-contact" aria-label="Contact details">
                <li>
                  <Icon name="mapPin" size={15} />
                  <span>{profile.location}</span>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    onClick={() => trackEvent("contact_channel_click", { channel: "email" })}
                  >
                    <Icon name="mail" size={15} />
                    <span>{profile.email}</span>
                  </a>
                </li>
                <li>
                  <a href={profile.phoneHref}>
                    <Icon name="phone" size={15} />
                    <span>{profile.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    <Icon name="linkedin" size={15} />
                    <span>{profile.linkedinDisplay}</span>
                  </a>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    <Icon name="github" size={15} />
                    <span>{profile.githubDisplay}</span>
                  </a>
                </li>
                <li>
                  <a href={profile.portfolio} target="_blank" rel="noopener noreferrer">
                    <Icon name="globe" size={15} />
                    <span>vikas794.github.io</span>
                  </a>
                </li>
              </ul>
            </header>

            <section className="resume-section" aria-labelledby="resume-summary-title">
              <h2 id="resume-summary-title" className="resume-section-title">
                Summary
              </h2>
              <p>{profile.summary}</p>
            </section>

            <section className="resume-section" aria-labelledby="resume-experience-title">
              <h2 id="resume-experience-title" className="resume-section-title">
                Experience
              </h2>
              {experiences.map((role) => (
                <article className="resume-role-block" key={role.company}>
                  <div className="resume-role-head">
                    <div>
                      <h3 className="resume-role-title">{role.role}</h3>
                      <p className="resume-role-company">{role.company}</p>
                    </div>
                    <span className="resume-period mono">{role.period}</span>
                  </div>
                  <p className="resume-role-context">{role.context}</p>
                  {role.groups.map((group) => (
                    <div className="resume-group" key={group.label}>
                      <h4 className="resume-group-label">{group.label}</h4>
                      <ul className="resume-bullets">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {role.metricNote ? <p className="resume-note">{role.metricNote}</p> : null}
                  <p className="resume-tech">
                    <span className="resume-tech-label">Tech:</span> {role.tech.join(" · ")}
                  </p>
                </article>
              ))}
            </section>

            <section className="resume-section" aria-labelledby="resume-skills-title">
              <h2 id="resume-skills-title" className="resume-section-title">
                Technical Skills
              </h2>
              <div className="resume-skills-grid">
                {resumeSkillGroups.map((group) => (
                  <div className="resume-skill-row" key={group.label}>
                    <h3 className="resume-skill-label">{group.label}</h3>
                    <p className="resume-skill-items">{group.items}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="resume-section" aria-labelledby="resume-education-title">
              <h2 id="resume-education-title" className="resume-section-title">
                Education &amp; Certifications
              </h2>
              <div className="resume-two-col">
                <div>
                  <h3 className="resume-subhead">Education</h3>
                  <p className="resume-edu-degree">{profile.education.degree}</p>
                  <p className="resume-edu-meta">
                    {profile.education.school} · {profile.education.period} ·{" "}
                    {profile.education.grade}
                  </p>
                </div>
                <div>
                  <h3 className="resume-subhead">Certifications</h3>
                  <ul className="resume-certs">
                    {certifications.map((cert) => (
                      <li key={cert.name}>
                        <a href={cert.url} target="_blank" rel="noopener noreferrer">
                          <span>{cert.name}</span>
                          <Icon name="arrowUpRight" size={14} />
                        </a>
                        <span className="resume-cert-issuer">{cert.issuer}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}
