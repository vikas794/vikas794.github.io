import { useEffect, useState } from "react";
import { Link } from "react-router";
import { subscribeScroll } from "../../motion/scrollState";
import type { CaseStudy } from "../../content/projects";
import FanoutDiagram from "../../diagrams/FanoutDiagram";
import OauthStrip from "../../diagrams/OauthStrip";
import CodeBlock from "./CodeBlock";
import ProjectVisual from "../signal/ProjectVisual";
import Reveal, { RevealItem } from "../Reveal";
import HeadlineReveal from "../HeadlineReveal";

const TOC = [
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "architecture", label: "Architecture" },
  { id: "critical-path", label: "Critical path" },
  { id: "approach", label: "Approach" },
  { id: "decisions", label: "Decisions" },
  { id: "code", label: "Code" },
  { id: "results", label: "Results" },
  { id: "differently", label: "Differently" },
];

export function CaseStudyHeader({ study }: { study: CaseStudy }) {
  return (
    <Reveal>
      <RevealItem>
        <p className="margin-num text-4xl md:text-5xl" aria-hidden="true">{study.number}</p>
        <HeadlineReveal id="case-h1" text={study.title} className="t-display mt-4 max-w-[20ch]" />
        <p className="prose mt-6">{study.summary}</p>
        <div className="case-visual">
          <ProjectVisual slug={study.slug} />
        </div>
        <dl className="ledger mt-8 max-w-evidence">
          <div>
            <dt>Stack</dt>
            <dd>{study.stack}</dd>
          </div>
          <div>
            <dt>Updated</dt>
            <dd>{study.updated}</dd>
          </div>
        </dl>
      </RevealItem>
    </Reveal>
  );
}

