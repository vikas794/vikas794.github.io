import type { IconName } from "./types";

export interface Skill {
  label: string;
  // The work that used it. Skills with an answer are listed first.
  usedFor?: string;
}

export interface SkillDomain {
  id: string;
  title: string;
  core: Skill[];
  supporting: Skill[];
}

// Source of truth: the five-domain capability matrix. React is intentionally
// absent — it is only the portfolio build tool and appears in the personal
// Atlas project stack.
export const skillDomains: SkillDomain[] = [
  {
    id: "core-backend",
    title: "Core Backend",
    core: [
      { label: "Java (8, 17, 21, 25)", usedFor: "Every job since 2022; Java 21 on the trading platform" },
      { label: "Spring Boot (3 & 4)", usedFor: "Trading platform, and backend services at Wipro" },
      { label: "Spring MVC" },
      { label: "Spring Data JPA" },
      { label: "Hibernate" },
      { label: "REST APIs", usedFor: "Healthcare partner APIs, and 15+ APIs at Wipro" },
      { label: "WebSockets (STOMP)", usedFor: "Live market ticks on the trading platform" },
      { label: "Webhooks" },
    ],
    supporting: [{ label: "Thymeleaf" }],
  },
  {
    id: "security-auth",
    title: "Security & Auth",
    core: [
      { label: "Spring Security", usedFor: "Trading platform and healthcare APIs" },
      { label: "JWT", usedFor: "Healthcare partner APIs and live video rooms" },
      { label: "OAuth2" },
      { label: "RBAC (@PreAuthorize)", usedFor: "30+ multi-tenant modules at WEQ Technologies" },
      { label: "Parameterized HQL/SQL" },
    ],
    supporting: [
      { label: "AWS Parameter Store" },
      { label: "Field Encryption (AES-256-GCM)" },
    ],
  },
  {
    id: "database-query-tuning",
    title: "Database & Query Tuning",
    core: [
      { label: "MS SQL Server", usedFor: "Healthcare records and reporting" },
      { label: "MySQL" },
      { label: "JPA/JPQL" },
      { label: "Query Optimization", usedFor: "Healthcare reports, made 2x faster" },
      { label: "Composite Indexing", usedFor: "Healthcare reporting tables" },
      { label: "DDD Schema Design" },
    ],
    supporting: [
      { label: "Stored Procedures" },
      { label: "Flyway Migrations" },
    ],
  },
  {
    id: "performance-integrations",
    title: "Performance & Integrations",
    core: [
      { label: "Spring AI (Ollama)", usedFor: "AI assistant over PDFs and SQL" },
      { label: "Multithreading", usedFor: "Healthcare batch processing" },
      { label: "@Async", usedFor: "Healthcare batches and trading notifications" },
      { label: "Streams API" },
      { label: "Spring Scheduler" },
      { label: "Kite Connect" },
      { label: "100MS SDK" },
      { label: "Razorpay" },
    ],
    supporting: [
      { label: "Python ETL" },
      { label: "Bash" },
      { label: "FCM V1" },
      { label: "WhatsApp API" },
      { label: "iText7" },
      { label: "YouTube Data API" },
    ],
  },
  {
    id: "cloud-devops-ui",
    title: "Cloud, DevOps & UI Basics",
    core: [
      { label: "AWS S3", usedFor: "PDF invoices on the trading platform" },
      { label: "CI/CD Pipelines" },
      { label: "Git & GitHub" },
      { label: "Maven" },
      { label: "Linux CLI" },
    ],
    supporting: [
      { label: "Swagger/OpenAPI" },
      { label: "Postman" },
      { label: "Angular" },
      { label: "TypeScript" },
      { label: "PrimeNG" },
      { label: "HTML5" },
      { label: "SCSS" },
    ],
  },
];

export function iconForTechnology(label: string): IconName {
  const normalized = label.toLowerCase();
  const rules: Array<[RegExp, IconName]> = [
    [/java time|java/, "java"],
    [/spring boot/, "springboot"],
    [/spring security/, "springsecurity"],
    [/spring/, "spring"],
    [/hibernate/, "hibernate"],
    [/sql server/, "sqlserver"],
    [/mysql/, "mysql"],
    [/aws s3|s3/, "amazons3"],
    [/parameter store|aws/, "aws"],
    [/razorpay/, "razorpay"],
    [/kite/, "zerodha"],
    [/100ms/, "video"],
    [/itext/, "itext"],
    [/fcm|firebase/, "firebase"],
    [/whatsapp/, "whatsapp"],
    [/youtube/, "youtube"],
    [/python|etl/, "python"],
    [/jwt/, "jwt"],
    [/oauth/, "oauth"],
    [/maven/, "maven"],
    [/git/, "github"],
    [/jira/, "jira"],
    [/angular/, "angular"],
    [/typescript/, "typescript"],
    [/thymeleaf/, "thymeleaf"],
    [/webhook/, "webhook"],
    [/websocket|stomp/, "websocket"],
    [/multithread|thread/, "threads"],
    [/@async|async/, "async"],
    [/rest/, "rest"],
  ];
  for (const [pattern, icon] of rules) {
    if (pattern.test(normalized)) return icon;
  }
  return "server";
}
