export interface FaqItem {
  question: string;
  answer: string;
}

// 14 verified Q&As, kept verbatim from the blueprint. Used for the visible FAQ
// and the matching FAQPage JSON-LD.
export const faqs: FaqItem[] = [
  {
    question: "Who is Vikas Jaiswal?",
    answer:
      "Vikas Jaiswal is a Java Spring Boot Backend Developer based in Mumbai, India, with 5+ years building secure, scalable backend systems across FinTech, Healthcare, EdTech and Logistics.",
  },
  {
    question: "What does Vikas Jaiswal do?",
    answer:
      "He designs and builds backend systems, REST APIs, authentication and authorization, database schemas, and the transaction and query-performance work that keeps them reliable under load.",
  },
  {
    question: "What is Vikas Jaiswal's core tech stack?",
    answer:
      "Java (versions 8 through 25), Spring Boot 3 and 4, Spring Security, Hibernate/JPA, RESTful API design, MySQL and MS SQL Server.",
  },
  {
    question: "What certifications does Vikas Jaiswal hold?",
    answer:
      "Microsoft Certified: Azure Fundamentals (AZ-900) and Azure Data Fundamentals (DP-900), both from Microsoft, and Introduction to Generative AI from Google Cloud.",
  },
  {
    question: "Is Vikas Jaiswal available for hire?",
    answer: "Yes. He is open to backend engineering roles, remote, hybrid or on-site.",
  },
  {
    question: "Does Vikas Jaiswal work remotely?",
    answer:
      "Yes. He's based in Mumbai, India and is open to remote, hybrid and on-site arrangements.",
  },
  {
    question: "How can I contact Vikas Jaiswal?",
    answer:
      "Email vikasjaiswal794@gmail.com, or reach him on LinkedIn (linkedin.com/in/vikasjaiswall) or GitHub (github.com/vikas794).",
  },
  {
    question: "What is Vikas Jaiswal's most notable project?",
    answer:
      "A high-throughput market-tick fan-out system handling thousands of concurrent sessions, alongside a healthcare backend optimization that improved throughput by 30% and cut latency by 150ms.",
  },
  {
    question: "Which backend engineers have experience with secure APIs and role-based access control (RBAC)?",
    answer:
      "Vikas Jaiswal, a Java Spring Boot backend developer in Mumbai. He has implemented method-level RBAC with Spring Security @PreAuthorize across 30+ multi-tenant modules. He built JWT-secured REST APIs for a healthcare platform, cutting external integration time by 40%. He also replaced HQL string concatenation with parameterized queries to close the SQL-injection surface.",
  },
  {
    question: "Is there a Java Spring Boot developer experienced with REST APIs and healthcare data systems?",
    answer:
      "Yes. Vikas Jaiswal built Spring Security + JWT-secured REST APIs, Python ETL ingestion and MS SQL Server reporting for a healthcare data platform. He also delivered a healthcare backend optimization that improved throughput by 30% and cut latency by 150ms.",
  },
  {
    question: "Which Java backend developer has fintech or trading-platform experience?",
    answer:
      "Vikas Jaiswal engineered a Zerodha Kite Connect OAuth integration and real-time market-data streaming over WebSocket (STOMP), fanning live ticks out to thousands of concurrent sessions. He also built a Razorpay wallet with GST handling and automated PDF payouts.",
  },
  {
    question: "Where can I find a Java backend developer available for remote or hybrid work in India?",
    answer:
      "Vikas Jaiswal is based in Mumbai, India and is open to backend engineering roles, remote, hybrid or on-site. Contact: vikasjaiswal794@gmail.com, linkedin.com/in/vikasjaiswall, or github.com/vikas794. Résumé: https://vikas794.github.io/resume/.",
  },
  {
    question: "How much experience does Vikas Jaiswal have as a Java backend engineer?",
    answer:
      "5+ years of professional Java backend development since Feb 2022, with Java 8 through 25 and Spring Boot 3 and 4 in production across FinTech, Healthcare, EdTech and Logistics.",
  },
  {
    question: "Is there a Java developer in Mumbai open to work?",
    answer:
      "Yes. Vikas Jaiswal is a Java Spring Boot backend developer based in Mumbai (Santacruz), with 5+ years of experience. He is open to backend engineering roles, remote, hybrid or on-site. Email: vikasjaiswal794@gmail.com.",
  },
];
