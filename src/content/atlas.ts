// Every line here is taken from the public repository (README and commit
// history): https://github.com/vikas794/atlas. Nothing is measured, so no
// numbers are claimed. It is a shared project: the work below is the part
// recorded under my commits.
export const atlas = {
  slug: "atlas",
  title: "Atlas: an AI content-analysis app, rebuilt in layers",
  repo: "https://github.com/vikas794/atlas",
  stack: "Python 3.13 · FastAPI · Pydantic · SQLite · React · TypeScript · Vite · Docker",
  answer:
    "Atlas searches YouTube, pulls transcripts, summarises videos for technical learning and compares them. I worked on it with a collaborator and moved it from a Gradio prototype to a typed FastAPI backend and a React frontend.",
  metaDescription:
    "Atlas is a personal project: an AI content-analysis app for technical learning. Vikas Jaiswal moved it from Gradio to a layered FastAPI backend and React frontend.",
  does: [
    "Search YouTube from a natural-language query",
    "Fetch transcripts and write structured summaries aimed at learning outcomes",
    "Compare videos on depth, difficulty, teaching style and audience fit",
    "Generate assignments from the analysed content",
  ],
  mine: [
    "Moved the app from Gradio to a FastAPI backend with a domain-driven structure",
    "Restructured the backend into layers: transport, application use cases, domain",
    "Introduced a SQLite repository for pipeline runs and artifacts",
    "Added Docker setup and collapsed configuration into one settings system",
    "Broke the React dashboard into small components and hooks",
    "Moved the project to Python 3.13 and uv, and wrote the architecture documentation",
  ],
  decisions: [
    { decision: "Gradio prototype or an API with a separate UI", chosen: "API and React", why: "The pipeline steps become endpoints, so the UI can load runs and trigger steps independently." },
    { decision: "Files on disk or a repository", chosen: "SQLite repository", why: "Runs and artifacts are queried by id instead of by scanning output folders." },
    { decision: "Logic in the routes or in use cases", chosen: "Use cases behind thin routes", why: "The routes only translate HTTP; the pipeline logic stays testable on its own." },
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
