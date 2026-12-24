import type { ReactNode } from "react";

export function SectionHeader({
  id,
  title,
  lede,
  level = 2,
}: {
  id?: string;
  title: ReactNode;
  lede?: ReactNode;
  level?: 1 | 2;
}) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className="section-head">
      <Heading id={id} className="section-title">
        {title}
      </Heading>
      {lede ? <p className="section-lede">{lede}</p> : null}
      {/* keeps the heading order intact: the cards below a page title are h3 */}
      {level === 1 ? <h2 className="sr-only">Details</h2> : null}
    </div>
  );
}
