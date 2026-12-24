import type { PointerEvent } from "react";
import { profile } from "../content/profile";
import { trackEvent } from "../lib/analytics";
import { Icon } from "./Icon";

// Every carriage is a payload from the work described on this site.
const LINES = [
  { id: "money", label: "Money", cars: ["order placed", "stop-loss hit", "wallet top-up", "GST invoice", "payout PDF"] },
  { id: "data", label: "Data", cars: ["health record", "CSV import", "batch saved", "report ready"] },
  { id: "messages", label: "Messages", cars: ["market tick", "WhatsApp alert", "push notice", "email sent", "webhook in", "SMS queued"] },
];

const BRAKE_MS = 700;

// Ease the train on a line to a new speed: 0 brakes it, 1 lets it leave.
// Without a running animation (reduced motion) there is nothing to change.
function setSpeed(event: PointerEvent<HTMLElement>, target: number) {
  const line = event.currentTarget;
  const train = line.querySelector(".train")?.getAnimations()[0];
  if (!train) return;
  const from = train.playbackRate;
  const started = performance.now();
  const run = String(started);
  line.dataset.run = run;
  const step = (now: number) => {
    if (line.dataset.run !== run) return;
    const t = Math.min(Math.max((now - started) / BRAKE_MS, 0), 1);
    train.playbackRate = from + (target - from) * (1 - (1 - t) ** 3);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function HeroSection() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-board container">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            <span>Vikas</span> <span>Jaiswal</span>
          </h1>
          <p className="hero-role">{profile.role} in Mumbai, {profile.experienceYears} years.</p>
          <p className="hero-sub">
            {profile.headline} {profile.now}
          </p>

          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href={`mailto:${profile.email}`}
              onClick={() => trackEvent("contact_channel_click", { channel: "email" })}
            >
              <Icon name="mail" size={18} />
              <span>Email me</span>
            </a>
            <a className="btn btn-secondary" href="/resume/">
              <Icon name="fileText" size={18} />
              <span>Read résumé</span>
            </a>
            <a className="btn btn-ghost" href="#case-studies">
              <span>See my work</span>
              <Icon name="arrowDown" size={18} />
            </a>
          </div>
        </div>
      </div>

      <picture className="hero-portrait">
        <source srcSet="/media/portrait-day-640.avif" type="image/avif" />
        <img
          src="/media/portrait-day-640.webp"
          alt="Vikas Jaiswal, Java Spring Boot backend developer in Mumbai"
          width={640}
          height={785}
          fetchPriority="high"
        />
      </picture>

      <div
        className="hero-lines"
        role="img"
        aria-label="Three railway lines carry money, data and messages past the platform."
      >
        {LINES.map((line) => (
          <div
            key={line.id}
            className={`line line-${line.id}`}
            onPointerEnter={(event) => setSpeed(event, 0)}
            onPointerLeave={(event) => setSpeed(event, 1)}
          >
            <div className="line-depart">
              <div className="train">
                {[...line.cars, ...line.cars].map((car, index) => (
                  <span className="car" key={index}>
                    {car}
                  </span>
                ))}
              </div>
            </div>
            <span className="line-sign">
              <span>{line.label}</span>
              <span>Held</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
