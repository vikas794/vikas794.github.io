import { profile } from "../content/profile";

const breakIndex = profile.philosophy.lastIndexOf(". ");
const mainSentence =
  breakIndex > 0 ? profile.philosophy.slice(0, breakIndex + 1) : profile.philosophy;
const closingSentence = breakIndex > 0 ? profile.philosophy.slice(breakIndex + 1).trim() : "";

export function StatementSection() {
  return (
    <section className="statement-band" aria-label="Working philosophy">
      <div className="container">
        <blockquote className="statement-quote">
          <p>
            <span className="statement-main">{mainSentence}</span>
            {closingSentence ? (
              <>
                {" "}
                <span className="statement-close">{closingSentence}</span>
              </>
            ) : null}
          </p>
        </blockquote>
      </div>
    </section>
  );
}
