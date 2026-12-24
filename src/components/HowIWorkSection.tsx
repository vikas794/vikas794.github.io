import { opinions } from "../content/howIWork";
import { SectionHeader } from "./SectionHeader";

export function OpinionCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="opinions-grid">
      {opinions.map((opinion) => (
        <article className="opinion-card" key={opinion.number}>
          <div className="opinion-top">
            <span className="opinion-label">{opinion.label}</span>
          </div>
          <h3 className="opinion-title">{opinion.title}</h3>
          {detailed ? (
            <p className="opinion-text">{opinion.text}</p>
          ) : (
            <>
              <p className="opinion-text">{opinion.short}</p>
              <details className="more">
                <summary>Why</summary>
                <p className="opinion-text">{opinion.text}</p>
              </details>
            </>
          )}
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
          title="About Vikas Jaiswal"
          lede="I am a Java Spring Boot backend developer in Mumbai. This page covers how I work, what I use, and the questions people ask before they hire me."
        />
        <OpinionCards />
      </div>
    </section>
  );
}
