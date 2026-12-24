import { CaseStudiesSection } from "../components/CaseStudiesSection";
import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/HeroSection";
import { HowIWorkSection } from "../components/HowIWorkSection";
import { CapabilityMatrix } from "../components/CapabilityMatrix";
import { ExperienceSection } from "../components/ExperienceSection";
import { AtlasSection } from "../components/AtlasSection";
import { AlsoShippedSection } from "../components/AlsoShippedSection";
import { CertificationsSection } from "../components/CertificationsSection";
import { SectionRail } from "../components/SectionRail";
import { StatementSection } from "../components/StatementSection";

export function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="page-home">
      <HeroSection />
      <StatementSection />

      <CaseStudiesSection />

      <HowIWorkSection />
      <CapabilityMatrix />
      <ExperienceSection />
      <AtlasSection />
      <AlsoShippedSection />
      <CertificationsSection />
      <ContactSection />
      <SectionRail />
    </main>
  );
}
