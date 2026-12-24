// T1, T2, T3, Tn: a bounded pool, without claiming a thread count.
const WORKERS = ["T1", "T2", "T3", "Tn"];
// Lane centres in the 0–100 height of the split and merge connectors.
const LANE_CENTRES = [12.5, 37.5, 62.5, 87.5];

// Two identical halves, so sliding the rail by 50% loops without a seam.
function Rail({ label, count, mixed }: { label: string; count: number; mixed?: boolean }) {
  return (
    <div className="split-lane">
      <div className="lane-rail">
        {[0, 1].map((half) => (
          <div key={half} className="split-half">
            {Array.from({ length: count }, (_, index) => (
              <span key={index} className={mixed && index % 4 === 2 ? "split-block is-joined" : "split-block"}>
                {label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Connectors({ merge }: { merge?: boolean }) {
  return (
    <svg className="split-links" viewBox="0 0 100 100" preserveAspectRatio="none">
      {LANE_CENTRES.map((y) => {
        const d = merge ? `M0 ${y} C50 ${y} 50 50 100 50` : `M0 50 C50 50 50 ${y} 100 ${y}`;
        // A still line for the route, a moving dash on top for the records.
        return (
          <g key={y}>
            <path className="split-route" d={d} />
            <path className="flow-dash" d={d} />
          </g>
        );
      })}
    </svg>
  );
}

export function PipelineSplitGraphic() {
  return (
    <div
      className="pipeline-graphic"
      role="img"
      aria-label="Before: one thread processes one record at a time. After: records are split into batches, processed by @Async workers in parallel and written to composite-indexed MS SQL Server tables."
    >
      <p className="split-title is-before">
        Before: sequential<small>one record at a time</small>
      </p>
      <div className="split-row split-row-before">
        <span className="split-tag">Q</span>
        <Rail label="Row" count={8} />
      </div>

      <p className="split-title is-after">
        After: parallel + batching<small>@Async · chunked · indexed</small>
      </p>
      <div className="split-after">
        <div className="split-end">
          <span>Chunks</span>
          <Connectors />
        </div>
        <div className="split-workers">
          {WORKERS.map((worker) => (
            <div key={worker} className="split-row">
              <span className="split-tag">{worker}</span>
              <Rail label="Batch" count={4} mixed />
            </div>
          ))}
        </div>
        <div className="split-end">
          <Connectors merge />
          <svg className="split-db" viewBox="0 0 38 42">
            <ellipse cx="19" cy="8" rx="14" ry="5.5" />
            <path d="M5 8v26c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5V8M5 21c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5" />
          </svg>
          <span>Composite index</span>
        </div>
      </div>
    </div>
  );
}
