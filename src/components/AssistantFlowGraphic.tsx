import { Icon } from "./Icon";

interface Lane {
  title: string;
  steps: Array<{ name: string; note: string; gate?: boolean }>;
  repair?: string;
}

const LANES: Lane[] = [
  {
    title: "Question about a document",
    steps: [
      { name: "PDF files", note: "Hash checked every night" },
      { name: "Search index", note: "Finds the matching passages" },
      { name: "Local model", note: "Spring AI with Ollama" },
      { name: "Reply", note: "Streamed over SSE" },
    ],
  },
  {
    title: "Question about data",
    steps: [
      { name: "Local model", note: "Writes the SQL" },
      { name: "Validator", note: "SELECT-only allow-list", gate: true },
      { name: "Database", note: "Runs approved queries" },
      { name: "Reply", note: "Streamed over SSE" },
    ],
    repair: "Rejected SQL goes back to the model for repair",
  },
];

export function AssistantFlowGraphic() {
  return (
    <div className="assistant-graphic">
      {LANES.map((lane) => (
        <div className="ask-lane" key={lane.title}>
          <p className="ask-title">{lane.title}</p>
          <ol className="ask-steps">
            {lane.steps.map((step) => (
              <li className={step.gate ? "ask-step is-gate" : "ask-step"} key={step.name}>
                <strong>
                  {step.gate ? <Icon name="lock" size={18} /> : null}
                  {step.name}
                </strong>
                <span>{step.note}</span>
              </li>
            ))}
          </ol>
          {lane.repair ? <p className="ask-repair">{lane.repair}</p> : null}
        </div>
      ))}
    </div>
  );
}
