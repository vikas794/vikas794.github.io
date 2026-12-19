import { useState, type CSSProperties } from "react";
import { trackEvent } from "../lib/analytics";

const LANE_COUNT = 3;

function loadLabel(load: number): string {
  if (load <= 25) return "Routine";
  if (load <= 75) return "Busy";
  return "Heavy batch";
}

export function PipelineSplitGraphic() {
  const [load, setLoad] = useState(50);
  const laneBefore = (8.5 + (load / 100) * 7).toFixed(2);
  const laneAfter = (6.2 - (load / 100) * 3.4).toFixed(2);

  return (
    <div
      className="pipeline-graphic"
      role="group"
      aria-label="Before: sequential processing in one slow lane. After: parallel async lanes with batching feeding a composite-indexed MS SQL Server database."
      style={
        {
          "--lane-before": `${laneBefore}s`,
          "--lane-after": `${laneAfter}s`,
        } as CSSProperties
      }
    >
      <div className="pipeline-row">
        <div className="pipeline-label">
          <span className="mono-label mono-rose">Before — Sequential</span>
          <span className="pipeline-caption">one task waits for the previous one</span>
        </div>
        <div className="lane lane-before" aria-hidden="true">
          <div className="lane-rail lane-rail-slow">
            <div className="lane-half">
              <span className="batch batch-rose" style={{ left: "14%" }} />
              <span className="batch batch-orange" style={{ left: "46%" }} />
              <span className="batch batch-rose" style={{ left: "76%" }} />
            </div>
            <div className="lane-half">
              <span className="batch batch-rose" style={{ left: "14%" }} />
              <span className="batch batch-orange" style={{ left: "46%" }} />
              <span className="batch batch-rose" style={{ left: "76%" }} />
            </div>
          </div>
        </div>
      </div>

      <div className="pipeline-row">
        <div className="pipeline-label">
          <span className="mono-label mono-emerald">After — Parallel Async + Batching</span>
          <span className="pipeline-caption">bounded chunks, composite indexes</span>
        </div>
        <div className="pipeline-after-body">
          <div className="lanes" aria-hidden="true">
            {Array.from({ length: LANE_COUNT }, (_, index) => (
              <div className="lane lane-after" key={index}>
                <div className="lane-rail" style={{ animationDelay: `${index * -0.55}s` }}>
                  <div className="lane-half">
                    <span className="batch batch-cyan" style={{ left: "10%" }} />
                    <span className="batch batch-emerald" style={{ left: "38%" }} />
                    <span className="batch batch-cyan" style={{ left: "66%" }} />
                    <span className="batch batch-emerald" style={{ left: "88%" }} />
                  </div>
                  <div className="lane-half">
                    <span className="batch batch-cyan" style={{ left: "10%" }} />
                    <span className="batch batch-emerald" style={{ left: "38%" }} />
                    <span className="batch batch-cyan" style={{ left: "66%" }} />
                    <span className="batch batch-emerald" style={{ left: "88%" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="pipeline-db">
            <svg width="38" height="42" viewBox="0 0 38 42" fill="none" aria-hidden="true">
              <ellipse cx="19" cy="8" rx="14" ry="5.5" stroke="#8AAEFF" strokeWidth="1.6" />
              <path d="M5 8v10c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5V8" stroke="#8AAEFF" strokeWidth="1.6" />
              <path d="M5 18v10c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5V18" stroke="#5CE1E6" strokeWidth="1.6" />
              <path d="M11 24h8M11 28h12" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="pipeline-db-label">
              Composite-Indexed
              <br />
              MS SQL Server
            </span>
          </div>
        </div>
      </div>

      <div className="case-sim-control">
        <label className="case-sim-label" htmlFor="pipeline-load">
          <span>Simulated report load</span>
          <output className="case-sim-value" htmlFor="pipeline-load">
            {load}% · {loadLabel(load)}
          </output>
        </label>
        <input
          id="pipeline-load"
          className="case-sim-range"
          type="range"
          min="0"
          max="100"
          step="25"
          value={load}
          style={{ "--sim-fill": `${load}%` } as CSSProperties}
          aria-valuetext={`${load}% simulated report load, ${loadLabel(load)}`}
          onChange={(event) => {
            const next = Number(event.target.value);
            setLoad(next);
            trackEvent("case_visual_control", {
              case_study_id: "healthcare-backend-trust",
              control: "report_load",
              value: next,
            });
          }}
        />
        <div className="case-sim-scale" aria-hidden="true">
          <span>Routine</span>
          <span>Heavy batch</span>
        </div>
      </div>

      <div className="pipeline-metrics">
        <ul className="pipeline-pills" aria-label="Verified figures">
          <li>+30% Throughput</li>
          <li>−150ms Latency</li>
          <li>2x Faster Reports</li>
        </ul>
        <p className="pipeline-footnote">measured by the owner on the project</p>
      </div>
    </div>
  );
}
