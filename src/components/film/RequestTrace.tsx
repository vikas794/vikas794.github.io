import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { trace } from "../../content/trace";

// One request travels a rail; each checkpoint lights as the packet reaches it.
// The static page already shows every checkpoint at full strength; the dimming
// only applies once JS runs (.is-live), so nothing is hidden without it.
export default function RequestTrace() {
  const rail = useRef<HTMLOListElement>(null);
  const log = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = rail.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...el.querySelectorAll<HTMLElement>(".tr-stop")];
    const logEl = log.current;
    const logs = [...(logEl?.children ?? [])] as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = innerHeight * 0.62;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, (line - box.top) / box.height))));
      items.forEach((li, i) => {
        const on = li.getBoundingClientRect().top < line;
        li.classList.toggle("is-on", on);
        logs[i]?.classList.toggle("is-on", on);
      });
    };
    const tick = () => { raf ||= requestAnimationFrame(update); };
    el.classList.add("is-live");
    logEl?.classList.add("is-live");
    update();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
      el.classList.remove("is-live");
      logEl?.classList.remove("is-live");
    };
  }, []);

  return (
    <section id="trace" className="fm-scene fm-trace" aria-labelledby="trace-h">
      <div className="fm-wrap">
        <h2 id="trace-h" className="fm-h2">
          Follow one request.
        </h2>
        <p className="fm-lede">Every request that reaches my code passes the same checkpoints. Scroll to send one through.</p>
        <div className="tr-grid">
        <ol className="tr-rail" ref={rail}>
          <li className="tr-packet" aria-hidden="true" />
          {trace.map((s, i) => (
            <li key={s.id} className="tr-stop" data-tone={s.tone}>
              <span className="tr-node" aria-hidden="true" />
              <p className="tr-tag">
                <span>{String(i + 1).padStart(2, "0")}</span> {s.tag}
              </p>
              <h3 className="tr-title">{s.title}</h3>
              <p className="tr-line">{s.line}</p>
              <code className="tr-code">{s.code}</code>
            </li>
          ))}
        </ol>
        <aside className="tr-aside" aria-hidden="true">
          <p className="tr-aside-h">request log <span>illustrative</span></p>
          <ol ref={log}>
            {trace.map((s) => (
              <li key={s.id} data-tone={s.tone}>
                {s.log}
              </li>
            ))}
          </ol>
        </aside>
        </div>
        <Link to="/projects/" className="fm-link">
          See all eight capabilities
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
