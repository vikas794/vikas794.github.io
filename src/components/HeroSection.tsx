import { Fragment, type CSSProperties } from "react";
import { profile } from "../content/profile";
import { trackEvent } from "../lib/analytics";
import { RouteMachine } from "./RouteMachine";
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
            <span>
              Azure-certified, based in Mumbai, open to remote or on-site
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
          <RouteMachine />
        </div>
      </div>

    </section>
  );
}
