import type { IconName } from "./types";

export interface Skill {
  label: string;
  icon: IconName;
  key?: boolean;
}

export interface SkillDomain {
  id: string;
  title: string;
  icon: IconName;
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
    icon: "server",
    core: [
      { label: "Java (8, 17, 21, 25)", key: true, icon: "java" },
      { label: "Spring Boot (3 & 4)", key: true, icon: "springboot" },
      { label: "Spring MVC", icon: "spring" },
      { label: "Spring Data JPA", icon: "spring" },
      { label: "Hibernate", icon: "hibernate" },
      { label: "REST APIs", key: true, icon: "rest" },
      { label: "WebSockets (STOMP)", key: true, icon: "websocket" },
      { label: "Webhooks", icon: "webhook" },
    ],
    supporting: [{ label: "Thymeleaf", icon: "thymeleaf" }],
  },
  {
    id: "security-auth",
    title: "Security & Auth",
    icon: "shield",
    core: [
      { label: "Spring Security", key: true, icon: "springsecurity" },
      { label: "JWT", key: true, icon: "jwt" },
      { label: "OAuth2", icon: "oauth" },
      { label: "RBAC (@PreAuthorize)", key: true, icon: "shield" },
      { label: "Parameterized HQL/SQL", icon: "parameterized" },
    ],
    supporting: [
      { label: "AWS Parameter Store", icon: "aws" },
      { label: "Field Encryption (AES-256-GCM)", icon: "encryption" },
    ],
  },
  {
    id: "database-query-tuning",
    title: "Database & Query Tuning",
    icon: "database",
    core: [
      { label: "MS SQL Server", key: true, icon: "sqlserver" },
      { label: "MySQL", icon: "mysql" },
      { label: "JPA/JPQL", icon: "spring" },
      { label: "Query Optimization", key: true, icon: "query" },
      { label: "Composite Indexing", key: true, icon: "index" },
      { label: "DDD Schema Design", icon: "ddd" },
    ],
    supporting: [
      { label: "Stored Procedures", icon: "procedure" },
      { label: "Flyway Migrations", icon: "flyway" },
    ],
  },
  {
    id: "performance-integrations",
    title: "Performance & Integrations",
    icon: "zap",
    core: [
      { label: "Multithreading", key: true, icon: "threads" },
      { label: "@Async", key: true, icon: "async" },
      { label: "Streams API", icon: "streams" },
      { label: "Spring Scheduler", icon: "scheduler" },
      { label: "Kite Connect", icon: "kite" },
      { label: "100MS SDK", icon: "video" },
      { label: "Razorpay", icon: "razorpay" },
    ],
    supporting: [
      { label: "Python ETL", icon: "python" },
      { label: "Bash", icon: "bash" },
      { label: "FCM V1", icon: "firebase" },
      { label: "WhatsApp API", icon: "whatsapp" },
      { label: "iText7", icon: "itext" },
      { label: "YouTube Data API", icon: "youtube" },
    ],
  },
  {
    id: "cloud-devops-ui",
    title: "Cloud, DevOps & UI Basics",
    icon: "cloud",
    core: [
      { label: "AWS S3", key: true, icon: "amazons3" },
      { label: "CI/CD Pipelines", key: true, icon: "cicd" },
      { label: "Git & GitHub", icon: "git" },
      { label: "Maven", icon: "maven" },
      { label: "Linux CLI", icon: "linux" },
    ],
    supporting: [
      { label: "Swagger/OpenAPI", icon: "openapi" },
      { label: "Postman", icon: "postman" },
      { label: "Angular", icon: "angular" },
      { label: "TypeScript", icon: "typescript" },
      { label: "PrimeNG", icon: "primeng" },
      { label: "HTML5", icon: "html5" },
      { label: "SCSS", icon: "sass" },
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
