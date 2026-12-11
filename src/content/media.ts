// Optional AI-made loops. Put the files in public/media and list them here;
// anything left empty falls back to the drawn visuals, so nothing breaks.
// Specs and prompts: docs/ASSET-PROMPTS.md
export const media: { hero?: string; work: Record<string, string | undefined> } = {
  hero: undefined, // e.g. "/media/hero-loop.mp4"
  work: {
    // "market-ticks-fanout": "/media/work-fanout.mp4",
    // "healthcare-backend-trust": "/media/work-pipeline.mp4",
    // "sql-injection-surface": "/media/work-query.mp4",
  },
};
