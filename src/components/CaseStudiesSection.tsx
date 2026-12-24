import { caseStudies } from "../content/caseStudies";
import { CaseStudyCard } from "./CaseStudyCard";
import { SectionHeader } from "./SectionHeader";

export function CaseStudiesSection({ level }: { level?: 1 | 2 }) {
  return (
    <section id="case-studies" className="section case-studies" aria-labelledby="case-studies-title">
      <div className="container">
        <SectionHeader
          id="case-studies-title"
          level={level}
          title="Three systems where the bottleneck lost."
        />

        <div className="case-study-list">
          {caseStudies.map((study, index) => (
            <CaseStudyCard study={study} index={index} key={study.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
