// First person, active, specific. "How I work" carries opinions: four years
// of experience demonstrating judgment rather than tenure.
export const HOW_I_WORK = [
  {
    lead: "API design: the contract is the product.",
    body: "I design the request and response shapes before writing logic, because every field I add is a promise to every future integrator. Versioning is a last resort, not a plan. I'd rather get the contract right once than maintain three generations of it.",
  },
  {
    lead: "Security: deny by default, verify at the method.",
    body: "URL rules alone never survived contact with a real multi-tenant codebase. So I put @PreAuthorize on the methods across 30+ modules and replaced every concatenated HQL query with parameters. Permissions should read like a sentence on the code they protect.",
  },
  {
    lead: "Performance: measure the hot path, then touch it.",
    body: "I don't optimize by instinct. The Medify numbers (+30% throughput, −150ms, halved report times) came from instrumenting first, then indexing and multithreading exactly where the profiles pointed. An optimization without a before/after measurement is just a change.",
  },
  {
    lead: "Working with a team: small reviews, honest trade-offs.",
    body: "I keep pull requests small enough to review properly and write down what I didn't choose. The options table in each case study here is how I argue decisions at work. Peer review caught more of my bugs than any tool, so I return the favour carefully.",
  },
];

// Home "How I work" statement: lit word by word as it scrolls through.
export const APPROACH_STATEMENT =
  "My work lives where nobody looks until it breaks: transaction boundaries, auth checks, query plans, retry behaviour. I like it there.";
