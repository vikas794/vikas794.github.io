import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { CaseStudy } from "../../content/projects";
import ProjectVisual from "../signal/ProjectVisual";

// Large alternating showcases, used on Home and on Projects so the two never
// drift apart. The title link stretches over the whole article, so the visual
// is clickable without being a second link in the tab order.
export default function WorkShowcase({ studies, as: Heading = "h3" }: { studies: CaseStudy[]; as?: "h2" | "h3" }) {
  return (
    <div className="works">
      {studies.map((c, i) => (
        <article key={c.slug} className="work" data-flip={i % 2 === 1 ? "true" : undefined}>
          <div className="work-media">
            <ProjectVisual slug={c.slug} />
          </div>
          <div className="work-body">
            <p className="work-index tabular">
              {c.number} <span aria-hidden="true">/</span> {String(studies.length).padStart(2, "0")}
            </p>
            <Heading className="work-title">
              <Link to={`/projects/${c.slug}/`} className="work-link no-underline" data-cursor="Read">
                {c.title}
              </Link>
            </Heading>
            <p className="work-context">{c.context}</p>
            <p className="work-summary">{c.summary}</p>
            <dl className="work-results">
              {c.outcomes.slice(0, 2).map((o) => (
                <div key={o.metric}>
                  <dt>{o.metric}</dt>
                  <dd className="tabular">{o.after}</dd>
                </div>
              ))}
            </dl>
            <p className="work-stack">{c.stack}</p>
            <span className="work-cta" aria-hidden="true">
              Read the case study <ArrowUpRight size={16} />
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
