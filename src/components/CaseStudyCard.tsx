import type { SyntheticEvent } from "react";
import type { CaseStudy } from "../content/caseStudies";
import { trackEvent } from "../lib/analytics";
import { CaseStudyVisual } from "./CaseStudyVisual";
import { CodeBlock } from "./CodeBlock";
import { Icon } from "./Icon";
import { MetricStrip } from "./MetricStrip";

export function CaseStudyCard({ study, brief = false }: { study: CaseStudy; brief?: boolean }) {
  const hasMetrics = study.metrics.length > 0;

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
            {decision.rejected ? (
              <span className="decision-alts">Over: {decision.rejected.join("; ")}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );

  const constraints = (
    <div className="case-block">
      <h4 className="case-block-label">Constraints</h4>
      <ul className="case-constraints">
        {study.constraints.map((constraint) => (
          <li key={constraint}>{constraint}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <article
      id={study.id}
      className={`case-study case-study-${study.tone}`}
      aria-labelledby={`${study.id}-title`}
    >
      <div className="case-head">
        <h3 id={`${study.id}-title`} className="case-title">
          {study.title}
        </h3>
        <p className="case-tags">
          <span className="topic-chip">{study.topic}</span>
          <span className="company-chip">{study.company}</span>
        </p>
      </div>

      <div className="case-study-visual">
        <CaseStudyVisual study={study} />
      </div>

      <div className="case-below">
        <div>
          <p className="case-problem">{study.problem}</p>
          <p className="case-stack">{study.stack}</p>
        </div>
        {/* No figures to show: the constraints take their place. */}
        {hasMetrics ? <MetricStrip title={study.title} metrics={study.metrics.slice(0, 3)} /> : constraints}
      </div>

      {brief ? null : decisions}

      <details className="drawer case-drawer" onToggle={handleToggle}>
        <summary className="drawer-summary">
          <span>{brief ? "Decisions and code" : "Code and details"}</span>
          <Icon name="chevronDown" size={18} />
        </summary>
        <div className="drawer-body case-drawer-body">
          {brief ? decisions : null}
          {hasMetrics ? constraints : null}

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

          {study.whatIdChange ? (
            <div className="next-block">
              <h5 className="next-label">
                <Icon name="spark" size={14} />
                What I&apos;d change next
              </h5>
              <p className="next-text">{study.whatIdChange}</p>
            </div>
          ) : null}
        </div>
      </details>
    </article>
  );
}
