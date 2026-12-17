import { caseStudies } from "./projects";
import { capabilities } from "./capabilities";
import { atlas } from "./atlas";

// Everything I have worked on, in one case-study shape: problem, what I did,
// result (only when it was measured). Text comes from projects.ts,
// capabilities.ts and atlas.ts; nothing here adds a claim.
export interface Work {
  id: string;
  kind: string;
  title: string;
  context?: string;
  problem: string;
  how: string;
  results?: { metric: string; value: string }[];
  stack?: string;
  tone: "build" | "data" | "warn" | "stop";
  // Full write-up page when there is one; otherwise the entry on /projects/.
  href: string;
  demo?: "data" | "roles" | "sql";
}

const card: Record<string, { problem: string; how: string; tone: Work["tone"]; demo?: Work["demo"] }> = {
  "market-ticks-fanout": {
    problem: "One Kite Connect socket upstream, thousands of trade screens needing the same ticks at once, and orders and billing must never wait.",
    how: "One socket in; the STOMP simple broker fans each tick out to every WebSocket session, off the request threads.",
    tone: "data",
    demo: "data",
  },
  "healthcare-backend-trust": {
    problem: "Partner integrations stalled on unclear auth and slow reports, and manual record handling ate ops hours on sensitive health data.",
    how: "Automated Python ETL with cleansing, multithreading and composite indexing on a JWT and Spring Security backend.",
    tone: "build",
  },
  "sql-injection-surface": {
    problem: "Legacy HQL string concatenation across 30+ modules left an injection surface that code review alone could not bound.",
    how: "Parameterized queries everywhere, shipped module by module, plus @PreAuthorize role checks on the methods themselves.",
    tone: "stop",
  },
};

const fromStudies: Work[] = caseStudies.map((c) => ({
  id: c.slug,
  kind: `Case study ${c.number}`,
  title: c.title,
  context: c.context,
  ...card[c.slug],
  results: c.outcomes.slice(0, 2).map((o) => ({ metric: o.metric, value: o.after })),
  stack: c.stack,
  href: `/projects/${c.slug}/`,
}));

const personal: Work = {
  id: atlas.slug,
  kind: "Personal project",
  title: "Atlas: an AI content-analysis app",
  context: "Built on my own",
  problem: "Learning a technical topic from YouTube means searching, watching and comparing videos by hand.",
  how: "A typed FastAPI backend wrapping the pipeline (search, transcripts, summaries, comparison, assignments) and a React dashboard that triggers each step.",
  stack: atlas.stack,
  tone: "build",
  href: `/projects/${atlas.slug}/`,
};

// Live data sharing is case study 01 seen from the feature side, so it
// appears once, as that case study.
const features: Work[] = capabilities
  .filter((c) => c.id !== "live-data")
  .map((c) => ({
    id: c.id,
    kind: "Backend feature",
    title: c.name,
    problem: c.problem,
    how: c.how,
    tone: c.tone,
    href: `/projects/#${c.id}`,
    demo: c.demo,
  }));

export const works: Work[] = [...fromStudies, personal, ...features];
