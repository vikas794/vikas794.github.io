import { faqs } from "../content/faq";
import { profile, SITE_URL } from "../content/profile";
import { certifications } from "../content/certifications";

export type RouteId = "home" | "projects" | "experience" | "about" | "contact" | "resume" | "code-architecture" | "not-found";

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
    title: "Vikas Jaiswal Portfolio | Java Spring Boot Developer, Mumbai",
    description:
      "Portfolio of Vikas Jaiswal, Java Spring Boot backend developer in Mumbai, India. Case studies in trading, healthcare and secure APIs, plus résumé and contact.",
    ogImage: `${SITE_URL}/assets/og-portfolio-preview.png`,
    ogImageAlt:
      "Vikas Jaiswal — Java Spring Boot Backend Developer. I build the backends that move money, data, and messages.",
    robots: "index, follow",
  },
  resume: {
    id: "resume",
    path: "/resume/",
    title: "Vikas Jaiswal Résumé | Java Spring Boot Backend Developer",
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
    title: "Backend Code & System Architecture | Vikas Jaiswal",
    description:
      "Backend architecture deep dives: WebSocket market-tick fan-out, async healthcare batching, parameterized HQL & method-level RBAC, and core capabilities.",
    ogImage: `${SITE_URL}/assets/og-architecture-preview.png`,
    ogImageAlt:
      "Code & System Architecture Notes — One-to-many tick fan-out, pipeline split, parameterized HQL and RBAC.",
    robots: "index, follow",
  },
  projects: {
    id: "projects",
    path: "/projects/",
    title: "Vikas Jaiswal Projects | Java Backend Case Studies",
    description:
      "Backend projects by Vikas Jaiswal: an AI assistant, live market-tick fan-out, healthcare API performance, SQL injection hardening, and the Atlas personal project.",
    ogImage: `${SITE_URL}/assets/og-portfolio-preview.png`,
    ogImageAlt: "Vikas Jaiswal — Java Spring Boot Backend Developer.",
    robots: "index, follow",
  },
  experience: {
    id: "experience",
    path: "/experience/",
    title: "Vikas Jaiswal Experience | WEQ, Medify Nexus, Wipro",
    description:
      "Work history of Vikas Jaiswal: Java backend development at WEQ Technologies, Medify Nexus and Wipro since 2022, with Azure certifications.",
    ogImage: `${SITE_URL}/assets/og-resume-preview.png`,
    ogImageAlt: "Vikas Jaiswal — Java Spring Boot Backend Developer.",
    robots: "index, follow",
  },
  about: {
    id: "about",
    path: "/about/",
    title: "About Vikas Jaiswal | Java Backend Developer in Mumbai",
    description:
      "Who Vikas Jaiswal is: a Java Spring Boot backend developer in Mumbai. How he works, his full skill set, and answers to common hiring questions.",
    ogImage: `${SITE_URL}/assets/og-portfolio-preview.png`,
    ogImageAlt: "Vikas Jaiswal — Java Spring Boot Backend Developer.",
    robots: "index, follow",
  },
  contact: {
    id: "contact",
    path: "/contact/",
    title: "Contact Vikas Jaiswal | Java Backend Developer, Mumbai",
    description:
      "Send Vikas Jaiswal a message about a Java backend role. Open to remote, hybrid and on-site work from Mumbai.",
    ogImage: `${SITE_URL}/assets/og-portfolio-preview.png`,
    ogImageAlt: "Vikas Jaiswal — Java Spring Boot Backend Developer.",
    robots: "index, follow",
  },
  "not-found": {
    id: "not-found",
    path: "/404.html",
    title: "Page not found | Vikas Jaiswal",
    description: "The requested page could not be found. Return to Vikas Jaiswal's portfolio.",
    ogImage: `${SITE_URL}/assets/og-portfolio-preview.png`,
    ogImageAlt: "Vikas Jaiswal — Java Spring Boot Backend Developer.",
    robots: "noindex, follow",
  },
};

export const routeCanonical: Record<RouteId, string> = {
  home: `${SITE_URL}/`,
  projects: `${SITE_URL}/projects/`,
  experience: `${SITE_URL}/experience/`,
  about: `${SITE_URL}/about/`,
  contact: `${SITE_URL}/contact/`,
  resume: `${SITE_URL}/resume/`,
  "code-architecture": `${SITE_URL}/code-architecture/`,
  "not-found": `${SITE_URL}/404.html`,
};

// Google shows this next to the result; without it the result says "GitHub".
export const SITE_NAME = "Vikas Jaiswal";

// One id for the person, so every page describes the same Vikas Jaiswal.
const PERSON_ID = `${SITE_URL}/#person`;

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: ["Vikas Jaiswal Portfolio", "Vikas Portfolio", "vikas794.github.io"],
    url: `${SITE_URL}/`,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function profilePageSchema(route: "home" | "about") {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: routeMeta[route].title,
    url: routeCanonical[route],
    mainEntity: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: `${SITE_URL}/` },
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    givenName: "Vikas",
    familyName: "Jaiswal",
    image: `${SITE_URL}/media/portrait-day-640.webp`,
    alternateName: [
      "Vikas Jaiswal Java Developer",
      "Vikas Java Developer",
      "Vikas Jaiswal Spring Boot Developer",
    ],
    url: `${SITE_URL}/`,
    email: `mailto:${profile.email}`,
    jobTitle: profile.role,
    worksFor: { "@type": "Organization", name: "WEQ Technologies" },
    description:
      "Java Spring Boot Backend Developer with 4+ years building secure, scalable backend systems across FinTech, Healthcare, EdTech, and Logistics.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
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
    blocks.push(websiteSchema(), profilePageSchema("home"), personSchema());
  }
  if (route === "projects") {
    blocks.push(
      breadcrumbSchema([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Projects", url: routeCanonical.projects },
      ]),
    );
  }
  if (route === "experience") {
    blocks.push(
      breadcrumbSchema([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Experience", url: routeCanonical.experience },
      ]),
    );
  }
  if (route === "about") {
    blocks.push(profilePageSchema("about"), faqSchema());
    blocks.push(
      breadcrumbSchema([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "About", url: routeCanonical.about },
      ]),
    );
  }
  if (route === "contact") {
    blocks.push(
      breadcrumbSchema([
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Contact", url: routeCanonical.contact },
      ]),
    );
  }
  if (route === "resume") {
    blocks.push(personSchema(), {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: routeMeta.resume.title,
      url: routeCanonical.resume,
      description: routeMeta.resume.description,
      about: { "@type": "Person", "@id": PERSON_ID, name: profile.name },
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
