export interface FaqItem {
  question: string;
  answer: string;
}

// Used for the visible FAQ and the matching FAQPage JSON-LD.
export const faqs: FaqItem[] = [
  {
    question: "Are you open to new roles?",
    answer:
      "Yes. I am open to Java backend roles, remote, hybrid or on-site. I am based in Mumbai, India.",
  },
  {
    question: "How much experience do you have?",
    answer:
      "4+ years of professional Java backend work since February 2022, at Wipro, Medify Nexus and WEQ Technologies.",
  },
  {
    question: "What do you mainly work with?",
    answer:
      "Java, Spring Boot, Spring Security, Hibernate/JPA, REST APIs, MS SQL Server and MySQL.",
  },
  {
    question: "Have you worked on trading or payment systems?",
    answer:
      "Yes. I built a Zerodha Kite Connect integration that streams live market data over WebSocket (STOMP) to thousands of concurrent sessions. I also built a Razorpay wallet with GST handling and automated PDF payouts.",
  },
  {
    question: "Have you worked with sensitive data?",
    answer:
      "Yes. For a healthcare data platform I built REST APIs secured with Spring Security and JWT, Python ETL ingestion and MS SQL Server reporting. On a multi-tenant codebase I added method-level access rules and replaced concatenated HQL with parameterized queries.",
  },
];
