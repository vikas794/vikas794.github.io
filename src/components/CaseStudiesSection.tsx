import { caseStudies } from "../content/caseStudies";
import { CaseStudyCard } from "./CaseStudyCard";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

export function CaseStudiesSection({ level, brief }: { level?: 1 | 2; brief?: boolean }) {
  return (
    <section id="case-studies" className="section case-studies" aria-labelledby="case-studies-title">
      <div className="container">
        <SectionHeader
          id="case-studies-title"
          level={level}
          title="Backend work I built and fixed"
        />

        <div className="case-study-list">
          {caseStudies.map((study) => (
            <CaseStudyCard study={study} brief={brief} key={study.id} />
          ))}
        </div>
        <a className="btn btn-primary" href={brief ? "/projects/" : "/code-architecture/"}>
          <span>{brief ? "All projects" : "Full engineering notes"}</span>
          <Icon name="arrowUpRight" size={18} />
        </a>
      </div>
    </section>
  );
}
