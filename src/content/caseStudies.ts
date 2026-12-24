export interface Metric {
  value: string;
  label: string;
  note: string;
}

export interface Decision {
  decision: string;
  rejected?: string[];
  chosen: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  company: string;
  stack: string;
  visual: "assistant" | "fanout" | "pipeline" | "query";
  // What the work is about, in a word a recruiter knows.
  topic: string;
  tone: "orange" | "green" | "blue" | "white";
  metrics: Metric[];
  problem: string;
  constraints: string[];
  decisions: Decision[];
  code: string;
  codeLanguage: string;
  codeNote: string;
  approach?: string[];
  verification?: string;
  whatIdChange?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "ask-your-data-assistant",
    slug: "ask-your-data-assistant",
    number: "01",
    title: "An AI Assistant That Answers From PDFs and SQL",
    company: "Client work",
    stack: "Spring AI, Ollama, document search (RAG), Text-to-SQL, SSE",
    visual: "assistant",
    topic: "AI assistant",
    tone: "orange",
    metrics: [],
    problem:
      "The assistant answers plain-language questions from two sources: PDF documents and a SQL database. Letting a model write SQL is the risky part, so every query it writes must pass a validator before it reaches the database.",
    constraints: [
      "The model runs locally, through Ollama",
      "Generated SQL may read data, never change it",
      "The PDF index has to stay current",
      "Replies appear while they are being written",
    ],
    decisions: [
      { decision: "Model", chosen: "Spring AI with a model that runs locally on Ollama" },
      { decision: "Documents", chosen: "PDFs indexed every night, with a hash check on each file" },
      { decision: "SQL safety", chosen: "SELECT-only allow-list validator, with a repair loop for rejected queries" },
      { decision: "Delivery", chosen: "Replies streamed to the browser over SSE" },
    ],
    code: `// The model writes the SQL; the validator decides whether it may run.
String sql = assistant.writeSql(question);
for (int attempt = 0; !validator.isAllowedSelect(sql); attempt++) {
  if (attempt == MAX_REPAIRS) throw new QueryRejectedException();
  sql = assistant.repairSql(question, sql);
}
return jdbcTemplate.queryForList(sql);`,
    codeLanguage: "java",
    codeNote: "Simplified illustration of the pattern; class and method names are generic.",
  },
  {
    id: "market-ticks-fanout",
    slug: "market-ticks-fanout",
    number: "02",
    title: "Fanning Out Live Market Ticks From One Socket",
    company: "WEQ Technologies",
    stack: "Kite Connect, WebSocket (STOMP), Spring Scheduler, Razorpay, iText7, AWS S3",
    visual: "fanout",
    topic: "Trading",
    tone: "green",
    metrics: [
      {
        value: "1",
        label: "Upstream Kite Connect socket",
        note: "Orders and billing run on a separate path",
      },
      {
        value: "Thousands",
        label: "Concurrent WebSocket sessions it feeds",
        note: "Session count observed in production",
      },
    ],
    problem:
      "Upstream provides exactly one Kite Connect socket. Every open trade screen needs live ticks immediately without slowing order placement or wallet billing. Per-client polling multiplies upstream load and lags; a naive broadcast loop couples tick delivery to the order path.",
    constraints: [
      "Single upstream Kite Connect socket",
      "Thousands of concurrent WebSocket sessions",
      "Order and wallet billing paths must stay independent of tick delivery",
      "Market-hours bursts with no quiet window to catch up",
    ],
    decisions: [
      {
        decision: "Fan-out",
        rejected: ["Per-user upstream socket", "Naive broadcast loop"],
        chosen: "Single upstream socket + in-memory pub/sub fan-out (Spring STOMP simple broker)",
      },
      {
        decision: "Auth",
        rejected: ["Long-lived shared token", "Per-user upstream OAuth sessions"],
        chosen: "Kite OAuth upstream, per-session / per-room JWT downstream",
      },
    ],
    code: `// One socket in; the STOMP broker fans each tick out to every subscribed session.
void onTick(Tick tick) {
  messagingTemplate.convertAndSend("/topic/ticks/" + tick.token(), tick); // Spring's in-memory simple broker owns the fan-out
  listeners.forEach(l -> l.onTick(tick)); // in-process consumers (P&L, research), not client sessions
}`,
    codeLanguage: "java",
    codeNote: "Simplified production pattern — structure faithful, details trimmed, not a verbatim paste.",
    whatIdChange:
      "Add per-session backpressure accounting (track unread depth per session and shed the slowest consumers before they delay others) and build a recorded market-hour tick-replay harness in CI to verify the broadcast path before every deploy.",
  },
  {
    id: "healthcare-backend-trust",
    slug: "healthcare-backend-trust",
    number: "03",
    title: "Making a Healthcare Backend Fast Enough to Trust",
    company: "Medify Nexus",
    stack: "Java, Spring Security, JWT, Python ETL, Multithreading, @Async, MS SQL Server",
    visual: "pipeline",
    topic: "Healthcare",
    tone: "blue",
    metrics: [
      { value: "+30%", label: "API Throughput", note: "measured by the owner on the project" },
      { value: "−150ms", label: "Response Latency", note: "measured by the owner on the project" },
      { value: "2x", label: "Faster Reports (−50% time)", note: "measured by the owner on the project" },
      { value: "−40%", label: "Partner Integration Time", note: "measured by the owner on the project" },
      { value: "−80%", label: "Manual Data-Handling Effort", note: "measured by the owner on the project" },
    ],
    problem:
      "Analytical processing ran as a synchronous, one-at-a-time sequential bottleneck. Slow reports stalled partner onboarding, unclear auth slowed integrations, and manual CSV record handling consumed ops hours on sensitive health records.",
    constraints: [
      "Sensitive health records",
      "Slow reports block partner onboarding",
      "Manual ETL does not scale",
    ],
    decisions: [
      {
        decision: "Parallel processing & batching",
        rejected: ["Sequential one-at-a-time processing", "Unbounded parallel fan-out"],
        chosen: "@Async workers with batch chunk processing, feeding DDD-redesigned MS SQL Server tables with composite indexes",
      },
      {
        decision: "Ingestion",
        rejected: ["Manual CSV handling"],
        chosen: "Automated Python ETL pipelines with data cleansing",
      },
      {
        decision: "Security",
        rejected: ["Ad-hoc per-endpoint token checks"],
        chosen: "Standardized Spring Security + JWT header-based auth with externalized runtime configuration",
      },
    ],
    code: `// Before: sequential analytical work runs one item at a time.
for (Record record : records) {
  reportService.process(record);
}

// After: bounded chunks run on @Async workers and join when complete.
List<CompletableFuture<Void>> jobs = chunks.stream()
    .map(worker::processChunk) // @Async method returns CompletableFuture
    .toList();
CompletableFuture.allOf(jobs.toArray(CompletableFuture[]::new)).join();`,
    codeLanguage: "java",
    codeNote: "Simplified illustration of the pattern; class and method names are generic.",
    whatIdChange:
      "Version ETL schemas from day one and enforce strict data-quality gates so malformed upstream rows fail loudly instead of silently.",
  },
  {
    id: "sql-injection-surface",
    slug: "sql-injection-surface",
    number: "04",
    title: "Closing the SQL Injection Surface Across a Live Codebase",
    company: "WEQ Technologies",
    stack: "Spring Security, RBAC, @PreAuthorize, Parameterized HQL/SQL",
    visual: "query",
    topic: "Security",
    tone: "white",
    metrics: [
      {
        value: "0",
        label: "Concatenated HQL Call Sites",
        note: "Repo-wide static grep plus peer review",
      },
      {
        value: "30+",
        label: "Multi-Tenant Modules Hardened",
        note: "Annotation audit across modules",
      },
    ],
    problem:
      "Legacy text-concatenated HQL queries scattered across 30+ live multi-tenant modules created an injection surface that manual code review alone could not bound, while URL-only rules left gaps when new routes were added.",
    constraints: [
      "Live, multi-tenant codebase",
      "30+ modules to migrate",
      "Authorization must follow new routes automatically",
      "Each change must stay reviewable and reversible",
    ],
    decisions: [
      {
        decision: "Query style",
        rejected: ["String-concatenated HQL"],
        chosen: "Parameterized queries everywhere, with dynamic filter structure preserved",
      },
      {
        decision: "Authorization",
        rejected: ["URL-only rules"],
        chosen: "@PreAuthorize on service methods across 30+ modules",
      },
    ],
    approach: [
      "Inventory first via repo-wide grep for string-built HQL (+ on query strings, String.format, concatenated where-clauses) to create a countable per-module checklist.",
      "Replace every concatenated value with a named bound parameter through the query API while keeping dynamic filter structure intact.",
      "Ship module by module on the live codebase so each PR stays small, reviewable, and safely reversible.",
      "Add method-level @PreAuthorize rules directly on service methods so permissions sit beside the logic they protect.",
      "Re-run static grep after every module and verify diffs until the global count reaches zero.",
    ],
    verification: "Verification: static grep plus peer review.",
    code: `// Before: user input is spliced into the query text. Injectable.
String hql = "from Order o where o.status = '" + status + "'";
session.createQuery(hql).list();

// After: the query text is constant; the value is bound.
session.createQuery("from Order o where o.status = :status", Order.class)
  .setParameter("status", status)
  .list();

// Authorization sits on the method, not only on the URL.
@PreAuthorize("hasRole('ADMIN')")
public List<Order> findByStatus(String status) { /* ... */ }`,
    codeLanguage: "java",
    codeNote: "Simplified before/after illustration — entity and field names are generic.",
    whatIdChange:
      "Add a CI grep-gate and JPQL allow-list test so string concatenation cannot be reintroduced.",
  },
];

export const caseStudyById = Object.fromEntries(caseStudies.map((study) => [study.id, study]));
