import { Fragment, type ReactNode } from "react";

const TOKEN_SOURCE =
  /(\/\/.*$)|("(?:\\.|[^"\\])*")|(@[A-Za-z_]\w*)|\b(void|public|private|protected|class|interface|record|return|new|for|if|else|static|final|true|false|null|List|String|CompletableFuture|Order|StringBuilder|Map|var)\b/g;

function highlightLine(line: string, lineIndex: number): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let tokenIndex = 0;
  const regex = new RegExp(TOKEN_SOURCE.source, "g");
  let match: RegExpExecArray | null;
  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const [full, comment, str, annotation, keyword] = match;
    const key = `${lineIndex}-${tokenIndex++}`;
    if (comment) {
      nodes.push(
        <span key={key} className="tok-comment">
          {full}
        </span>,
      );
      lastIndex = match.index + full.length;
      break;
    }
    if (str) {
      nodes.push(
        <span key={key} className="tok-string">
          {full}
        </span>,
      );
    } else if (annotation) {
      nodes.push(
        <span key={key} className="tok-annotation">
          {full}
        </span>,
      );
    } else if (keyword) {
      nodes.push(
        <span key={key} className="tok-keyword">
          {full}
        </span>,
      );
    } else {
      nodes.push(full);
    }
    lastIndex = match.index + full.length;
  }
  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

export function CodeBlock({
  code,
  className = "",
  ariaLabel,
}: {
  code: string;
  className?: string;
  ariaLabel?: string;
}) {
  const lines = code.split("\n");
  return (
    <pre className={`code-block ${className}`.trim()} tabIndex={0} aria-label={ariaLabel}>
      <code>
        {lines.map((line, index) => (
          <Fragment key={index}>
            {highlightLine(line, index)}
            {index < lines.length - 1 ? "\n" : null}
          </Fragment>
        ))}
      </code>
    </pre>
  );
}
