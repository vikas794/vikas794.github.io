import { AboutSection } from "../components/AboutSection";
import { AlsoShippedSection } from "../components/AlsoShippedSection";
import { AtlasSection } from "../components/AtlasSection";
import { CapabilityMatrix } from "../components/CapabilityMatrix";
import { CaseStudiesSection } from "../components/CaseStudiesSection";
import { CertificationsSection } from "../components/CertificationsSection";
import { ContactSection } from "../components/ContactSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { FaqSection } from "../components/FaqSection";
import { HowIWorkSection } from "../components/HowIWorkSection";

export function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1}>
      <CaseStudiesSection level={1} />
      <AtlasSection />
      <AlsoShippedSection />
    </main>
  );
}

export function ExperiencePage() {
  return (
    <main id="main" tabIndex={-1}>
      <ExperienceSection level={1} />
      <CertificationsSection />
    </main>
  );
}

export function AboutPage() {
  return (
    <main id="main" tabIndex={-1}>
      <AboutSection />
      <HowIWorkSection />
      <CapabilityMatrix />
      <FaqSection />
    </main>
  );
}

export function ContactPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ContactSection level={1} />
    </main>
  );
}
