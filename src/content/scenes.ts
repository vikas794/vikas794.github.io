// Words for the home film (DESIGN.md section 6). Every claim traces to
// content/projects.ts, content/experience.ts or the Atlas README.
export interface Scene {
  id: string;
  chapter: string;
  title: string;
  line: string;
}

export const scenes: Scene[] = [
  {
    id: "curious",
    chapter: "Who",
    title: "I like knowing how things work, then making them happen.",
    line: "Java backend developer in Mumbai, four years in. I take a feature from the first question to running in production.",
  },
  {
    id: "speed",
    chapter: "Speed",
    title: "Fetch once, cache, share with many.",
    line: "One live market socket feeds thousands of open screens, and order and billing never wait on it.",
  },
  {
    id: "trust",
    chapter: "Trust",
    title: "The right people see the right data.",
    line: "Role checks sit on the methods themselves, across 30+ modules, and no query is built from user text.",
  },
  {
    id: "ownership",
    chapter: "Owns it",
    title: "From requirement to production.",
    line: "Data, API and a React screen as one system. In Atlas, a personal project, I moved a prototype to a layered FastAPI and React app.",
  },
  {
    id: "next",
    chapter: "Next",
    title: "Next: leading the whole design.",
    line: "I want to own the shape of a system, not only the next feature in it.",
  },
  {
    id: "end",
    chapter: "Contact",
    title: "Let's build yours.",
    line: "Open to Java backend roles, remote or hybrid.",
  },
];

// Logos shown as UI cues; only technologies named in content/skills.ts,
// content/experience.ts or the Atlas README.
export const logoNames = [
  "Java",
  "Spring Boot",
  "Hibernate",
  "MySQL",
  "JWT",
  "Python",
  "Angular",
  "React",
  "TypeScript",
] as const;
