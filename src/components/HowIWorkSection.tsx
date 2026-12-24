import { opinions } from "../content/howIWork";
import { SectionHeader } from "./SectionHeader";

export function OpinionCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="opinions-grid">
      {opinions.map((opinion) => (
        <article className="opinion-card" key={opinion.number}>
          <div className="opinion-top">
            <span className="opinion-number mono">{opinion.number}</span>
            <span className="opinion-label">{opinion.label}</span>
          </div>
          <h3 className="opinion-title">{opinion.title}</h3>
          <details className="more">
            <summary>Why</summary>
            <p className="opinion-text">{opinion.text}</p>
          </details>
          {detailed ? (
            <p className="opinion-short">
              <span className="mono">In one line:</span> {opinion.short}
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function HowIWorkSection({ level }: { level?: 1 | 2 }) {
  return (
    <section id="how-i-work" className="section how-i-work" aria-labelledby="how-i-work-title">
      <div className="container">
        <SectionHeader
          id="how-i-work-title"
          level={level}
          title="How I work"
        />
        <OpinionCards />
      </div>
    </section>
  );
}