export function CaseStudyToc({
  toc,
}: {
  toc: { id: string; label: string }[];
}) {
  const [active, setActive] = useState<string | null>(null);

  // Highlight the section being read: the last heading that has crossed
  // 30% of the way down the viewport. Updates only when it changes.
  useEffect(() => {
    const ids = toc.map((t) => t.id);
    const apply = () => {
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    apply();
    return subscribeScroll(apply);
  }, [toc]);

  return (
    <nav className="rail-meta" aria-label="On this page">
      {toc.map((t) => (
        <a
          key={t.id}
          href={`#${t.id}`}
          className="toc-link block py-1 no-underline hover:text-accent hover:underline"
          aria-current={active === t.id ? "location" : undefined}
        >
          {t.label}
        </a>
      ))}
    </nav>
  );
}

export function CaseStudyConstraints({ constraints }: { constraints: string[] }) {
  return (
    <section aria-labelledby="constraints" className="mt-10">
      <h2 id="constraints" className="sec-title">
        Constraints
      </h2>
      <ul className="mt-4 max-w-prose list-disc pl-5 text-small leading-relaxed">
        {constraints.map((c) => (
          <li key={c} className="mt-1">
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CaseStudyApproach({ steps }: { steps: string[] }) {
  return (
    <section aria-labelledby="approach" className="mt-10">
      <h2 id="approach" className="sec-title">
        How it was done
      </h2>
      <ol className="mt-4 max-w-prose list-decimal pl-5 text-small leading-relaxed">
        {steps.map((s) => (
          <li key={s} className="mt-2">
            {s}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CaseStudyDecisionsTable({ decisions }: { decisions: CaseStudy["decisions"] }) {
  return (
    <section aria-labelledby="decisions" className="mt-10">
      <h2 id="decisions" className="sec-title">
        Decisions and trade-offs
      </h2>
      <div
        className="mt-4 max-w-evidence overflow-x-auto border border-rule"
        tabIndex={0}
        role="region"
        aria-label="Decisions and trade-offs"
      >
        <table className="wide-scroll w-full text-left text-small">
          <caption className="sr-only">Decisions and trade-offs</caption>
          <thead>
            <tr className="border-b border-rule bg-paper-2 font-mono text-xs text-ink-3">
              <th scope="col" className="px-4 py-3 font-medium">Decision</th>
              <th scope="col" className="px-4 py-3 font-medium">Option A</th>
              <th scope="col" className="px-4 py-3 font-medium">Option B</th>
              <th scope="col" className="px-4 py-3 font-medium">Chosen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {decisions.map((d) => (
              <tr key={d.decision}>
                <td className="px-4 py-3 font-medium">{d.decision}</td>
                <td className="px-4 py-3 text-ink-2">{d.optionA}</td>
                <td className="px-4 py-3 text-ink-2">{d.optionB}</td>
                <td className="px-4 py-3">{d.chosen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function CaseStudyCodeExcerpt({ code }: { code: NonNullable<CaseStudy["code"]> }) {
  return (
    <section aria-labelledby="code" className="mt-10">
      <h2 id="code" className="sec-title">
        Code that mattered
      </h2>
      <Reveal>
        <RevealItem>
          <CodeBlock code={code} />
        </RevealItem>
      </Reveal>
    </section>
  );
}

export function CaseStudyResultsTable({ outcomes }: { outcomes: CaseStudy["outcomes"] }) {
  return (
    <section aria-labelledby="results" className="mt-10">
      <h2 id="results" className="sec-title" tabIndex={-1}>
        Results
      </h2>
      <div
        className="mt-4 max-w-evidence overflow-x-auto border border-rule"
        tabIndex={0}
        role="region"
        aria-label="Results, before and after"
      >
        <table className="wide-scroll w-full text-left text-small">
          <caption className="sr-only">Results, before and after</caption>
          <thead>
            <tr className="border-b border-rule bg-paper-2 font-mono text-xs text-ink-3">
              <th scope="col" className="px-4 py-3 font-medium">Metric</th>
              <th scope="col" className="px-4 py-3 font-medium">Before</th>
              <th scope="col" className="px-4 py-3 font-medium">After</th>
              <th scope="col" className="px-4 py-3 font-medium">How measured</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {outcomes.map((o) => (
              <tr key={o.metric}>
                <td className="px-4 py-3 font-medium">{o.metric}</td>
                <td className="px-4 py-3 text-ink-2">{o.before}</td>
                <td className="px-4 py-3 text-ink-2">{o.after}</td>
                <td className="px-4 py-3 font-mono text-xs text-ink-3">{o.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function CaseStudyRetrospective({ text }: { text: string }) {
  return (
    <section aria-labelledby="differently" className="mt-10">
      <h2 id="differently" className="sec-title">
        What I&apos;d do differently
      </h2>
      <p className="prose mt-4">{text}</p>
    </section>
  );
}

// Nine fixed blocks, sticky TOC in the rail. A number without a stated
// method reads as invented; "what I'd do differently" is the seniority signal.
export default function CaseStudyView({ study }: { study: CaseStudy }) {
  const hasDiagram = study.diagram === "fanout";
  const visibleToc = TOC.filter(
    (t) =>
      (t.id !== "architecture" && t.id !== "critical-path" && t.id !== "code" && t.id !== "approach") ||
      (hasDiagram && (t.id === "architecture" || t.id === "critical-path")) ||
      (t.id === "code" && study.code) ||
      (t.id === "approach" && study.approach)
  );

  return (
    <article className="site-wrap page-wrap">
      <a href="#results" className="skip-link">
        Skip to results
      </a>

      <CaseStudyHeader study={study} />

      <div className="rail mt-12">
        <CaseStudyToc toc={visibleToc} />

        <div className="sec-scope min-w-0">
          <section aria-labelledby="problem">
            <h2 id="problem" className="sec-title">
              The problem
            </h2>
            <p className="prose mt-4">{study.problem}</p>
          </section>

          <CaseStudyConstraints constraints={study.constraints} />

          {hasDiagram && (
            <>
              <section aria-labelledby="architecture" className="mt-10">
                <h2 id="architecture" className="sec-title">
                  Architecture
                </h2>
                <FanoutDiagram />
              </section>
              <section aria-labelledby="critical-path" className="mt-10">
                <h2 id="critical-path" className="sec-title">
                  The critical path
                </h2>
                <OauthStrip />
              </section>
            </>
          )}

          {study.approach && <CaseStudyApproach steps={study.approach} />}

          <CaseStudyDecisionsTable decisions={study.decisions} />

          {study.code && <CaseStudyCodeExcerpt code={study.code} />}

          <CaseStudyResultsTable outcomes={study.outcomes} />

          <CaseStudyRetrospective text={study.whatIdDoDifferently} />

          <p className="mt-12 border-t border-rule pt-6">
            <Link to="/projects/">Back to projects</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
