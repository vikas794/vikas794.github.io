import { Fragment } from "react";
import { atlas } from "../content/atlas";
import type { IconName } from "../content/types";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

const STACK_ICONS: Record<string, IconName> = {
  "Python 3.13": "python",
  FastAPI: "fastapi",
  Pydantic: "pydantic",
  React: "react",
  TypeScript: "typescript",
  Vite: "vite",
  Tailwind: "tailwindcss",
};

export function AtlasCard() {
  return (
    <article className="atlas-card" aria-labelledby="atlas-title">
      <div className="atlas-main">
        <div className="atlas-top">
          <span className="personal-badge">
            <Icon name="users" size={14} />
            {atlas.badge}
          </span>
        </div>

        <h3 className="atlas-title" id="atlas-title">
          {atlas.title}
          <span className="atlas-subtitle">AI content-analysis app for technical learning</span>
        </h3>

        <details className="more">
          <summary>What it does</summary>
        <p className="atlas-text">{atlas.overview}</p>
        <p className="atlas-text atlas-text-muted">{atlas.architecture}</p>
        </details>

        <ul className="atlas-stack" aria-label="Atlas personal project stack">
          {atlas.stack.map((item) => (
            <li className="atlas-chip" key={item}>
              <Icon name={STACK_ICONS[item] ?? "server"} size={16} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="atlas-metrics-note">
          <Icon name="info" size={15} />
          <span>{atlas.metricsNote}</span>
        </p>

        <a
          className="atlas-link"
          href={atlas.repo}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="github" size={18} />
          <span>github.com/vikas794/atlas</span>
          <Icon name="arrowUpRight" size={16} />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>

      <div className="atlas-side">
        <div className="endpoint-panel">
          <div className="endpoint-head">
            <span className="endpoint-title mono">Typed FastAPI endpoints</span>
          </div>
          <ul className="endpoint-list">
            {atlas.endpoints.map((endpoint) => (
              <li className="endpoint-row" key={`${endpoint.method}-${endpoint.path}`}>
                <span className={`method method-${endpoint.method.toLowerCase()} mono`}>
                  {endpoint.method}
                </span>
                <code className="endpoint-path">
                  {/* long paths may only break after a slash */}
                  {endpoint.path.split(/(?<=\/)/).map((part, index) => (
                    <Fragment key={index}>
                      {part}
                      <wbr />
                    </Fragment>
                  ))}
                </code>
              </li>
            ))}
          </ul>
          <p className="endpoint-foot">
            Run-scoped resources are addressed by <code className="inline-code">run_id</code>; domain
            pipeline modules stay behind the API surface.
          </p>
        </div>
      </div>
    </article>
  );
}

export function AtlasSection() {
  return (
    <section id="atlas" className="section atlas-section" aria-labelledby="atlas-section-title">
      <div className="container">
        <SectionHeader
          id="atlas-section-title"
          title="Atlas: learning how AI systems fit together"
        />
        <AtlasCard />
      </div>
    </section>
  );
}
