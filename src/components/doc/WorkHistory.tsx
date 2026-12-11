import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { experiences } from "../../content/experience";
import SectionHeading from "../SectionHeading";

// An editorial timeline: period, role and company, what the system was, and
// the one achievement that best stands for the role.
export default function WorkHistory() {
  return (
    <section id="experience" aria-labelledby="work-history" className="section section-ruled">
      <div className="site-wrap">
        <SectionHeading
          id="work-history"
          action={
            <Link to="/experience/" className="text-link group">
              Full history
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        >
          Where I&apos;ve worked
        </SectionHeading>
        <ol className="timeline">
          {experiences.map((e) => (
            <li key={e.company} className="tl-row">
              <p className="tl-period tabular">
                {e.period}
                {e.current && <span className="tl-now">Now</span>}
              </p>
              <div className="tl-main">
                <h3 className="tl-role">{e.role}</h3>
                <p className="tl-company">{e.company}</p>
              </div>
              <div className="tl-detail">
                <p>{e.productContext}</p>
                <p className="tl-highlight">{e.groups[0].items[0]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
