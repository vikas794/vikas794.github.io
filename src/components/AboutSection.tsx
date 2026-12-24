import { profile } from "../content/profile";
import { SectionHeader } from "./SectionHeader";

export function AboutSection() {
  const { degree, school, period } = profile.education;
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-layout">
        <div>
          <SectionHeader
            id="about-title"
            level={1}
            title="About Vikas Jaiswal"
            lede={`I am a ${profile.role} in Mumbai with ${profile.experienceYears} years of production work.`}
          />
          {profile.bio.map((paragraph) => (
            <p className="about-text" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <dl className="about-facts">
            <dt>Education</dt>
            <dd>
              {degree}, {school}, {period}
            </dd>
            <dt>Languages</dt>
            <dd>{profile.languages}</dd>
            <dt>Status</dt>
            <dd>{profile.now}</dd>
          </dl>
        </div>
        <picture className="about-portrait">
          <source srcSet="/media/portrait-day-640.avif" type="image/avif" />
          <img
            src="/media/portrait-day-640.webp"
            alt="Portrait of Vikas Jaiswal"
            width={640}
            height={785}
            fetchPriority="high"
          />
        </picture>
      </div>
    </section>
  );
}
