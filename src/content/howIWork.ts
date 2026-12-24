export interface Opinion {
  number: string;
  label: string;
  title: string;
  text: string;
  short: string;
}

export const opinions: Opinion[] = [
  {
    number: "01",
    label: "API Design",
    title: "The contract is the product",
    text: "Design request and response shapes before writing logic, because every field is a promise to every future integrator. Versioning is a last resort, not a plan. Get the contract right once rather than maintain three generations of it.",
    short: "Design request and response shapes before writing logic. Versioning is a last resort.",
  },
  {
    number: "02",
    label: "Security",
    title: "Deny by default, verify at the method",
    text: "URL rules alone never survived a real multi-tenant codebase. @PreAuthorize goes on methods across 30+ modules, and every concatenated HQL query was replaced with parameters. Permissions should read like a sentence on the code they protect.",
    short: "@PreAuthorize on methods, parameterized queries everywhere, access denied by default.",
  },
  {
    number: "03",
    label: "Performance",
    title: "Measure the hot path, then touch it",
    text: "Never optimize by instinct. The Medify numbers (+30% throughput, −150ms latency, halved report times — measured by the owner on the project) came from instrumenting first, then indexing and multithreading exactly where profiles pointed. An optimization without a before/after measurement is just a change.",
    short: "Instrument first, then index and parallelize exactly where the profile points.",
  },
  {
    number: "04",
    label: "Working with a Team",
    title: "Small reviews, honest trade-offs",
    text: "Keep pull requests small enough to review properly, and write down what you didn't choose. Peer review caught more bugs than any tool.",
    short: "Small pull requests, written trade-offs, and peer review over tooling theatre.",
  },
];
