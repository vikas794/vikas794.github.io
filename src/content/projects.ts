export interface TradeoffRow {
  decision: string;
  optionA: string;
  optionB: string;
  chosen: string;
}

export interface CaseStudyOutcome {
  metric: string;
  before: string;
  after: string;
  method: string;
}

export interface CodeLine {
  code: string;
  note?: string;
}

export interface CodeExcerpt {
  path: string;
  honesty: string;
  lines: CodeLine[];
}

export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  stack: string;
  summary: string;
  // Separate from `summary` because summary reads well on-page but runs past
  // the ~160-char snippet Google/Bing actually render for meta description.
  metaDescription: string;
  problem: string;
  constraints: string[];
  decisions: TradeoffRow[];
  outcomes: CaseStudyOutcome[];
  // Optional ordered steps for how the work was carried out.
  approach?: string[];
  codeRef: string;
  code?: CodeExcerpt;
  diagram?: "fanout";
  whatIdDoDifferently: string;
  updated: string;
  featured: boolean;
  // Where and as what: taken from content/experience.ts.
  context: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "market-ticks-fanout",
    context: "WEQ Technologies · Software Developer",
    number: "01",
    title: "Fanning out live market ticks from one socket",
    stack: "Kite Connect · WebSocket · Spring Scheduler · Razorpay · iText7 · AWS S3",
    summary:
      "One Kite Connect upstream socket fans live ticks out to thousands of concurrent WebSocket sessions, alongside Kite OAuth, a Razorpay wallet with GST, and automated PDF payouts stored on S3.",
    metaDescription:
      "Fans live market ticks from one Kite Connect socket to thousands of WebSocket clients without blocking order or wallet paths.",
    problem:
      "Upstream gives us exactly one Kite Connect socket. Every open trade screen needs the same ticks, immediately, without slowing order placement or billing. Polling per client multiplies upstream load and lags; a naive broadcast blocks request threads. The constraint: fan every tick out to thousands of sessions from that single socket while the order and wallet paths stay untouched.",
    constraints: ["Single upstream socket", "Thousands of concurrent WebSocket sessions", "Order + billing paths must never block on ticks", "Market-hours bursts, no quiet window to catch up"],
    decisions: [
      { decision: "Fan-out", optionA: "Per-user upstream socket", optionB: "Single socket + in-memory broadcast", chosen: "Single socket + in-memory pub/sub fan-out (STOMP simple broker)" },
      { decision: "Auth", optionA: "Long-lived shared token", optionB: "OAuth + per-session JWT", chosen: "Kite OAuth upstream, per-room JWT downstream" },
    ],
    outcomes: [
      { metric: "Concurrent tick consumers", before: "Polling per client", after: "Thousands on one socket", method: "WebSocket session count in production" },
      { metric: "Request-thread blocking on market data", before: "Coupled", after: "Zero — async pipeline", method: "Thread-dump + scheduler separation review" },
    ],
    codeRef: "Tick-publish excerpt, annotated",
    code: {
      path: "BrokerWebSocketService.java",
      honesty: "Simplified illustration of the production pattern — structure faithful, details trimmed — not a verbatim paste.",
      lines: [
        { code: "// One socket in; the STOMP broker fans each tick out to every subscribed session." },
        { code: "void onTick(Tick tick) {" },
        { code: "  messagingTemplate.convertAndSend(", note: "Spring's in-memory simple broker owns the fan-out — no custom session loop." },
        { code: "    \"/topic/ticks/\" + tick.token(), tick);" },
        { code: "  listeners.forEach(l -> l.onTick(tick));", note: "In-process consumers (P&L, research) — not client sessions." },
        { code: "}" },
      ],
    },
    diagram: "fanout",
    whatIdDoDifferently:
      "Two things. First, per-session backpressure accounting: today a client that stops reading is detected only when its send fails — I'd track unread depth per session and shed the slowest consumers before they cost the rest a tick. Second, a recorded tick-replay harness: market hours are the worst time to discover a fan-out regression, so I'd capture a busy hour of ticks and replay it in CI to prove the broadcast path holds before every deploy.",
    updated: "2026-04-03",
    featured: true,
  },
  {
    slug: "healthcare-backend-trust",
    context: "Medify Nexus · Database Engineer & Backend Developer",
    number: "02",
    title: "Making a healthcare backend fast enough to trust",
    stack: "JWT · Spring Security · ETL · @Async · MS SQL Server",
    summary:
      "Cut partner integration time 40% and manual data effort 80%, and gained +30% throughput and −150ms latency, on a high-availability backend for sensitive health records.",
    metaDescription:
      "Healthcare backend: −40% integration time, −80% manual effort, +30% throughput, −150ms latency.",
    problem:
      "Partner integrations stall on unclear auth and slow reports while manual record handling eats ops hours on sensitive data.",
    constraints: ["Sensitive health records", "Slow reports block partner onboarding", "Manual ETL does not scale"],
    decisions: [
      { decision: "Ingestion", optionA: "Manual CSV handling", optionB: "Automated Python ETL", chosen: "Automated ETL with cleansing" },
      { decision: "Hot paths", optionA: "Synchronous JPA", optionB: "Async + indexed reads", chosen: "Multithreading + composite indexing" },
    ],
    outcomes: [
      { metric: "External integration time", before: "Baseline", after: "−40%", method: "Partner onboarding time, before/after" },
      { metric: "API throughput", before: "Baseline", after: "+30%", method: "Load test on hot paths" },
      { metric: "Response latency", before: "Baseline", after: "−150ms", method: "p95 on instrumented endpoints" },
      { metric: "Manual data-handling effort", before: "Baseline", after: "−80%", method: "Ops hours on record processing" },
      { metric: "Report generation time", before: "Baseline", after: "−50% (2×)", method: "Timed report runs after indexing" },
    ],
    codeRef: "Index before/after + DDD boundary fragment (follows in the full write-up)",
    whatIdDoDifferently:
      "Version the ETL schemas from day one and add data-quality gates so bad upstream rows fail loudly instead of silently.",
    updated: "2026-04-03",
    featured: true,
  },
  {
    slug: "sql-injection-surface",
    context: "WEQ Technologies · Software Developer",
    number: "03",
    title: "Closing the SQL injection surface across a live codebase",
    stack: "Spring Security · RBAC · Parameterized Queries · @PreAuthorize",
    summary:
      "Closed the SQL injection surface by replacing legacy HQL string concatenation with parameterized queries across all modules, plus @PreAuthorize-based RBAC for multi-tenant control.",
    metaDescription:
      "Closed the SQL injection surface with parameterized queries in place of HQL concatenation, plus @PreAuthorize RBAC.",
    problem:
      "Legacy HQL concatenation scattered across 30+ modules leaves an injection surface that code review alone cannot bound.",
    constraints: ["Live multi-tenant codebase", "30+ modules", "Zero downtime for the fix"],
    decisions: [
      { decision: "Query style", optionA: "String-concat HQL", optionB: "Parameterized queries", chosen: "Parameterized everywhere" },
      { decision: "Authorization", optionA: "URL-only checks", optionB: "Method-level RBAC", chosen: "@PreAuthorize across modules" },
    ],
    outcomes: [
      { metric: "HQL-concat call sites", before: "Present across modules", after: "Zero", method: "Repo-wide grep + review before/after" },
      { metric: "RBAC coverage", before: "Partial", after: "30+ modules", method: "Annotation audit across modules" },
    ],
    approach: [
      "Inventory first: a repo-wide grep for string-built HQL (+ on query strings, String.format, concatenated where-clauses) gave a concrete list of call sites per module, so progress was countable instead of a feeling.",
      "Replace each concatenated fragment with a named parameter bound through the query API. Dynamic filters keep their shape; only the values stop being spliced into the query text.",
      "Ship module by module on the live, multi-tenant codebase, so every change stays small enough to review and roll back without downtime.",
      "Add method-level authorization with @PreAuthorize rules so role checks sit next to the service method they protect, rather than only on URL patterns that a new route can bypass.",
      "Re-run the grep after each module and review the diff; the count reaching zero is the exit condition.",
    ],
    codeRef: "HQL-concat → parameterized, annotated",
    code: {
      path: "OrderRepositoryImpl.java",
      honesty: "Simplified illustration of the pattern — entity and field names are generic, not a verbatim paste from the production code.",
      lines: [
        { code: "// Before: user input is spliced into the query text." },
        { code: "String hql = \"from Order o where o.status = '\" + status + \"'\";", note: "Injectable: a crafted status value changes the query itself." },
        { code: "session.createQuery(hql).list();" },
        { code: "" },
        { code: "// After: the query text is constant; the value is bound." },
        { code: "session.createQuery(\"from Order o where o.status = :status\", Order.class)", note: "The parser sees the structure first; the value can never alter it." },
        { code: "  .setParameter(\"status\", status)" },
        { code: "  .list();" },
        { code: "" },
        { code: "// Authorization sits on the method, not only on the URL." },
        { code: "@PreAuthorize(\"hasRole('ADMIN')\")", note: "Enforced on every call path, including ones added later." },
        { code: "public List<Order> findByStatus(String status) { /* ... */ }" },
      ],
    },
    whatIdDoDifferently:
      "Add a CI grep-gate and a JPQL allow-list test so concatenation can never be reintroduced. Verification stated honestly: static grep plus review, not a pentest claim.",
    updated: "2026-04-03",
    featured: true,
  },
];

