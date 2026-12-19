import { faqs } from "../content/faq";
import { profile, SITE_URL } from "../content/profile";
import { certifications } from "../content/certifications";

export type RouteId = "home" | "resume" | "code-architecture" | "not-found";

export interface RouteMeta {
  id: RouteId;
  path: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  robots: string;
}

export const routeMeta: Record<RouteId, RouteMeta> = {
  home: {
    id: "home",
    path: "/",
    title: "Vikas Jaiswal — Java Spring Boot Backend Developer",
    description:
      "4+ years building secure, scalable Java & Spring Boot backend systems across FinTech, Healthcare, EdTech, and Logistics. Azure-certified (AZ-900, DP-900).",
    ogImage: `${SITE_URL}/assets/og-portfolio-preview.png`,
    ogImageAlt:
      "Vikas Jaiswal — Java Spring Boot Backend Developer. I build the backends that move money, data, and messages.",
    robots: "index, follow",
  },
  resume: {
    id: "resume",
    path: "/resume/",
    title: "Résumé — Vikas Jaiswal | Java Spring Boot Backend Developer",
    description:
      "ATS-friendly résumé of Vikas Jaiswal, Java Backend Developer in Mumbai (4+ years). Experience at WEQ Technologies, Medify Nexus, and Wipro.",
    ogImage: `${SITE_URL}/assets/og-resume-preview.png`,
    ogImageAlt:
      "Vikas Jaiswal — Résumé. 4+ years, Java 8–25, Spring Boot, Azure certified (AZ-900, DP-900).",
    robots: "index, follow",
  },
  "code-architecture": {
    id: "code-architecture",
    path: "/code-architecture/",
    title: "Code & System Architecture — Vikas Jaiswal",
    description:
      "Backend architecture deep dives: WebSocket market-tick fan-out, async healthcare batching, parameterized HQL & method-level RBAC, and core capabilities.",
    ogImage: `${SITE_URL}/assets/og-architecture-preview.png`,
    ogImageAlt:
      "Code & System Architecture Notes — One-to-many tick fan-out, pipeline split, parameterized HQL and RBAC.",
    robots: "index, follow",
  },
  "not-found": {
    id: "not-found",
    path: "/404.html",
    title: "Page not found — Vikas Jaiswal",
    description: "The requested page could not be found. Return to Vikas Jaiswal's portfolio.",
    ogImage: `${SITE_URL}/assets/og-portfolio-preview.png`,
    ogImageAlt: "Vikas Jaiswal — Java Spring Boot Backend Developer.",
    robots: "noindex, follow",
  },
};

export const routeCanonical: Record<RouteId, string> = {
  home: `${SITE_URL}/`,
  resume: `${SITE_URL}/resume/`,
  "code-architecture": `${SITE_URL}/code-architecture/`,
  "not-found": `${SITE_URL}/404.html`,
};

export const SITE_NAME = "Vikas Jaiswal — Java Spring Boot Backend Developer";

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: [
      "Vikas Jaiswal Java Developer",
      "Vikas Java Developer",
      "Vikas Jaiswal Spring Boot Developer",
    ],
    url: `${SITE_URL}/`,
    email: `mailto:${profile.email}`,
    jobTitle: profile.role,
    description:
      "Java Spring Boot Backend Developer with 4+ years building secure, scalable backend systems across FinTech, Healthcare, EdTech, and Logistics.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400055",
      addressCountry: "IN",
    },
    sameAs: [profile.github, profile.linkedin, profile.x, profile.telegram],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "NMFC College, Mumbai",
    },
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.name,
      url: cert.url,
    })),
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "JPA",
      "REST APIs",
      "WebSocket (STOMP)",
      "MS SQL Server",
      "MySQL",
      "Query Optimization",
      "Multithreading",
      "RBAC",
      "OAuth2",
      "JWT",
      "AWS S3",
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function jsonLdForRoute(route: RouteId): string[] {
  const blocks: unknown[] = [];
  if (route === "home") {
    blocks.push(personSchema(), faqSchema());
  }
  if (route === "resume") {
    blocks.push(personSchema(), {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: routeMeta.resume.title,
      url: routeCanonical.resume,
      description: routeMeta.resume.description,
      about: { "@type": "Person", name: profile.name },
    });
    blocks.push(
      breadcrumbSchema([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Résumé", url: routeCanonical.resume },
      ]),
    );
  }
  if (route === "code-architecture") {
    blocks.push(
      breadcrumbSchema([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Code & System Architecture", url: routeCanonical["code-architecture"] },
      ]),
    );
  }
  return blocks.map((block) => JSON.stringify(block).replace(/</g, "\\u003c"));
}
