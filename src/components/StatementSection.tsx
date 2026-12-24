import type { CSSProperties } from "react";
import { profile } from "../content/profile";

const breakIndex = profile.philosophy.lastIndexOf(". ");
const mainSentence =
  breakIndex > 0 ? profile.philosophy.slice(0, breakIndex + 1) : profile.philosophy;
const closingSentence = breakIndex > 0 ? profile.philosophy.slice(breakIndex + 1).trim() : "";

// Every word knows its turn, so scrolling can light them one after another.
function words(text: string, from = 0) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 ? " " : null}
      <span className="statement-word" style={{ "--i": from + index } as CSSProperties}>
        {word}
      </span>
    </span>
  ));
}

export function StatementSection() {
  return (
    <section className="statement-band" aria-label="Working philosophy">
      <div className="container">
        <blockquote className="statement-quote">
          <p>
            <span className="statement-main">{words(mainSentence)}</span>
            {closingSentence ? (
              <>
                {" "}
                <span className="statement-close">{words(closingSentence, mainSentence.split(" ").length)}</span>
              </>
            ) : null}
          </p>
        </blockquote>
      </div>
    </section>
  );
}
