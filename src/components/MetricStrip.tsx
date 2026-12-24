import type { Metric } from "../content/caseStudies";

export function MetricStrip({ title, metrics }: { title: string; metrics: Metric[] }) {
  // Figures measured the same way say so once, under the strip.
  const shared = metrics.every((metric) => metric.note === metrics[0].note);
  return (
    <div>
      <ul className="metric-strip" aria-label={`Verified outcomes for ${title}`}>
        {metrics.map((metric) => (
          <li className="metric" key={metric.label}>
            <span className="metric-value">{metric.value}</span>
            <span className="metric-label">{metric.label}</span>
            {shared ? null : <span className="metric-note">{metric.note}</span>}
          </li>
        ))}
      </ul>
      {shared ? <p className="metric-note">All figures {metrics[0].note}.</p> : null}
    </div>
  );
}
