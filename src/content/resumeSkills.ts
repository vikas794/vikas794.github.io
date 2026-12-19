export interface ResumeSkillGroup {
  label: string;
  items: string;
}

// Grouped for ATS readability. React is intentionally excluded: it is only the
// portfolio build tool and appears in the personal Atlas project stack.
export const resumeSkillGroups: ResumeSkillGroup[] = [
  {
    label: "Backend",
    items:
      "Java (8, 17, 21, 25), Spring Boot (3 & 4), Spring MVC, Spring Data JPA, Hibernate, REST APIs, WebSockets (STOMP), Webhooks, Thymeleaf",
  },
  {
    label: "Security",
    items:
      "Spring Security, JWT, OAuth2, RBAC (@PreAuthorize), Parameterized HQL/SQL, AWS Parameter Store, Field Encryption (AES-256-GCM)",
  },
  {
    label: "Database",
    items:
      "MS SQL Server, MySQL, JPA/JPQL, Query Optimization, Composite Indexing, DDD Schema Design, Stored Procedures, Flyway Migrations",
  },
  {
    label: "Performance & Integrations",
    items:
      "Multithreading, @Async, Streams API, Spring Scheduler, Kite Connect, 100MS SDK, Razorpay, Python ETL, Bash, FCM V1, WhatsApp API, iText7, YouTube Data API",
  },
  {
    label: "Cloud & DevOps",
    items:
      "AWS S3, CI/CD Pipelines, Git & GitHub, Maven, Linux CLI, Swagger/OpenAPI, Postman",
  },
  {
    label: "Frontend working knowledge",
    items: "Angular, TypeScript, PrimeNG, HTML5, SCSS",
  },
];
