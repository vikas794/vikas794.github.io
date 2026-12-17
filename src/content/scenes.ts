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
    id: "trace",
    chapter: "Trace",
    title: "Follow one request.",
    line: "Every request that reaches my code passes the same checkpoints.",
  },
  {
    id: "work",
    chapter: "Work",
    title: "What I have built, one case study per card.",
    line: "Each card states the problem, what I did and, where it was measured, the result. Open one for the full write-up.",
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
