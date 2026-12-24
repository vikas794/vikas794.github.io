import { useEffect, useRef } from "react";
import { Icon } from "./Icon";

export function QuerySanitizationVisual({ id = "query" }: { id?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);
  const beforeId = `${id}-before`;
  const afterId = `${id}-after`;
  const groupName = `${id}-mode`;

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const before = root.querySelector<HTMLInputElement>(`.query-radio-before`);
    const after = root.querySelector<HTMLInputElement>(`.query-radio-after`);
    const update = () => {
      const live = liveRef.current;
      if (!live) return;
      if (after?.checked) {
        live.textContent =
          "Showing After code panel: parameterized query with method-level @PreAuthorize.";
      } else if (before?.checked) {
        live.textContent = "Showing Before code panel: concatenated HQL, injection surface.";
      }
    };
    before?.addEventListener("change", update);
    after?.addEventListener("change", update);
    return () => {
      before?.removeEventListener("change", update);
      after?.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="query-visual" ref={containerRef}>
      <input
        type="radio"
        name={groupName}
        id={beforeId}
        className="query-radio query-radio-before"
        defaultChecked
      />
      <input type="radio" name={groupName} id={afterId} className="query-radio query-radio-after" />

      <div className="query-head">
        <span className="query-file mono">OrderRepositoryImpl.java</span>
        <div className="lock-strip" role="img" aria-label="An injected input is stopped at the gate; a bound parameter passes.">
          <code className="lock-bad">&apos; OR 1=1</code>
          <span className="lock-badge">
            <Icon name="lock" size={26} />
          </span>
          <code className="lock-good">:status</code>
        </div>
        <div className="query-tabs" role="group" aria-label="Query code view">
          <label htmlFor={beforeId} className="query-tab query-tab-before">
            Before
          </label>
          <label htmlFor={afterId} className="query-tab query-tab-after">
            After
          </label>
        </div>
      </div>

      <div className="query-panels">
        <section className="query-panel query-before" aria-label="Before: concatenated HQL">
          <div className="query-panel-head">
            <span className="query-panel-title mono">Before: Concatenated HQL</span>
            <span className="code-badge code-badge-danger">Injection Surface</span>
          </div>
          <pre className="query-code" tabIndex={0} aria-label="Before: concatenated HQL code">
            <code>
              <span className="code-line">
                <span className="tok-comment">{"// Before: user input is spliced into the query text."}</span>
              </span>
              <span className="code-line">
                <span className="tok-keyword">String</span> hql ={" "}
                <span className="tok-string">{"\"from Order o where o.status = '\""}</span>{" "}
                <span className="tok-danger">+ status +</span>{" "}
                <span className="tok-string">{"\"'\""}</span>;
              </span>
              <span className="code-line">session.createQuery(hql).list();</span>
            </code>
          </pre>
        </section>

        <section className="query-panel query-after" aria-label="After: parameterized query with method-level authorization">
          <div className="query-panel-head">
            <span className="query-panel-title mono">After: Parameterized + @PreAuthorize</span>
            <span className="code-badge code-badge-success">
              <Icon name="lock" size={14} />
              0 Concat Sites, 30+ Modules
            </span>
          </div>
          <pre
            className="query-code"
            tabIndex={0}
            aria-label="After: parameterized query with method-level authorization code"
          >
            <code>
              <span className="code-line">
                <span className="tok-comment">{"// After: the query text is constant; the value is bound."}</span>
              </span>
              <span className="code-line">
                session.createQuery(<span className="tok-string">{"\"from Order o where o.status = :status\""}</span>,
                Order.class)
              </span>
              <span className="code-line">
                {"  "}.setParameter(<span className="tok-string">{"\"status\""}</span>, status)
              </span>
              <span className="code-line">{"  "}.list();</span>
              <span className="code-line tok-success">@PreAuthorize({"\"hasRole('ADMIN')\""})</span>
            </code>
          </pre>
        </section>
      </div>

      <p className="sr-only" aria-live="polite" ref={liveRef}>
        Query sanitization before and after code panels.
      </p>
    </div>
  );
}
