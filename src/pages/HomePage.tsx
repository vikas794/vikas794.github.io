import { caseStudies } from "../content/caseStudies";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { HeroSection } from "../components/HeroSection";
import { HowIWorkSection } from "../components/HowIWorkSection";
import { CapabilityMatrix } from "../components/CapabilityMatrix";
import { ExperienceSection } from "../components/ExperienceSection";
import { AtlasSection } from "../components/AtlasSection";
import { AlsoShippedSection } from "../components/AlsoShippedSection";
import { CertificationsSection } from "../components/CertificationsSection";
import { FaqSection } from "../components/FaqSection";
import { SectionHeader } from "../components/SectionHeader";
import { SectionRail } from "../components/SectionRail";
import { StatementSection } from "../components/StatementSection";

export function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="page-home">
      <HeroSection />
      <StatementSection />

      <section id="case-studies" className="section case-studies" aria-labelledby="case-studies-title">
        <div className="container">
          <SectionHeader
            id="case-studies-title"
            eyebrow="02 — Production proof"
            title="Three systems where the bottleneck lost."
            lede="Each case study pairs the visual flow with verified outcomes and the trade-offs behind them. Open a drawer for code, execution flow, and what I would change next."
          />

          <div className="case-study-list">
            {caseStudies.map((study, index) => (
              <CaseStudyCard study={study} index={index} key={study.id} />
            ))}
          </div>
        </div>
      </section>

      <HowIWorkSection />
      <CapabilityMatrix />
      <ExperienceSection />
      <AtlasSection />
      <AlsoShippedSection />
      <CertificationsSection />
      <FaqSection />
      <SectionRail />
    </main>
  );
}
