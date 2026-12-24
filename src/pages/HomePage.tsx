import { CaseStudiesSection } from "../components/CaseStudiesSection";
import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/HeroSection";
import { CapabilityMatrix } from "../components/CapabilityMatrix";
import { ExperienceSection } from "../components/ExperienceSection";
import { AtlasSection } from "../components/AtlasSection";
import { CertificationsSection } from "../components/CertificationsSection";
import { StatementSection } from "../components/StatementSection";

export function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="page-home">
      <HeroSection />
      <StatementSection />

      <CaseStudiesSection brief />

      <CapabilityMatrix brief />
      <ExperienceSection />
      <AtlasSection />
      <CertificationsSection />
      <ContactSection />
    </main>
  );
}
