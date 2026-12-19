export const atlas = {
  badge: "Personal work",
  title: "Atlas",
  repo: "https://github.com/vikas794/atlas",
  stack: ["Python 3.13", "FastAPI", "Pydantic", "React", "TypeScript", "Vite", "Tailwind"],
  overview:
    "Solo-built AI content-analysis app for technical learning. Searches YouTube from natural-language queries, fetches transcripts, generates structured learning summaries, compares videos (depth, difficulty, teaching style, audience fit), and generates practice assignments.",
  architecture:
    "Typed FastAPI backend wrapping domain pipeline modules behind clean endpoints, paired with a separate TypeScript dashboard UI.",
  endpoints: [
    { method: "GET", path: "/api/runs" },
    { method: "GET", path: "/api/runs/latest" },
    { method: "GET", path: "/api/runs/{run_id}/videos" },
    { method: "GET", path: "/api/runs/{run_id}/summaries" },
    { method: "POST", path: "/api/pipeline/search" },
    { method: "POST", path: "/api/runs/{run_id}/comparison" },
    { method: "POST", path: "/api/runs/{run_id}/assignments" },
  ],
  designNotes: [
    "Typed FastAPI endpoints wrap domain pipeline modules instead of leaking pipeline internals to the UI.",
    "Run-scoped resources (videos, summaries, comparison, assignments) are addressed by run_id.",
    "The dashboard is a separate TypeScript UI consuming the same API surface.",
  ],
  metricsNote: "Personal project — no performance metrics are claimed.",
};
