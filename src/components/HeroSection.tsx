import { Fragment, type CSSProperties } from "react";
import { profile } from "../content/profile";
import { opinions } from "../content/howIWork";
import { trackEvent } from "../lib/analytics";
import { HeroRequestSimulation } from "./HeroRequestSimulation";
import { Icon } from "./Icon";

interface HeroWord {
  text: string;
  token?: "orange" | "blue" | "emerald";
}

const HEADLINE_WORDS: HeroWord[] = [
  { text: "I" },
  { text: "build" },
  { text: "the" },
  { text: "backends" },
  { text: "that" },
  { text: "move" },
  { text: "money,", token: "orange" },
  { text: "data,", token: "blue" },
  { text: "and" },
  { text: "messages.", token: "emerald" },
];

export function HeroSection() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-credential">
            <span className="pulse-dot" aria-hidden="true" />
            <span>
              Azure-Certified Java Backend Developer • Open to Remote, Hybrid &amp; On-site Roles (Mumbai)
            </span>
          </p>

          <h1 id="hero-title" className="hero-title">
            {HEADLINE_WORDS.map((word, index) => (
              <Fragment key={word.text}>
                {index > 0 ? " " : null}
                <span className="hero-word" style={{ "--i": index } as CSSProperties}>
                  {word.token ? (
                    <span className={`hero-hl hero-hl-${word.token} hero-token-${word.token}`}>
                      {word.text}
                      <span className="hero-token-rail" aria-hidden="true" />
                    </span>
                  ) : (
                    word.text
                  )}
                </span>
              </Fragment>
            ))}
          </h1>

          <p className="hero-sub">{profile.subHeadline}</p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={`mailto:${profile.email}`}
              onClick={() => trackEvent("contact_channel_click", { channel: "email" })}
            >
              <Icon name="mail" size={18} />
              <span>Email Me</span>
            </a>
            <a className="btn btn-secondary" href="/resume/">
              <Icon name="download" size={18} />
              <span>View &amp; Download Résumé</span>
            </a>
            <a className="btn btn-ghost" href="#case-studies">
              <span>See Production Proof</span>
              <Icon name="arrowDown" size={18} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <HeroRequestSimulation />
          <div className="hero-visual-foot">
            <span className="mono">Request path</span>
            <span className="hero-visual-arrow" aria-hidden="true">
              →
            </span>
            <span>Ingress, JWT, async work and persistence — the four places backends actually break.</span>
          </div>
        </div>
      </div>

      <div className="container hero-foot">
        <div className="hero-foot-meta">
          <dl className="hero-stats" aria-label="Verified highlights">
            <div>
              <dt>Production Java since</dt>
              <dd className="mono">Feb 2022 · 5+ yrs</dd>
            </div>
            <div>
              <dt>Multi-tenant modules hardened</dt>
              <dd className="mono">30+</dd>
            </div>
            <div>
              <dt>Concurrent live sessions fanned out</dt>
              <dd className="mono">1 socket → 1000s</dd>
            </div>
          </dl>

          <details className="drawer hero-drawer">
            <summary className="drawer-summary">
              <span>How I Work &amp; Architecture Philosophy</span>
              <Icon name="chevronDown" size={18} />
            </summary>
            <div className="drawer-body hero-drawer-body">
              <ol className="hero-drawer-list">
                {opinions.map((opinion) => (
                  <li key={opinion.number}>
                    <span className="hero-drawer-num mono">{opinion.number}</span>
                    <span>
                      <strong>{opinion.title}.</strong> {opinion.short}
                    </span>
                  </li>
                ))}
              </ol>
              <a className="text-link text-link-dark" href="/code-architecture/">
                Read the full architecture ledger
                <Icon name="arrowUpRight" size={16} />
              </a>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
