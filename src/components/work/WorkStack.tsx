import type { CSSProperties } from "react";
import { works } from "../../content/works";
import WorkArticle from "./WorkArticle";

// Cards pin to the top as you scroll and the next one slides up over them.
// The "falls back" motion is pure CSS (see film.css), so with no support or
// with reduced motion they simply stack.
export default function WorkStack() {
  const names = works.map((_, i) => `--w${i}`);
  return (
    <ol className="wk-stack" style={{ timelineScope: names.join(", ") } as CSSProperties}>
      {works.map((w, i) => (
        <li
          key={w.id}
          className="wk-item"
          style={{ "--i": i, "--tl": names[i], "--tl-next": names[i + 1] ?? "none" } as CSSProperties}
        >
          <WorkArticle w={w} />
        </li>
      ))}
    </ol>
  );
}
