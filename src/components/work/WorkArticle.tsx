import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Work } from "../../content/works";
import { LiveDataDemo, RolesDemo, SqlDemo } from "../map/Demos";

const DEMOS = { data: LiveDataDemo, roles: RolesDemo, sql: SqlDemo } as const;

// One case-study card, used in the home stack and on /projects/. The demo is
// only drawn on the list page, where there is room for it.
export default function WorkArticle({ w, as: H = "h3", demo = false }: { w: Work; as?: "h2" | "h3"; demo?: boolean }) {
  const Demo = demo && w.demo ? DEMOS[w.demo] : null;
  return (
    <article className="wk-card" data-tone={w.tone} id={demo ? w.id : undefined} aria-labelledby={`${w.id}-h`}>
      <p className="wk-kind">
        {w.kind}
        {w.context && <> · {w.context}</>}
      </p>
      <H id={`${w.id}-h`} className="wk-title">{w.title}</H>
      <dl className="wk-body">
        <div>
          <dt>Problem</dt>
          <dd>{w.problem}</dd>
        </div>
        <div>
          <dt>What I did</dt>
          <dd>{w.how}</dd>
        </div>
        {w.results && (
          <div>
            <dt>Result</dt>
            <dd>
              {w.results.map((r) => (
                <span key={r.metric} className="wk-result">
                  <b>{r.value}</b> {r.metric}
                </span>
              ))}
            </dd>
          </div>
        )}
      </dl>
      {Demo && <Demo />}
      {w.stack && <p className="wk-tags">{w.stack}</p>}
      {(!demo || !w.href.includes("#")) && (
        <Link to={w.href} className="wk-open">
          {w.href.includes("#") ? "Open this case study" : "Read the full write-up"}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
