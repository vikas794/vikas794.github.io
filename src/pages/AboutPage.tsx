import Seo from "../seo/Seo";
import { profile } from "../content/profile";
import { certifications } from "../content/certifications";
import { HOW_I_WORK } from "../content/approach";
import { breadcrumbJsonLd } from "../seo/jsonld";
import Reveal, { RevealItem } from "../components/Reveal";
import HeadlineReveal from "../components/HeadlineReveal";
import SectionHeading from "../components/SectionHeading";

// Staggered two-column layout: every second principle steps down.
export default function AboutPage() {
  return (
    <>
      <Seo
        title="About | Vikas Jaiswal · Java Backend Developer"
        description="How Vikas Jaiswal works: API design, security, performance and team opinions from 4+ years of backend work."
        path="/about/"
      />
      <script type="application/ld+json">
        {JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about/" },
          ])
        )}
      </script>
      <div className="site-wrap page-wrap">
        <HeadlineReveal
          id="about-h1"
          text="I turn business requirements into boring, reliable backends."
          highlight="boring, reliable"
          className="t-display max-w-[18ch]"
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <p className="font-display text-xl leading-snug tracking-tight lg:col-span-8 lg:max-w-none lg:text-[1.75rem]">
            I&apos;m {profile.name}, a {profile.role} with {profile.experienceYears}+ years across{" "}
            {profile.domains.join(", ").toLowerCase()}. My work lives where nobody looks until it breaks:{" "}
            <em>transaction boundaries, auth checks, query plans, retry behaviour.</em> I like it there.
          </p>
        </div>

        <section aria-labelledby="how-i-work" className="mt-24">
          <SectionHeading id="how-i-work">
            How I work
          </SectionHeading>
          <Reveal className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {HOW_I_WORK.map((h, i) => (
              <RevealItem key={h.lead} className="border-t border-rule pt-5">
                <p className="margin-num text-4xl" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 text-small leading-relaxed text-ink-2">
                  <strong className="font-display text-xl font-medium leading-snug text-ink md:text-2xl">{h.lead}</strong>
                  <span className="mt-3 block">{h.body}</span>
                </p>
              </RevealItem>
            ))}
          </Reveal>
        </section>

        <section aria-labelledby="credentials" className="mt-28">
          <SectionHeading id="credentials">
            Credentials
          </SectionHeading>
          <Reveal className="ledger mt-8 max-w-evidence">
            {certifications.map((c) => (
              <RevealItem key={c.id}>
                <span className="ledger-label">{c.issuer}</span>
                <span className="ledger-value">
                  <a href={c.url} target="_blank" rel="noopener noreferrer">
                    {c.name}
                  </a>
                </span>
              </RevealItem>
            ))}
          </Reveal>
        </section>
      </div>
    </>
  );
}
