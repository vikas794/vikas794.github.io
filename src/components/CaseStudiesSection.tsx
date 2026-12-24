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
          title="Three production problems I fixed"
        />

        <div className="case-study-list">
          {caseStudies.map((study, index) => (
            <CaseStudyCard study={study} index={index} brief={brief} key={study.id} />
          ))}
        </div>
        {brief ? (
          <a className="btn case-more" href="/projects/">
            <span>All projects, with the full decisions</span>
            <Icon name="arrowUpRight" size={18} />
          </a>
        ) : null}
      </div>
    </section>
  );
}
