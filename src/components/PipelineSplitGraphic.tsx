import { useState, type CSSProperties } from "react";
import { trackEvent } from "../lib/analytics";

// Same eight reports on both tracks: one lane against two, so 2x and no more.
const TRACKS = [
  { id: "serial", label: "One at a time" },
  { id: "parallel", label: "In parallel, 2x faster" },
];
const REPORTS = Array.from({ length: 8 }, (_, index) => index);

function loadLabel(load: number): string {
  if (load <= 25) return "Routine";
  if (load <= 75) return "Busy";
  return "Heavy batch";
}

export function PipelineSplitGraphic() {
  const [load, setLoad] = useState(50);
  // A heavier batch takes longer on both tracks.
  const raceTime = (4 + (load / 100) * 4).toFixed(1);

  return (
    <div
      className="pipeline-graphic"
      role="group"
      aria-label="Eight reports processed one at a time take twice as long as the same eight processed in parallel."
      style={
        {
          "--race-time": `${raceTime}s`,
        } as CSSProperties
      }
    >
      <div className="race" aria-hidden="true">
        {TRACKS.map((track) => (
          <div key={track.id} className={`race-track race-${track.id}`}>
            <p className="race-label">{track.label}</p>
            <div className="sheets">
              {["sheets-waiting", "sheets-done"].map((layer) => (
                <div key={layer} className={layer}>
                  {REPORTS.map((report) => (
                    <span key={report} className="sheet" />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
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
    </div>
  );
}
