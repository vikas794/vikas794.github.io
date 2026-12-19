import { certifications } from "../content/certifications";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="section certifications"
      aria-labelledby="certifications-title"
    >
      <div className="container">
        <SectionHeader
          id="certifications-title"
          eyebrow="08 — Verified credentials"
          title="Certifications"
          lede="Three credentials, each linked to its public verification page. Azure is the cloud I am certified on; AWS S3 and Parameter Store are tools I have used in production."
        />

        <ul className="cert-grid">
          {certifications.map((cert) => (
            <li className="cert-card" key={cert.name}>
              <div className="cert-top">
                <span className="cert-icon" aria-hidden="true">
                  <Icon name={cert.icon} size={20} />
                </span>
                <span className="cert-issuer">{cert.issuer}</span>
              </div>
              <h3 className="cert-name">{cert.name}</h3>
              <a
                className="cert-link"
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="badgeCheck" size={16} />
                <span>Verify credential</span>
                <Icon name="arrowUpRight" size={15} />
                <span className="sr-only">for {cert.shortName} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
