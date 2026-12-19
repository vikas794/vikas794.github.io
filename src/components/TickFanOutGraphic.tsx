const BRANCH_Y = [38, 68, 98, 128, 158, 188, 218];

export function TickFanOutGraphic() {
  return (
    <div className="fanout-graphic">
      <svg
        className="fanout-svg"
        viewBox="0 0 440 300"
        role="img"
        aria-labelledby="fanout-title fanout-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="fanout-title">One-to-many market tick fan-out diagram</title>
        <desc id="fanout-desc">
          One upstream Kite Connect socket enters an in-memory STOMP broker, which fans ticks out across
          many branches to live WebSocket sessions. A separate green lane shows orders and billing
          isolated from tick broadcast.
        </desc>
        <defs>
          <marker id="fanout-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#5CE1E6" />
          </marker>
          <pattern id="fanout-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="#334155" />
          </pattern>
        </defs>

        <rect x="0" y="0" width="440" height="300" fill="url(#fanout-dots)" opacity="0.5" />

        <g>
          <rect x="8" y="106" width="112" height="62" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <text x="22" y="133" className="svg-title svg-title-sm">1 Upstream</text>
          <text x="22" y="153" className="svg-sub">Kite socket</text>
        </g>

        <path className="flow-base" d="M120 137 H146" markerEnd="url(#fanout-arrow)" />
        <path className="flow-dash flow-cyan" d="M120 137 H146" />

        <g>
          <rect x="152" y="96" width="126" height="82" rx="14" fill="#0F172A" stroke="#5CE1E6" strokeOpacity="0.6" strokeWidth="1.5" />
          <text x="165" y="126" className="svg-title svg-title-sm">STOMP Broker</text>
          <text x="165" y="145" className="svg-sub">In-memory</text>
          <text x="165" y="160" className="svg-sub">fan-out</text>
        </g>

        {BRANCH_Y.map((y, index) => (
          <g key={y}>
            <path
              className="fan-branch"
              d={`M278 137 H300 V${y} H348`}
              markerEnd="url(#fanout-arrow)"
            />
            <path
              className={`fan-branch-flow ${index % 2 === 0 ? "flow-cyan" : "flow-blue"}`}
              style={{ animationDelay: `${index * -0.22}s` }}
              d={`M278 137 H300 V${y} H348`}
            />
            <circle cx="356" cy={y} r="4" className={index % 2 === 0 ? "fan-node fan-node-cyan" : "fan-node fan-node-blue"} />
          </g>
        ))}

        <g>
          <rect x="8" y="248" width="424" height="40" rx="12" fill="#10B981" fillOpacity="0.09" stroke="#10B981" strokeOpacity="0.65" strokeWidth="1.5" />
          <circle cx="26" cy="268" r="4" fill="#10B981" />
          <text x="40" y="273" className="svg-lane-text">
            Orders &amp; Billing — separate lane
          </text>
        </g>
      </svg>
      <p className="graphic-caption">
        <span className="caption-dot" aria-hidden="true" />
        Thousands of concurrent WebSocket sessions fan out from one socket.
      </p>
    </div>
  );
}
