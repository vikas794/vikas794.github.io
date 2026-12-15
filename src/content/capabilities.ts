// The eight capabilities (DESIGN.md section 7). Capability-level wording only:
// no client names, counts or claims beyond what was confirmed.
export interface Capability {
  id: string;
  name: string;
  line: string;
  problem: string;
  how: string;
  tone: "build" | "data" | "warn" | "stop";
  height: number;
  demo?: "data" | "roles" | "sql";
}

export const capabilities: Capability[] = [
  {
    id: "live-data",
    name: "Live data sharing",
    line: "Fetch and cache live data once, fan it out over WebSockets",
    problem: "Every open screen asking the data provider for the same live prices would multiply upstream connections and slow everything else down.",
    how: "One live market socket is read once. Ticks sit in an in-memory ConcurrentHashMap, so lookups stay fast during bursts, and are pushed to connected screens over WebSockets.",
    tone: "data",
    height: 3.2,
    demo: "data",
  },
  {
    id: "ask-your-data",
    name: "Ask-your-data AI assistant",
    line: "Local LLM with document retrieval, read-only SQL validation, streamed replies",
    problem: "People want answers from their data without writing SQL, and a model-written query must never be able to change anything.",
    how: "Spring AI with a local Ollama model. PDFs are indexed nightly and hash-checked. Text-to-SQL passes a SELECT-only allow-list validator with a repair loop, and replies stream over SSE.",
    tone: "warn",
    height: 2.6,
    demo: "sql",
  },
  {
    id: "field-encryption",
    name: "Field encryption",
    line: "AES-256-GCM on sensitive fields, versioned ciphertext",
    problem: "Sensitive fields stored as plain text are readable by anyone who can read the database.",
    how: "AES-256-GCM through JPA converters, with versioned v1: ciphertext so keys can rotate. The app validates the key at startup and refuses to start if it is wrong.",
    tone: "stop",
    height: 1.8,
  },
  {
    id: "role-based-access",
    name: "Role-based access",
    line: "Permission checks on methods across modules",
    problem: "Hiding a button is not security. Every module needs the rule enforced where the data is touched.",
    how: "Spring Security @PreAuthorize with SpEL on the methods themselves, across modules, so a role that should not call a method cannot, whatever the screen shows.",
    tone: "build",
    height: 2.2,
    demo: "roles",
  },
  {
    id: "rate-limiting",
    name: "Rate limiting",
    line: "Per-endpoint limits through an annotation and interceptor",
    problem: "A busy or misbehaving client should not be able to slow shared endpoints for everyone else.",
    how: "An @ApiRateLimit annotation read by an interceptor. Master APIs allow 60 requests in 60 seconds, and the next one gets a 429.",
    tone: "stop",
    height: 1.4,
  },
  {
    id: "location-check-in",
    name: "Location check-in",
    line: "Geofenced attendance with timestamps",
    problem: "Attendance is only worth trusting if it records where and when a person was.",
    how: "Check-ins are validated against a geofence and timestamped. SMS alerts go through an async outbox with retry, so a slow gateway never blocks the check-in.",
    tone: "data",
    height: 2.0,
  },
  {
    id: "custom-fields",
    name: "Custom fields",
    line: "Metadata-driven fields without schema changes",
    problem: "Each customer wants a few extra fields, and a schema change per request does not scale.",
    how: "Fields are described by metadata, so the form and the stored data follow it without a migration. Primary keys were migrated to UUIDs.",
    tone: "build",
    height: 2.8,
  },
  {
    id: "reports-migrations",
    name: "Reports and migrations",
    line: "Flyway migrations and Excel/CSV exports",
    problem: "Schema changes must reach dev, staging and production the same way, and big exports must not exhaust memory.",
    how: "Flyway migrations per environment, and Excel and CSV exports that stream rows instead of building the whole file in memory.",
    tone: "warn",
    height: 1.6,
  },
];
