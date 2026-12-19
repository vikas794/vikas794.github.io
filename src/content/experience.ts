export interface ExperienceGroup {
  label: string;
  items: string[];
}

export interface ExperienceRole {
  period: string;
  role: string;
  company: string;
  current: boolean;
  context: string;
  groups: ExperienceGroup[];
  tech: string[];
  metricNote?: string;
}

export const experiences: ExperienceRole[] = [
  {
    period: "Jul 2025 – Present",
    role: "Software Developer",
    company: "WEQ Technologies · Mumbai",
    current: true,
    context:
      "Live algo-trading platform for retail traders featuring Zerodha Kite Connect market data and order execution, real-time WebSocket ticks, wallet billing, and payout invoicing.",
    groups: [
      {
        label: "Shipped",
        items: [
          "Engineered Zerodha Kite Connect OAuth integration and real-time market data streaming via WebSocket (STOMP), supporting thousands of concurrent users on a live trading platform.",
          "Designed a trade management system covering entry, exit, stop-loss, and bracket orders, with webhook-based real-time sync.",
          "Built a multi-channel async notification engine using FCM V1, WhatsApp Business API (Aisensy), and SMTP, dispatched through @Async.",
          "Integrated 100MS SDK with per-room JWT token generation. Built automated PDF invoices with iText7 + Thymeleaf, stored on AWS S3.",
        ],
      },
      {
        label: "Hardened",
        items: [
          "Implemented granular RBAC using Spring Security @PreAuthorize across 30+ multi-tenant modules.",
          "Replaced legacy HQL string concatenation with parameterized queries, eliminating the SQL injection surface across all modules.",
        ],
      },
      {
        label: "Improved",
        items: [
          "Migrated 30+ modules to the Java Time API (LocalDate / LocalDateTime) and standardized IST timezone handling.",
        ],
      },
    ],
    tech: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Kite Connect SDK",
      "WebSocket",
      "iText7",
      "AWS S3",
      "FCM V1",
      "Razorpay",
      "100MS SDK",
      "Angular",
    ],
  },
  {
    period: "Jan 2024 – Jul 2025",
    role: "Database Engineer & Backend Developer",
    company: "Medify Nexus · Mumbai",
    current: false,
    context:
      "Healthcare data platform handling sensitive health records with JWT-secured REST APIs for partner integrations, Python ETL ingestion, and MS SQL Server reporting.",
    metricNote: "Performance figures measured by the owner on the project.",
    groups: [
      {
        label: "Shipped",
        items: [
          "Built REST APIs secured with Spring Security + JWT, reducing external integration time by 40%.",
          "Automated Python ETL pipelines for health record processing, eliminating 80% of manual data-handling effort.",
        ],
      },
      {
        label: "Hardened",
        items: [
          "Enforced header-based auth and externalized runtime configuration for secure, environment-agnostic deployments.",
        ],
      },
      {
        label: "Improved",
        items: [
          "Boosted API throughput by 30% and cut response latency by 150ms via multithreading and @Async.",
          "Redesigned MS SQL Server schemas for 10+ modules using DDD principles; indexing strategies doubled report generation speed (2x faster / −50% time).",
        ],
      },
    ],
    tech: [
      "Spring Security",
      "JWT",
      "MS SQL Server",
      "ETL / Python",
      "Multithreading",
      "@Async",
      "DDD",
      "Java 8+",
    ],
  },
  {
    period: "Feb 2022 – Jan 2024",
    role: "Associate Software Engineer",
    company: "Wipro Pvt Ltd · Mumbai",
    current: false,
    context:
      "Enterprise backend services delivered across the full SDLC in Agile sprints, with REST APIs backed by Hibernate and tuned SQL.",
    groups: [
      {
        label: "Shipped",
        items: [
          "Developed and maintained Java / Spring Boot / Hibernate backend services across the full SDLC.",
          "Delivered 15+ RESTful APIs and rewrote SQL queries and schemas to improve performance by 30%.",
        ],
      },
      {
        label: "Team",
        items: [
          "Worked in Agile sprints across a 7-person team using Jira and GitHub, including peer reviews and design discussions.",
        ],
      },
    ],
    tech: ["Java", "Spring Boot", "Hibernate", "REST APIs", "Agile", "Jira"],
  },
];
