import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { profile } from "../../content/profile";
import Magnetic from "../Magnetic";
import CopyEmail from "../CopyEmail";

const SOCIAL = profile.channels.filter((c) => c.id !== "email");

// Hiring managers end here: the headline says what I want, the address is
// set large and one tap away, and every other channel sits under it.
export default function ClosingCta() {
  return (
    <section id="contact" aria-labelledby="contact-cta" className="section close">
      <div className="site-wrap">
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          {profile.availability}
        </p>
        <h2 id="contact-cta" className="close-title">
          Hiring a backend engineer? <em>Let&apos;s talk.</em>
        </h2>
        <div className="close-grid">
          <p className="close-lede">
            I&apos;m looking for Java backend work, remote or hybrid from Mumbai, on a team where correctness,
            security and speed matter.
          </p>
          <div className="close-actions">
            <a href={`mailto:${profile.email}`} className="close-email no-underline" data-cursor="Write">
              {profile.email}
              <ArrowUpRight aria-hidden="true" className="close-email-arrow" />
            </a>
            <div className="close-buttons">
              <Magnetic>
                <CopyEmail email={profile.email} />
              </Magnetic>
              <Link to="/contact/" className="btn btn-ghost group no-underline">
                More ways to reach me
                <ArrowRight size={16} aria-hidden="true" className="btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
        <ul className="socials" aria-label="Elsewhere">
          {SOCIAL.map((c) => (
            <li key={c.id}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="social no-underline">
                <span>{c.label}</span>
                <span className="social-value">{c.value}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
