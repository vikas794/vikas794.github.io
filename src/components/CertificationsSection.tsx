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
        <SectionHeader id="certifications-title" title="Certifications" />

        <ul className="cert-list">
          {certifications.map((cert) => (
            <li key={cert.name}>
              <h3 className="cert-name">{cert.name}</h3>
              <span className="cert-issuer">{cert.issuer}</span>
              <a className="text-link" href={cert.url} target="_blank" rel="noopener noreferrer">
                <span>Verify credential</span>
                <Icon name="arrowUpRight" size={16} />
                <span className="sr-only">for {cert.shortName} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
