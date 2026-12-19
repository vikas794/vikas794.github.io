const LANE_COUNT = 3;

export function PipelineSplitGraphic() {
  return (
    <div
      className="pipeline-graphic"
      role="img"
      aria-label="Before: sequential processing in one slow lane. After: parallel async lanes with batching feeding a composite-indexed MS SQL Server database. Verified figures: plus 30 percent throughput, minus 150 milliseconds latency, 2x faster reports, measured by the owner on the project."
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
