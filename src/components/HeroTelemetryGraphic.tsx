export function HeroTelemetryGraphic() {
  return (
    <div className="hero-telemetry-card">
      <div className="telemetry-head">
        <span className="telemetry-live">
          <span className="live-dot" aria-hidden="true" />
          <span>Live backend telemetry</span>
        </span>
        <span className="telemetry-meta mono">JAVA · SPRING BOOT</span>
      </div>

      <div className="telemetry-svg-wrap">
        <svg
          className="telemetry-svg"
          viewBox="0 0 440 310"
          role="img"
          aria-labelledby="hero-telemetry-title hero-telemetry-desc"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="hero-telemetry-title">Backend request flow diagram</title>
          <desc id="hero-telemetry-desc">
            Client ingress flows to the Spring Boot API, then to an async worker pool, then to SQL and
            S3 storage.
          </desc>
          <defs>
            <marker
              id="hero-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#5CE1E6" />
            </marker>
            <pattern id="hero-dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="#334155" />
            </pattern>
          </defs>

          <rect x="0" y="0" width="440" height="310" fill="url(#hero-dots)" opacity="0.55" />

          <g className="telemetry-node">
            <rect x="10" y="14" width="170" height="84" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
            <text x="26" y="38" className="svg-index">01</text>
            <text x="26" y="62" className="svg-title">Client Ingress</text>
            <text x="26" y="82" className="svg-sub">HTTP · STOMP</text>
          </g>

          <g className="telemetry-node telemetry-node-accent">
            <rect x="260" y="14" width="170" height="84" rx="14" fill="#0F172A" stroke="#5CE1E6" strokeOpacity="0.6" strokeWidth="1.5" />
            <text x="276" y="38" className="svg-index">02</text>
            <text x="276" y="62" className="svg-title">Spring Boot API</text>
            <text x="276" y="82" className="svg-sub">REST · Security</text>
          </g>

          <g className="telemetry-node">
            <rect x="260" y="212" width="170" height="84" rx="14" fill="#0F172A" stroke="#8AAEFF" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="276" y="236" className="svg-index">03</text>
            <text x="276" y="260" className="svg-title">Async Worker Pool</text>
            <text x="276" y="280" className="svg-sub">@Async handlers</text>
          </g>

          <g className="telemetry-node">
            <rect x="10" y="212" width="170" height="84" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
            <text x="26" y="236" className="svg-index">04</text>
            <text x="26" y="260" className="svg-title">SQL / S3 Storage</text>
            <text x="26" y="280" className="svg-sub">SQL · S3</text>
          </g>

          <path className="flow-base" d="M180 56 H254" markerEnd="url(#hero-arrow)" />
          <path className="flow-base" d="M345 98 V206" markerEnd="url(#hero-arrow)" />
          <path className="flow-base" d="M260 254 H186" markerEnd="url(#hero-arrow)" />

          <path className="flow-dash flow-cyan" d="M180 56 H254" />
          <path className="flow-dash flow-blue flow-delay" d="M345 98 V206" />
          <path className="flow-dash flow-cyan flow-delay-2" d="M260 254 H186" />
        </svg>
      </div>

      <ul className="telemetry-chips" aria-label="Request path traits">
        <li>
          <span className="chip-dot chip-dot-cyan" aria-hidden="true" />
          JWT Verified
        </li>
        <li>
          <span className="chip-dot chip-dot-blue" aria-hidden="true" />
          @Async
        </li>
        <li>
          <span className="chip-dot chip-dot-emerald" aria-hidden="true" />
          Indexed Read
        </li>
      </ul>
    </div>
  );
}