// Home proof strip: every number links to the case study that
// substantiates it (the credibility mechanic). Methods stated always.
export const proofStrip: { value: string; label: string; method: string; slug: string }[] = [
  { value: "1 → Thousands", label: "Upstream sockets → concurrent tick consumers", method: "WebSocket session count, production", slug: "market-ticks-fanout" },
  { value: "+30%", label: "API throughput", method: "Load test on instrumented hot paths", slug: "healthcare-backend-trust" },
  { value: "−80%", label: "Manual data-handling effort", method: "Ops hours on record processing", slug: "healthcare-backend-trust" },
  { value: "0", label: "HQL string-concat call sites", method: "Repo-wide grep + review, before/after", slug: "sql-injection-surface" },
];

// Demoted to one-liners — acknowledged, not given equal weight.
export const alsoShipped: { title: string; line: string }[] = [
  { title: "Multi-channel notifications", line: "FCM V1 + WhatsApp Business + SMTP behind a non-blocking @Async hub." },
  { title: "Live video (100MS)", line: "Per-room JWT issuance with EdTech progress tracking." },
  { title: "YouTube Data API", line: "Auto-fetch lecture metadata for course modules." },
  { title: "GPS geofencing", line: "Location-based attendance with boundary checks." },
  { title: "iText7 → S3 invoicing", line: "Templated PDF payouts with GST, stored on AWS S3." },
  { title: "Java Time migration", line: "30+ modules to LocalDate/LocalDateTime, IST standardized." },
];
