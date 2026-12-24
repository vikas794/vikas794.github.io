import type { SyntheticEvent } from "react";
import type { CaseStudy } from "../content/caseStudies";
import { trackEvent } from "../lib/analytics";
import { CaseStudyVisual } from "./CaseStudyVisual";
import { CodeBlock } from "./CodeBlock";
import { Icon } from "./Icon";
import { MetricStrip } from "./MetricStrip";

const LINE_LABELS = { messages: "Messages line", data: "Data line", all: "All three lines" };

export function CaseStudyCard({
  study,
  index,
  brief = false,
}: {
  study: CaseStudy;
  index: number;
  brief?: boolean;
}) {
  const flip = index % 2 === 1;

  function handleToggle(event: SyntheticEvent<HTMLDetailsElement>) {
    if (event.currentTarget.open) {
      trackEvent("case_study_drawer_expand", { case_study_id: study.id });
    }
  }

  const decisions = (
    <div className="case-block">
      <h4 className="case-block-label">Architectural decisions</h4>
      <ul className="decision-list">
        {study.decisions.map((decision) => (
          <li className="decision" key={decision.decision}>
            <span className="decision-label">{decision.decision}</span>
            <span className="decision-chosen">{decision.chosen}</span>
            <span className="decision-alts">Over: {decision.rejected.join("; ")}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <article
      id={study.id}
      className={`case-study case-study-${study.line}${flip ? " case-study--flip" : ""}`}
      aria-labelledby={`${study.id}-title`}
    >
      <div className="case-study-body">
        <h3 id={`${study.id}-title`} className="case-title">
          {study.title}
        </h3>
        <p className="case-stack">{study.stack}</p>
        <p className="case-problem">{study.problem}</p>

        {brief ? null : decisions}

        <details className="drawer case-drawer" onToggle={handleToggle}>
          <summary className="drawer-summary">
            <span>
              {brief ? "Decisions, constraints and code" : "Constraints, code and next steps"}
            </span>
            <Icon name="chevronDown" size={18} />
          </summary>
          <div className="drawer-body case-drawer-body">
            {brief ? decisions : null}
        <div className="case-block">
          <h4 className="case-block-label">Constraints</h4>
          <ul className="case-constraints">
            {study.constraints.map((constraint) => (
              <li key={constraint}>{constraint}</li>
            ))}
          </ul>
        </div>

            {study.approach ? (
              <div>
                <h5 className="drawer-heading">5-step execution flow</h5>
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

            <div>
              <h5 className="drawer-heading">Simplified pattern</h5>
              <CodeBlock code={study.code} ariaLabel={`Simplified ${study.codeLanguage} code for ${study.title}`} />
              <p className="code-note">{study.codeNote}</p>
            </div>

            <div className="next-block">
              <h5 className="next-label">
                <Icon name="spark" size={14} />
                What I&apos;d change next
              </h5>
              <p className="next-text">{study.whatIdChange}</p>
            </div>
          </div>
        </details>
      </div>

      <div className="case-study-visual">
        <div className="case-kicker">
          <span className="line-chip">{LINE_LABELS[study.line]}</span>
          <span className="company-chip">{study.company}</span>
        </div>

        <CaseStudyVisual study={study} />

        <MetricStrip title={study.title} metrics={study.metrics.slice(0, 3)} />
      </div>
    </article>
  );
}
