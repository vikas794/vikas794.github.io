import { ArrowRight, Download, Mail } from "lucide-react";
import { Link } from "react-router";
import { profile } from "../../content/profile";
import { caseStudies, proofStrip } from "../../content/projects";
import { experiences } from "../../content/experience";
import { skillLedger } from "../../content/skills";
import { logoNames } from "../../content/scenes";
import TechLogo from "../TechLogo";
import { RESUME_PDF } from "../layout/Header";

// Same home page without the film: about two screens, no motion.
const PROOFS = [proofStrip[0], proofStrip[3], proofStrip[1]];

export default function QuickView() {
  return (
    <div className="fm-quick">
      <div className="fm-wrap">
        <h1 className="fm-h1 fm-h1-quick">
          {profile.role}, <em>{profile.experienceYears}+ years.</em>
        </h1>
        <p className="fm-lede">{profile.headline}. {profile.availability}.</p>

        <h2 className="fm-h3">What can he prove?</h2>
        <ul className="fm-proofs">
          {PROOFS.map((p) => (
            <li key={p.label}>
              <Link to={`/projects/${p.slug}/`} className="fm-proof">
                <strong>{p.value}</strong>
                <span>{p.label}</span>
                <small>{p.method}</small>
              </Link>
            </li>
          ))}
        </ul>

        <div className="fm-quick-cols">
          <section aria-labelledby="q-projects">
            <h2 id="q-projects" className="fm-h3">What has he built?</h2>
            <ul className="fm-list">
              {caseStudies.map((c) => (
                <li key={c.slug}>
                  <Link to={`/projects/${c.slug}/`}>{c.title}</Link>
                  <small>{c.context}</small>
                </li>
              ))}
            </ul>
            <Link to="/projects/" className="fm-link">All projects <ArrowRight size={16} aria-hidden="true" /></Link>
          </section>

          <section aria-labelledby="q-exp">
            <h2 id="q-exp" className="fm-h3">Where has he worked?</h2>
            <ol className="fm-rows fm-rows-tight">
              {experiences.map((e) => (
                <li key={e.company}>
                  <span className="fm-row-role">{e.role}</span>
                  <span className="fm-row-co">{e.company.split(" · ")[0]}</span>
                  <span className="fm-row-when">{e.period}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section aria-labelledby="q-skills">
          <h2 id="q-skills" className="fm-h3">What does he use?</h2>
          <dl className="fm-skills">
            {skillLedger.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="fm-logos" aria-label="Technologies">
            {logoNames.map((n) => (
              <TechLogo key={n} name={n} />
            ))}
          </ul>
        </section>

        <div className="fm-actions">
          <a href={`mailto:${profile.email}`} className="fm-btn fm-btn-primary fm-btn-lg">
            <Mail size={18} aria-hidden="true" />
            Email me
          </a>
          <a href={RESUME_PDF} download className="fm-btn fm-btn-ghost fm-btn-lg">
            <Download size={18} aria-hidden="true" />
            Résumé
          </a>
        </div>
      </div>
    </div>
  );
}
