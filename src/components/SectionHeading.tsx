import type { ReactNode } from "react";

// Oversized grotesk h2, with an optional action on the right that sits on
// the heading's baseline. No section numbers: the order carries nothing.
export default function SectionHeading({
  id,
  children,
  action,
}: {
  id: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="section-head">
      <h2 id={id} className="t-section">
        {children}
      </h2>
      {action}
    </div>
  );
}
