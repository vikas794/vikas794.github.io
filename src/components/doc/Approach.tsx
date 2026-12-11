import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { APPROACH_STATEMENT, HOW_I_WORK } from "../../content/approach";

const WORDS = APPROACH_STATEMENT.split(" ");

// The page's scroll moment: the statement lights word by word as it crosses
// the screen (--p, 0..1, set here; each word reads its own index). Without
// JS or with reduced motion --p stays 1 and every word is fully lit.
export default function Approach() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top is at 85% of the screen, 1 when its bottom reaches 45%.
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.4);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="approach" aria-labelledby="approach-title" className="section">
      <div className="site-wrap">
        <div className="approach-grid">
          <h2 id="approach-title" className="side-title">
            How I work
          </h2>
          <p ref={ref} className="approach-statement" style={{ "--n": WORDS.length } as CSSProperties}>
            {WORDS.map((w, i) => (
              <span key={i} className="lit" style={{ "--i": i } as CSSProperties}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        <ol className="principles">
          {HOW_I_WORK.map((h) => {
            const [topic, rule] = h.lead.split(": ");
            return (
              <li key={h.lead} className="principle">
                <p className="principle-topic">{topic}</p>
                <p className="principle-rule">{rule}</p>
                <p className="principle-body">{h.body}</p>
              </li>
            );
          })}
        </ol>

        <Link to="/about/" className="text-link group">
          More about me and my credentials
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
