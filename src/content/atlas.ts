// Taken from the public repository README: https://github.com/vikas794/atlas.
// Nothing is measured, so no numbers are claimed. Re-check against the repo
// after it is republished.
export const atlas = {
  slug: "atlas",
  title: "Atlas: an AI content-analysis app, rebuilt in layers",
  repo: "https://github.com/vikas794/atlas",
  stack: "Python 3.13 · FastAPI · Pydantic · React · TypeScript · Vite · Tailwind",
  answer:
    "Atlas searches YouTube, pulls transcripts, summarises videos for technical learning and compares them. I built it on my own: a typed FastAPI backend and a React frontend.",
  metaDescription:
    "Atlas is a personal project: an AI content-analysis app for technical learning. Built solo by Vikas Jaiswal with a FastAPI backend and a React frontend.",
  does: [
    "Search YouTube from a natural-language query",
    "Fetch transcripts and write structured summaries aimed at learning outcomes",
    "Compare videos on depth, difficulty, teaching style and audience fit",
    "Generate assignments from the analysed content",
  ],
  mine: [
    "A FastAPI backend with Pydantic schemas that exposes run and artifact endpoints",
    "Services that wrap the pipeline: search, transcripts, summaries, comparison and assignments",
    "A React and TypeScript dashboard that loads the latest run and shows each stage",
    "Pipeline steps triggered from the UI through the API",
  ],
  decisions: [
    { decision: "One script or an API with a separate UI", chosen: "API and React", why: "Each pipeline step is an endpoint, so the UI can load runs and trigger steps independently." },
    { decision: "Rewrite the pipeline or wrap it", chosen: "Wrap it", why: "The domain modules for search, transcripts and summaries stay as they were; the API layer sits on top." },
  ],
  endpoints: [
    "GET /api/runs",
    "GET /api/runs/latest",
    "GET /api/runs/{run_id}/videos",
    "GET /api/runs/{run_id}/summaries",
    "POST /api/pipeline/search",
    "POST /api/runs/{run_id}/comparison",
    "POST /api/runs/{run_id}/assignments",
  ],
  updated: "2026-12-15",
} as const;
