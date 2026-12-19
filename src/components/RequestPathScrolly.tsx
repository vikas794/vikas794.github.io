import { useEffect, useRef, useState } from "react";
import type { IconName } from "../content/types";
import { Icon } from "./Icon";

interface RequestStage {
  id: string;
  title: string;
  sub: string;
  icon: IconName;
  detail: string;
  tags: string[];
}

const STAGES: RequestStage[] = [
  {
    id: "ingress",
    title: "Client Ingress",
    sub: "HTTP · STOMP",
    icon: "globe",
    detail:
      "HTTP APIs and STOMP WebSocket sessions arrive at the same Spring Boot edge, whether a request is a REST call or a live market tick.",
    tags: ["HTTP", "STOMP", "WebSocket"],
  },
  {
    id: "security",
    title: "Security Gate",
    sub: "Spring Security",
    icon: "shield",
    detail:
      "Spring Security validates JWT headers. @PreAuthorize rules sit on service methods across 30+ multi-tenant modules, so permissions stay beside the logic they protect.",
    tags: ["JWT", "@PreAuthorize", "RBAC"],
  },
  {
    id: "workers",
    title: "Async Workers",
    sub: "@Async · CompletableFuture",
    icon: "zap",
    detail:
      "Batch chunks run on @Async workers and join through CompletableFuture. The same worker pool carries asynchronous notification and report work.",
    tags: ["@Async", "CompletableFuture", "Batching"],
  },
  {
    id: "data",
    title: "SQL Server / S3",
    sub: "Composite indexes · parameterized HQL",
    icon: "database",
    detail:
      "Records persist to composite-indexed MS SQL Server tables through parameterized queries, with AWS S3 for object storage.",
    tags: ["MS SQL Server", "S3", "Parameterized HQL"],
  },
];

export function RequestPathScrolly() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || typeof IntersectionObserver === "undefined") return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>(".scrolly-step"));
    if (steps.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = steps.indexOf(entry.target as HTMLElement);
          if (index >= 0) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="arch-request-path"
      className="section arch-request-path"
      aria-labelledby="arch-request-path-title"
    >
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Architecture map</p>
          <h2 id="arch-request-path-title" className="section-title">
            How a request moves through the system
          </h2>
          <p className="section-lede">
            A simplified map of the hops behind the case studies below. Not every endpoint takes
            every hop, but these are the layers where backend behaviour is decided.
          </p>
        </div>

        <div className="scrolly-layout">
          <div className="scrolly-diagram-wrap">
            <div
              className="scrolly-diagram"
              role="img"
              aria-label="Request path diagram: Client Ingress (HTTP and STOMP), Security Gate (Spring Security), Async Workers (@Async and CompletableFuture), then SQL Server and S3 storage."
            >
              {STAGES.map((stage, index) => {
                const state = index === active ? "active" : index < active ? "passed" : "upcoming";
                return (
                  <div className="scrolly-diagram-item" key={stage.id}>
                    <div className="scrolly-node" data-state={state}>
                      <span className="scrolly-node-icon" aria-hidden="true">
                        <Icon name={stage.icon} size={19} />
                      </span>
                      <span className="scrolly-node-copy">
                        <span className="scrolly-node-title">{stage.title}</span>
                        <span className="scrolly-node-sub">{stage.sub}</span>
                      </span>
                      <span className="scrolly-node-dot" aria-hidden="true" />
                    </div>
                    {index < STAGES.length - 1 ? (
                      <span className="scrolly-connector" data-state={state} aria-hidden="true">
                        <span className="scrolly-packet" />
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="scrolly-steps" ref={listRef}>
            {STAGES.map((stage, index) => (
              <article
                key={stage.id}
                className={`scrolly-step${index === active ? " is-active" : ""}`}
                data-active={index === active ? "true" : "false"}
                aria-labelledby={`scrolly-${stage.id}-title`}
              >
                <h3 id={`scrolly-${stage.id}-title`} className="scrolly-step-title">
                  <span className="scrolly-step-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  {stage.title}
                </h3>
                <p className="scrolly-step-text">{stage.detail}</p>
                <ul className="scrolly-tags" aria-label={`${stage.title} tags`}>
                  {stage.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
