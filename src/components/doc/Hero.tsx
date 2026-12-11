import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { profile } from "../../content/profile";
import { proofStrip } from "../../content/projects";
import Magnetic from "../Magnetic";
import Roll from "../Roll";
import SignalField from "../signal/SignalField";
import LocalTime from "../signal/LocalTime";
import MediaLoop from "../signal/MediaLoop";
import { media } from "../../content/media";

// The flagship result is drawn, not tiled: the field behind the headline is
// the market-tick fan-out, and its caption is the linked, measured claim.
const heroStat = proofStrip[0];

// Lines of the headline. Joined with spaces they are exactly profile.headline,
// which stays the h1's accessible name.
const LINES = [
  <>I build the backends</>,
  <>
    that move <em>money,</em>
  </>,
  <>
    <em>data,</em> and messages
  </>,
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="home-hero" className="hero">
      <div className="site-wrap hero-inner">
        <div className="hero-meta rise" style={{ "--d": "60ms" } as CSSProperties}>
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>
          <LocalTime />
        </div>

        <h1 id="home-hero" className="t-mega hero-title" aria-label={profile.headline}>
          {LINES.map((line, i) => (
            <span key={i} className="line">
              <span className="line-in" style={{ "--d": `${140 + i * 90}ms` } as CSSProperties}>
                {line}
              </span>
              {i < LINES.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <SignalField>
          <MediaLoop src={media.hero} />
          <Link to={`/projects/${heroStat.slug}/`} className="signal-caption group" data-cursor="Read">
            <span className="signal-caption-num tabular">{heroStat.value}</span>
            <span className="signal-caption-label">{heroStat.label}</span>
            <span className="signal-caption-more">
              How this works
              <ArrowRight size={14} aria-hidden="true" />
            </span>
          </Link>
        </SignalField>

        <div className="hero-foot rise" style={{ "--d": "520ms" } as CSSProperties}>
          <p className="hero-lede">
            I&apos;m {profile.firstName}, a Java Spring Boot developer in {profile.locality}. For{" "}
            {profile.experienceYears}+ years I&apos;ve built secure, fast services for{" "}
            {profile.domains.join(", ").toLowerCase()}, and I measure what I ship.
          </p>
          <div className="hero-actions">
            <Magnetic>
              <Link to="/projects/" className="btn btn-primary btn-lg group no-underline">
                <Roll>Read the case studies</Roll>
                <ArrowRight size={18} aria-hidden="true" className="btn-arrow" />
              </Link>
            </Magnetic>
            <Link to="/resume/" className="btn btn-ghost btn-lg no-underline">
              Résumé
            </Link>
          </div>
        </div>
      </div>

      <a href="#approach" className="scroll-cue" aria-label="Scroll to how I work">
        <ArrowDown size={14} aria-hidden="true" />
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}
