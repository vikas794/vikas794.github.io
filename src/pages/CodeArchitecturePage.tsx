import { caseStudies } from "../content/caseStudies";
import { capabilities } from "../content/capabilities";
import { AtlasCard } from "../components/AtlasSection";
import { CaseStudyVisual } from "../components/CaseStudyVisual";
import { CodeBlock } from "../components/CodeBlock";
import { Icon } from "../components/Icon";
import { OpinionCards } from "../components/HowIWorkSection";
import { RequestPathScrolly } from "../components/RequestPathScrolly";
import { SectionHeader } from "../components/SectionHeader";

export function CodeArchitecturePage() {
  return (
    <main id="main" tabIndex={-1} className="page-architecture">
      <section className="arch-hero" aria-labelledby="arch-hero-title">
        <div className="container arch-hero-inner">
          <p className="eyebrow eyebrow-on-dark">Code &amp; System Architecture</p>
          <h1 id="arch-hero-title" className="arch-title">
            The architecture behind the outcomes.
          </h1>
          <p className="arch-lede">
            Expanded engineering notes for the three production case studies: full constraints,
            alternatives considered, chosen patterns, simplified code illustrations, the eight
            confirmed capabilities behind the platform work, and the personal project Atlas.
          </p>
          <nav className="arch-anchors" aria-label="On this page">
            <a href="#arch-request-path">Request path</a>
            <a href="#arch-case-studies">Case studies</a>
            <a href="#arch-capabilities">Capabilities</a>
            <a href="#arch-atlas">Atlas</a>
            <a href="#arch-how-i-work">How I work</a>
          </nav>
        </div>
      </section>

      <RequestPathScrolly />

      <section
        id="arch-case-studies"
        className="section arch-section"
        aria-labelledby="arch-case-studies-title"
      >
        <div className="container">
          <SectionHeader
            id="arch-case-studies-title"
            eyebrow="01 — Deep dives"
            title="Architectural case studies"
            lede="Every figure below is paired with how it was measured. Where a claim could not be substantiated, it is not shown."
          />

          <div className="arch-case-list">
            {caseStudies.map((study) => (
              <article className="arch-case" id={`arch-${study.id}`} key={study.id}>
                <header className="arch-case-head">
                  <div>
                    <span className="case-number">Case Study {study.number}</span>
                    <h3 className="arch-case-title">{study.title}</h3>
                    <p className="arch-case-company">
                      <span className="company-chip">{study.company}</span>
                    </p>
                    <p className="case-stack">{study.stack}</p>
                  </div>
                </header>

                <ul className="metric-strip" aria-label={`Verified outcomes for ${study.title}`}>
                  {study.metrics.map((metric) => (
                    <li className="metric" key={metric.label}>
                      <span className="metric-value">{metric.value}</span>
                      <span className="metric-label">{metric.label}</span>
                      <span className="metric-note">{metric.note}</span>
                    </li>
                  ))}
                </ul>

                <div className="arch-case-grid">
                  <div className="arch-col">
                    <h4 className="arch-label">Problem</h4>
                    <p className="case-problem">{study.problem}</p>

                    <h4 className="arch-label">Constraints</h4>
                    <ul className="arch-constraint-list">
                      {study.constraints.map((constraint) => (
                        <li key={constraint}>{constraint}</li>
                      ))}
                    </ul>

                    <h4 className="arch-label">Visual flow</h4>
                    <div className="arch-visual">
                      <CaseStudyVisual study={study} queryIdPrefix="arch" />
                    </div>
                  </div>

                  <div className="arch-col">
                    <h4 className="arch-label">Alternatives considered → chosen</h4>
                    <div className="arch-decisions">
                      {study.decisions.map((decision) => (
                        <div className="arch-decision" key={decision.decision}>
                          <span className="decision-label">{decision.decision}</span>
                          <p className="arch-decision-chosen">{decision.chosen}</p>
                          <ul className="arch-rejected">
                            <li>Rejected: {decision.optionA}</li>
                            <li>Rejected: {decision.optionB}</li>
                          </ul>
                        </div>
                      ))}
                    </div>

                    {study.approach ? (
                      <div className="arch-approach">
                        <h4 className="arch-label">Execution flow</h4>
                        <ol className="flow-steps">
                          {study.approach.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                        {study.verification ? (
                          <p className="verification-line">
                            <Icon name="shield" size={15} />
                            {study.verification}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="arch-code-wrap">
                  <h4 className="arch-label">Simplified pattern</h4>
                  <CodeBlock
                    code={study.code}
                    ariaLabel={`Simplified ${study.codeLanguage} code for ${study.title}`}
                  />
                  <p className="code-note">{study.codeNote}</p>
                </div>

                <div className="next-block">
                  <h5 className="next-label">
                    <Icon name="spark" size={14} />
                    What I&apos;d change next
                  </h5>
                  <p className="next-text">{study.whatIdChange}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="arch-capabilities"
        className="section arch-capabilities"
        aria-labelledby="arch-capabilities-title"
      >
        <div className="container">
          <SectionHeader
            id="arch-capabilities-title"
            eyebrow="02 — Platform work"
            title="Confirmed production capabilities"
            lede="Eight capabilities I have built and shipped. Each card describes the mechanism, not a marketing abstraction."
          />

          <div className="cap-grid">
            {capabilities.map((capability, index) => (
              <article className="cap-card" key={capability.id}>
                <div className="cap-top">
                  <span className="cap-icon" aria-hidden="true">
                    <Icon name={capability.icon} size={20} />
                  </span>
                  <span className="cap-index mono">0{index + 1}</span>
                </div>
                <h3 className="cap-title">{capability.title}</h3>
                <p className="cap-text">{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="arch-atlas" className="section atlas-section" aria-labelledby="arch-atlas-title">
        <div className="container">
          <SectionHeader
            id="arch-atlas-title"
            eyebrow="03 — Personal project"
            title="Atlas: personal work"
            lede="A solo-built application for technical learning. It is not client work and no performance metrics are claimed for it."
          />
          <AtlasCard />
        </div>
      </section>

      <section
        id="arch-how-i-work"
        className="section how-i-work"
        aria-labelledby="arch-how-i-work-title"
      >
        <div className="container">
          <SectionHeader
            id="arch-how-i-work-title"
            eyebrow="04 — Engineering judgment"
            title="How I work"
            lede="The full versions of the four principles that decide how I design, review, and ship backend code."
          />
          <OpinionCards detailed />
        </div>
      </section>
    </main>
  );
}
