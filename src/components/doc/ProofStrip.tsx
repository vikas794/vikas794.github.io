import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { proofStrip } from "../../content/projects";
import SectionHeading from "../SectionHeading";
import CountUp from "../CountUp";

// A ledger of oversized numbers. Every number links to the case study that
// substantiates it and states how it was measured.
export default function ProofStrip() {
  return (
    <section id="results" aria-labelledby="proof" className="section section-ruled">
      <div className="site-wrap">
        <SectionHeading id="proof">
          Results, <em>measured</em>
        </SectionHeading>
        <ul className="proof">
          {proofStrip.map((m) => (
            <li key={m.label}>
              <Link to={`/projects/${m.slug}/`} className="proof-row group no-underline" data-cursor="Proof">
                <CountUp value={m.value} className="proof-num" />
                <span className="proof-text">
                  <span className="proof-label">{m.label}</span>
                  <span className="proof-method">Measured by: {m.method}</span>
                </span>
                <ArrowUpRight size={22} aria-hidden="true" className="proof-arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
