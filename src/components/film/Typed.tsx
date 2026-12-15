import { Fragment } from "react";

// The headline is plain text in the HTML. Each letter gets an index so the
// CSS intro can type it; without the intro the spans are invisible to the eye.
export default function Typed({ words }: { words: { text: string; em?: boolean }[] }) {
  let i = 0;
  return (
    <>
      {words.map((w, wi) => {
        const letters = (
          <span className="w">
            {[...w.text].map((c) => (
              <span key={i} className="ch" style={{ "--i": i++ } as React.CSSProperties}>
                {c}
              </span>
            ))}
          </span>
        );
        return (
          <Fragment key={wi}>
            {w.em ? <em>{letters}</em> : letters}
            {wi < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </>
  );
}
