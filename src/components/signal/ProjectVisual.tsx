import type { CSSProperties } from "react";
import { media } from "../../content/media";
import MediaLoop from "./MediaLoop";

// One drawn "thumbnail" per case study, made from what the project does
// rather than a screenshot it does not have. Decorative: the article text
// carries every fact. CSS loops pause under reduced motion.

const FAN = Array.from({ length: 11 }, (_, i) => 22 + i * 25.6);

function Fanout() {
  return (
    <svg viewBox="0 0 400 300" className="pv-svg">
      <line x1="0" y1="150" x2="92" y2="150" className="pv-line pv-strong" />
      <line x1="0" y1="150" x2="92" y2="150" className="pv-flow pv-feed" pathLength={100} />
      {FAN.map((y, i) => {
        const d = `M92 150 C 170 150, 230 ${y}, 372 ${y}`;
        return (
          <g key={y}>
            <path d={d} className="pv-line" />
            <path d={d} className="pv-flow" style={{ "--i": i } as CSSProperties} pathLength={100} />
            <rect x="372" y={y - 4} width="8" height="8" className="pv-node" />
          </g>
        );
      })}
      <circle cx="92" cy="150" r="7" className="pv-dot" />
      <circle cx="92" cy="150" r="7" className="pv-ring" />
    </svg>
  );
}

const LANES = [70, 150, 230];

function Pipeline() {
  return (
    <svg viewBox="0 0 400 300" className="pv-svg">
      {LANES.map((y) => (
        <line key={y} x1="0" y1={y} x2="400" y2={y} className="pv-line" />
      ))}
      <rect x="196" y="32" width="8" height="236" className="pv-gate" />
      {LANES.flatMap((y, l) =>
        [0, 1, 2].map((k) => (
          <rect
            key={`${l}-${k}`}
            x="-40"
            y={y - 9}
            width="34"
            height="18"
            className="pv-record"
            style={{ "--i": l * 3 + k } as CSSProperties}
          />
        ))
      )}
    </svg>
  );
}

function Parameterize() {
  return (
    <div className="pv-code" aria-hidden="true">
      <p className="pv-code-row pv-before">
        <span>where o.status = </span>
        <span className="pv-concat">&apos;&quot; + status + &quot;&apos;</span>
      </p>
      <p className="pv-code-row pv-after">
        <span>where o.status = </span>
        <span className="pv-param">:status</span>
      </p>
      <p className="pv-code-row pv-dim">.setParameter(&quot;status&quot;, status)</p>
      <p className="pv-code-row pv-dim pv-anno">@PreAuthorize(&quot;hasRole(&apos;ADMIN&apos;)&quot;)</p>
    </div>
  );
}

export default function ProjectVisual({ slug }: { slug: string }) {
  return (
    <div className="pv" data-kind={slug} aria-hidden="true" style={{ viewTransitionName: `pv-${slug}` }}>
      {slug === "market-ticks-fanout" && <Fanout />}
      {slug === "healthcare-backend-trust" && <Pipeline />}
      {slug === "sql-injection-surface" && <Parameterize />}
      <MediaLoop src={media.work[slug]} />
    </div>
  );
}
