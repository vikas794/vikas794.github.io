// "Follow one request": the checkpoints a request passes in the systems I built.
// Every line restates a confirmed capability in content/capabilities.ts.
export interface Stop {
  id: string;
  tag: string;
  title: string;
  line: string;
  code: string;
  log: string;
  tone: "build" | "data" | "warn" | "stop";
}

export const trace: Stop[] = [
  { id: "arrive", tag: "Arrives", title: "A request hits the API", line: "One of thousands of screens asks for data. Nothing has been trusted yet.", code: "GET /api/orders", log: "→ GET /api/orders", tone: "build" },
  { id: "limit", tag: "Throttled", title: "A busy client cannot starve the rest", line: "An annotation read by an interceptor. Master APIs allow 60 requests in 60 seconds, and the next one gets a 429.", code: "@ApiRateLimit", log: "✓ within 60 requests / 60 s", tone: "stop" },
  { id: "role", tag: "Checked", title: "The rule lives where the data is touched", line: "Hiding a button is not security. Roles are enforced on the methods themselves, across modules.", code: "@PreAuthorize", log: "✓ role allowed on this method", tone: "build" },
  { id: "query", tag: "Validated", title: "A model-written query can only read", line: "Text-to-SQL passes a SELECT-only allow-list with a repair loop before it touches the database.", code: "SELECT only", log: "✓ query is read-only", tone: "warn" },
  { id: "store", tag: "Sealed", title: "Sensitive fields are unreadable at rest", line: "AES-256-GCM through JPA converters, with versioned ciphertext so keys can rotate. A wrong key stops the app at startup.", code: "v1:AES-256-GCM", log: "✓ v1 ciphertext decrypted", tone: "stop" },
  { id: "reply", tag: "Delivered", title: "Live data is read once, fanned out to many", line: "Ticks sit in an in-memory map and are pushed to every connected screen over WebSockets.", code: "ConcurrentHashMap → WebSocket", log: "← 200 OK · pushed live", tone: "data" },
];
