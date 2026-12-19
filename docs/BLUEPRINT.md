# **Vikas Jaiswal — Backend Portfolio Master Blueprint & Documentation Suite**

**Document Purpose:** Complete architectural, design, content, visual-asset, accessibility, and SEO specification for `https://vikas794.github.io/`. Hand this document directly to any coding assistant to build the site fresh or refactor/update the existing React 19 \+ Vite \+ TypeScript \+ **Vanilla CSS** repository (`https://github.com/vikas794`).

# **0\. Coding Assistant Operating Rules & Editorial Guardrails**

Before generating or editing code, the coding assistant MUST obey these non-negotiable rules:

* **1\. CSS Architecture:** Use **Vanilla CSS** with CSS Custom Properties (`:root` design tokens), modern CSS Grid/Flexbox, and modular `.css` files. Do **NOT** introduce Tailwind CSS into the portfolio site.  
* **2\. Existing Project Update Mode:** When applied to an existing Vite/React repo, preserve working deployment configs (GitHub Pages workflow, `CNAME` if present, static PDF path) and migrate styles, components, routes, and metadata incrementally to match this blueprint.  
* **3\. Strict Identity Framing:** Present Vikas strictly as a **Java Spring Boot Backend Developer** (short form: **Java Developer**; badge: **Azure-Certified Java Backend Developer**). Never use "Full Stack Developer".  
* **4\. Certification Accuracy:** Vikas holds **Microsoft Certified: Azure Fundamentals (AZ-900)**, **Microsoft Certified: Azure Data Fundamentals (DP-900)**, and **Introduction to Generative AI (Google Cloud)**. He holds **NO AWS certification** — never claim one (list AWS S3 / AWS Parameter Store only as tools used in production).  
* **5\. Skill Accuracy:** Do **NOT** list React as a professional skill in the Capability Matrix or resume skills (React is only used as the portfolio build tool and for his personal project, Atlas).  
* **6\. Mandatory Writing Rules for All Copy:**  
  * **Never name end-clients** (employer names WEQ Technologies, Medify Nexus, and Wipro Pvt Ltd are allowed; never name their clients).  
  * **Forbidden words in all portfolio copy, headings, metadata, and schemas:** Never use the words "DDoS", "distributed", or "zero-downtime".  
  * **No fabricated metrics or counts:** Never invent task counts, endpoint counts, line counts, or throughput figures. Use ONLY the verified numbers in this document, and always state **how each number was measured**.  
  * **Case Study 3 accuracy:** Verification was static repo-wide grep plus peer code review — never call it a pentest.  
  * **Atlas accuracy:** Do not claim metrics for Atlas (nothing was measured), and clearly label it as personal work, not client work.  
* **7\. Core UX Principle ("One-Second Visual Comprehension"):** Technical hiring managers scan rather than read walls of text. Every major section MUST pair concise, outcome-first engineering copy with an immediate visual or motion cue so a viewer understands the architecture and impact within 1 second before reading details.

# **1\. Personal Knowledge Base & Canonical Content Source**

## **1.1 Identity & Positioning**

* **Name:** Vikas Jaiswal (Vikas / विकास means "development" in Hindi)  
* **Primary Role:** Java Spring Boot Backend Developer (Short form: Java Developer)  
* **Credential Badge:** Azure-Certified Java Backend Developer  
* **Hero Headline:** "I build the backends that move money, data, and messages."  
* **Philosophy Quote:** "My work lives where nobody looks until it breaks: transaction boundaries, auth checks, query plans, retry behaviour. I like it there."  
* **Summary:** 4+ years (since Feb 2022\) building secure, scalable backend systems in Java and Spring Boot across FinTech, Healthcare, EdTech, and Logistics (covering trading, healthcare, and enterprise systems).  
* **Search Aliases / Keywords:** Vikas Jaiswal Java Developer, Vikas Java Developer, Vikas Jaiswal Spring Boot Developer.  
* **Location:** Santacruz, Mumbai 400055, Maharashtra, India  
* **Languages:** English, Hindi  
* **Availability & Work Style:** Open to Java backend engineering roles (remote, hybrid, or on-site; based in Mumbai). Primary conversion goal: get an email about a backend role. Replies to every message.  
* **Audience Priority:** Recruiters and hiring managers first, then engineers who inspect the technical claims.

## **1.2 Verified Contact & Social Links**

| Channel | Display / Handle | Exact URL / Target |
| :---- | :---- | :---- |
| Email | vikasjaiswal794@gmail.com | [mailto:vikasjaiswal794@gmail.com](mailto:vikasjaiswal794@gmail.com) |
| Phone / WhatsApp | \+91 82915 19911 | [https\://wa.me/918291519911](https://wa.me/918291519911) |
| LinkedIn | linkedin.com/in/vikasjaiswall | [https\://www\.linkedin.com/in/vikasjaiswall/](https://www.linkedin.com/in/vikasjaiswall/) |
| GitHub | github.com/vikas794 | [https\://github.com/vikas794](https://github.com/vikas794) |
| X (Twitter) | @VikasJa09548053 | [https\://x.com/VikasJa09548053](https://x.com/VikasJa09548053) |
| Telegram | t.me/Vikas7 | [https\://t.me/Vikas7](https://t.me/Vikas7) |
| Live Portfolio | vikas794.github.io | [https\://vikas794.github.io/](https://vikas794.github.io/) |
| Résumé PDF File | Vikas\_Jaiswal\_JavaBackendDeveloper.pdf | `/assets/Vikas_Jaiswal_JavaBackendDeveloper.pdf` |

## **1.3 Professional Experience**

* **1\. Software Developer — WEQ Technologies, Mumbai (Jul 2025 – Present)**  
  * *Context:* Live algo-trading platform for retail traders featuring Zerodha Kite Connect market data and order execution, real-time WebSocket ticks, wallet billing, and payout invoicing.  
  * *Shipped:* Engineered Zerodha Kite Connect OAuth integration and real-time market data streaming via WebSocket (STOMP), supporting thousands of concurrent users on a live trading platform. Designed a trade management system covering entry, exit, stop-loss, and bracket orders, with webhook-based real-time sync. Built a multi-channel async notification engine using FCM V1, WhatsApp Business API (Aisensy), and SMTP, with zero blocking on request threads via `@Async`. Integrated 100MS SDK with per-room JWT token generation. Built automated PDF invoices with iText7 \+ Thymeleaf, stored on AWS S3.  
  * *Hardened:* Implemented granular RBAC using Spring Security `@PreAuthorize` across 30+ multi-tenant modules. Replaced legacy HQL string concatenation with parameterized queries, eliminating the SQL injection surface across all modules.  
  * *Improved:* Migrated 30+ modules to the Java Time API (`LocalDate` / `LocalDateTime`) and standardized IST timezone handling.  
  * *Tech:* Java 21, Spring Boot, Spring Security, JWT, Kite Connect SDK, WebSocket, iText7, AWS S3, FCM V1, Razorpay, 100MS SDK, Angular.  
* **2\. Database Engineer & Backend Developer — Medify Nexus, Mumbai (Jan 2024 – Jul 2025\)**  
  * *Context:* Healthcare data platform handling sensitive health records with JWT-secured REST APIs for partner integrations, Python ETL ingestion, and MS SQL Server reporting.  
  * *Shipped:* Built REST APIs secured with Spring Security \+ JWT, reducing external integration time by 40%. Automated Python ETL pipelines for health record processing, eliminating 80% of manual data-handling effort.  
  * *Hardened:* Enforced header-based auth and externalized runtime configuration for secure, environment-agnostic deployments.  
  * *Improved:* Boosted API throughput by 30% and cut response latency by 150ms via multithreading and `@Async`. Redesigned MS SQL Server schemas for 10+ modules using DDD principles; indexing strategies doubled report generation speed (2x faster / \-50% time).  
  * *Tech:* Spring Security, JWT, MS SQL Server, ETL / Python, Multithreading, `@Async`, DDD, Java 8+.  
* **3\. Associate Software Engineer — Wipro Pvt Ltd, Mumbai (Feb 2022 – Jan 2024\)**  
  * *Context:* Enterprise backend services delivered across the full SDLC in Agile sprints, with REST APIs backed by Hibernate and tuned SQL.  
  * *Shipped:* Developed and maintained Java / Spring Boot / Hibernate backend services across the full SDLC. Delivered 15+ RESTful APIs and rewrote SQL queries and schemas to improve performance by 30%.  
  * *Team:* Worked in Agile sprints across a 7-person team using Jira and GitHub, including peer reviews and design discussions.  
  * *Tech:* Java, Spring Boot, Hibernate, REST APIs, Agile, Jira.

## **1.4 Education & Verified Certifications**

* **Education:** B.Sc. Computer Science, NMFC College, Mumbai (2018–2021), CGPA: 7.78/10.  
* **Certifications (Verified Credential Links):**  
  * Microsoft Certified: Azure Fundamentals (AZ-900) — [https\://www\.credly.com/badges/976dd21a-0f47-4552-9afb-29bf515857c1](https://www.credly.com/badges/976dd21a-0f47-4552-9afb-29bf515857c1)  
  * Microsoft Certified: Azure Data Fundamentals (DP-900) — [https\://www\.credly.com/badges/e78e744f-b633-47b2-b53d-06b6b03f3099](https://www.credly.com/badges/e78e744f-b633-47b2-b53d-06b6b03f3099)  
  * Introduction to Generative AI, Google Cloud — [https\://www\.skills.google/public\_profiles/473f841d-c7bd-493d-a580-34e95d39d039/badges/4599767](https://www.skills.google/public_profiles/473f841d-c7bd-493d-a580-34e95d39d039/badges/4599767)

## **1.5 "How I Work" (Four Engineering Opinions)**

* **1\. API Design — The contract is the product:** Design request and response shapes before writing logic, because every field is a promise to every future integrator. Versioning is a last resort, not a plan. Get the contract right once rather than maintain three generations of it.  
* **2\. Security — Deny by default, verify at the method:** URL rules alone never survived a real multi-tenant codebase. `@PreAuthorize` goes on methods across 30+ modules, and every concatenated HQL query was replaced with parameters. Permissions should read like a sentence on the code they protect.  
* **3\. Performance — Measure the hot path, then touch it:** Never optimize by instinct. The Medify numbers (+30% throughput, \-150ms latency, halved report times) came from instrumenting first, then indexing and multithreading exactly where profiles pointed. An optimization without a before/after measurement is just a change.  
* **4\. Working with a Team — Small reviews, honest trade-offs:** Keep pull requests small enough to review properly, and write down what you didn't choose. Peer review caught more bugs than any tool.

# **2\. DESIGN.md — System Architecture, Visual Aesthetic, Typography & Responsive Grid**

## **2.1 Core Route Architecture**

## **2.2 Global Navigation & Viewport Shell**

* **Fixed Sticky Header (56px height):** Translucent frosted surface (`backdrop-filter: blur(10px)`) with {VJ} brand mark on the left, smooth jump links (`#hero`, `#case-studies`, `#capabilities`, `#experience`, `#contact`), and distinct route pills for `/resume` and `/code-architecture`.  
* **Active Section Highlighting:** IntersectionObserver highlights the current jump-link as the user scrolls.  
* **Mobile Header (\< 768px):** Collapses jump-links into a clean accessible drawer/sheet while keeping {VJ} and the primary Resume / Email CTA immediately accessible.  
* **Print Rule:** Completely hidden under `@media print`.  
* 

| Route | Target Audience | Rendering Style | Core Responsibility |
| :---- | :---- | :---- | :---- |
| `/` | Hiring managers, recruiters, engineers | Hybrid scrollytelling single continuous page | Hero \+ live telemetry, 3 visual Case Study proof blocks, How I Work, Capability Matrix, Experience, Atlas & Shipped Capabilities, FAQ, Conversion Anchor. |
| `/resume` | Recruiters & ATS crawlers | Clean semantic HTML document view \+ @media print | Mirrors Vikas\_Jaiswal\_JavaBackendDeveloper.pdf in crawlable HTML, with visible top action buttons for Print and direct Download PDF, plus JSON-LD Person schema. |
| `/code-architecture` | Technical leads & engineers | Structured static architecture ledger | Deep-dive trade-offs, simplified code illustrations, 8 confirmed production capabilities, and architectural decision logs. |

## **2.3 Color Palette & Design Tokens (Vanilla CSS Custom Properties)**

Minimalist, "Linear-esque" high-contrast visual system anchored on a **warm stone canvas (\#F8FAFC)** paired with **slate cards (\#1E293B)** for high-impact visual proof blocks and diagrams:

```css
:root {
  /* Primary Canvas & Surfaces */
  --bg-canvas: #F8FAFC;            /* Warm stone / slate-50 page background */
  --bg-surface-light: #FFFFFF;     /* Clean light cards for text/tables */
  --bg-card-slate: #1E293B;        /* Signature Slate-800 cards for Proof Blocks, Telemetry & Conversion Anchor */
  --bg-console-dark: #0B0C0E;      /* Deep graphite terminal/code surface */
  --border-light: #E2E8F0;
  --border-slate: #334155;

  /* Typography Colors */
  --text-primary-light: #0F172A;   /* Slate-900 on #F8FAFC canvas */
  --text-secondary-light: #475569; /* Slate-600 supporting copy */
  --text-primary-dark: #F8FAFC;    /* Crisp white-stone on #1E293B cards */
  --text-secondary-dark: #CBD5E1;  /* Slate-300 on dark cards */

  /* Visual Cue & Telemetry Accents */
  --accent-cyan: #5CE1E6;          /* Live tick/data flow pulse & cyan rim highlight */
  --accent-blue: #8AAEFF;          /* Secondary service node / soft blue rim highlight */
  --accent-orange: #FF5C28;        /* High-priority CTA / bottleneck warning accent */
  --accent-emerald: #10B981;       /* Verified secure / availability pulse / improved state */
  --accent-rose: #F43F5E;          /* Unsafe concatenated SQL / bottleneck highlight */
}
```

## **2.4 Typography & Modular Type Scale**

* **Font Pairing:**  
  * *Headings & UI Body:* 'Inter', \-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif (clean, crisp scannability).  
  * *Code, Metrics, Badges & Telemetry Labels:* 'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace.  
* **Fluid Scale (Vanilla CSS clamp()):**  
  * **H1 (Hero Headline):** `clamp(2.25rem, 4.5vw, 3.5rem)` \| Weight 700 \| Line-height 1.1 \| Letter-spacing \-0.03em  
  * **H2 (Section Titles):** `clamp(1.75rem, 3vw, 2.25rem)` \| Weight 700 \| Line-height 1.2 \| Letter-spacing \-0.02em  
  * **H3 (Card / Case Study Titles):** `clamp(1.25rem, 2vw, 1.5rem)` \| Weight 600 \| Line-height 1.3  
  * **Metric Callouts (1-Second Numbers):** `clamp(1.5rem, 2.5vw, 2.25rem)` \| Monospace \| Weight 700  
  * **Body Copy:** 1rem (16px–17px) \| Weight 400 \| Line-height 1.65 \| Max measure 65ch  
  * **Badges / Micro-Labels:** 0.8125rem (13px) \| Monospace \| Weight 500

## **2.5 Responsive Grid & Breakpoints**

* **Container Max-Width:** 1160px centered with `clamp(1rem, 4vw, 2rem)` horizontal padding.  
* **Desktop (\>= 1024px):** Hero: 55% / 45% two-column grid (copy left, Live Telemetry SVG right). Case Studies: Two-column alternating split inside \#1E293B slate cards (Visual Cue graphic \+ headline metrics on one side; Problem → Decision → Measured Outcome \+ expandable drawer on the other). Capability Matrix: 5-card responsive grid (3 top \+ 2 bottom balanced, or 5 structured domain rows).  
* **Tablet (768px – 1023px):** Hero and Case Studies stack smoothly with the Visual Cue positioned immediately above the summary copy so 1-second comprehension stays intact. Capability Matrix: 2-column grid.  
* **Mobile (\< 768px):** Single-column fluid flow; SVG diagrams scale via viewBox with legible labels (min-width protected or compact mobile SVG layout); touch targets \>= 44px.

## **2.6 Narrative Theme & Page Story Arc**

Every scroll step tells a single engineering story: **Raw Bottleneck → Engineered System → Measured Proof**:

* **1\. Hook (Hero):** Headline \+ philosophy \+ live backend telemetry visual cue \+ immediate resume/proof CTAs.  
* **2\. Proof (3 Case Studies):** Visual-first scrollytelling blocks (Fan-Out, Async Pipeline Splitting & Batching, Query Sanitization & RBAC).  
* **3\. Engineering Judgment ("How I Work"):** The 4 core opinions in scannable cards.  
* **4\. Breadth (Capability Matrix \+ Confirmed Capabilities \+ Experience):** 5 skill domains with logos & proficiency badges, work timeline, personal project Atlas, and Also Shipped items.  
* **5\. Trust & Discoverability (Certifications \+ FAQ):** Credly/Google badges \+ collapsible SEO-friendly FAQ.  
* **6\. Conversion Anchor:** Full-width \#1E293B slate closing dock with availability pulse, 1-click email copy, and icon-labeled social/contact links.

## **2.7 Portfolio Technical Stack (Build Target)**

* **Frontend:** React 19, Vite, TypeScript, **Vanilla CSS**, Lucide React (UI icons), Motion (motion/react for reduced-motion-safe animations).  
* **Deployment:** Static build deployed to GitHub Pages (https\://vikas794.github.io/).

# **3\. HERO.md — Hero Section Spec & Interactive "How It Works" Drawer**

## **3.1 Positioning & Copy**

* **Eyebrow Pill (with pulsing emerald dot):** `Azure-Certified Java Backend Developer • Open to Remote & Hybrid Roles (Mumbai)`  
* **H1 Headline:** "I build the backends that move money, data, and messages."  
* **Sub-Headline:** "4+ years engineering secure, high-throughput Java & Spring Boot systems across FinTech, Healthcare, EdTech, and Logistics."  
* **Philosophy Callout (subtle left-border quote):** "My work lives where nobody looks until it breaks: transaction boundaries, auth checks, query plans, retry behaviour. I like it there."  
* **Primary CTAs:**  
  * **Primary Button:** Email Me (opens mailto or scrolls to 1-click copy anchor) / See Production Proof ↓ (smooth scroll to \#case-studies)  
  * **Secondary Button:** View & Download Résumé (routes to /resume)  
  * **Interactive Drawer Toggle:** How I Work & Architecture Philosophy ▾

## **3.2 Visual Cue & Brand Assets**

* **Right-Column Visual Cue:** Live Telemetry Node Graphic inside a \#1E293B slate frame showing live backend request ingress → dispatcher → async worker pool → persistence layer so a hiring manager grasps backend engineering focus in 1 second.  
* **Brand Mark & Optional Portrait Variants:** {VJ} monospace curly-brace icon as favicon (favicon.svg) and top-left navbar mark. Optional transparent-background portrait integration (subtle cyan \#5CE1E6 / cobalt \#8AAEFF rim-lit dark variant or clean monochrome variant) usable in the About/Experience or Hero card if desired.

## **3.3 Interactive "How It Works" Drawer**

* Collapsed by default to keep above-the-fold clean; implemented with accessible \<details\>/\<summary\> (enhanced with smooth Vanilla CSS / Motion transition when JS is active).  
* When opened, reveals a crisp 4-point architectural snapshot of Vikas's engineering trade-offs (API Contracts, Method-Level Security, Instrumented Performance, Small Peer Reviews) plus a quick link to /code-architecture.  
* **Print Enforcement:** Automatically expanded (`open` / `display: block !important`) in `@media print`.

# **4\. CASE\_STUDIES.md — Proof Blocks, Projects, Capabilities & Work Ledger**

## **4.1 Case Study 1: Fanning Out Live Market Ticks From One Socket**

* **Company & Stack:** WEQ Technologies \| Kite Connect, WebSocket (STOMP), Spring Scheduler, Razorpay, iText7, AWS S3  
* **1-Second Metric Strip:**  
  * **1 Upstream Socket → Thousands of Concurrent Sessions** (measured by WebSocket session count in production)  
  * **Zero Request-Thread Blocking** (measured by thread-dump and scheduler separation review)  
* **Problem:** Upstream provides exactly one Kite Connect socket. Every open trade screen needs live ticks immediately without slowing order placement or wallet billing. Per-client polling multiplies upstream load and lags; naive broadcast blocks request threads.  
* **Constraints:** Single upstream socket; thousands of concurrent WebSocket sessions; order/billing paths must never block on ticks; market-hours bursts with no quiet window to catch up.  
* **Key Architectural Decisions:**  
  * *Fan-out:* Chose single upstream socket with in-memory pub/sub fan-out (Spring STOMP simple broker) over per-user upstream sockets.  
  * *Auth:* Chose Kite OAuth upstream and per-session/per-room JWT downstream over long-lived shared tokens.  
* **Simplified Production Pattern (Expandable Code Drawer):**

```java
// One socket in; the STOMP broker fans each tick out to every subscribed session.
void onTick(Tick tick) {
  messagingTemplate.convertAndSend("/topic/ticks/" + tick.token(), tick); // Spring's in-memory simple broker owns the fan-out
  listeners.forEach(l -> l.onTick(tick)); // in-process consumers (P&L, research), not client sessions
}
```

* **What I'd Change Next:** Add per-session backpressure accounting (track unread depth per session and shed the slowest consumers before they delay others) and build a recorded market-hour tick-replay harness in CI to verify the broadcast path before every deploy.

## **4.2 Case Study 2: Making a Healthcare Backend Fast Enough to Trust**

* **Company & Stack:** Medify Nexus \| Java, Spring Security, JWT, Python ETL, Multithreading, @Async, MS SQL Server  
* **1-Second Metric Strip:**  
  * **\+30% API Throughput** (load test on hot paths)  
  * **\-150ms Response Latency** (p95 on instrumented endpoints)  
  * **2x Faster Reports (-50% Time)** (timed report runs after composite indexing)  
  * **\-40% Partner Integration Time** (partner onboarding time, before/after)  
  * **\-80% Manual Data-Handling Effort** (ops hours on record processing)  
* **Problem:** Previously, analytical processing ran as a synchronous, one-at-a-time sequential bottleneck. Slow reports stalled partner onboarding, unclear auth slowed integrations, and manual CSV record handling consumed ops hours on sensitive health records.  
* **Constraints:** Sensitive health records; slow reports block partner onboarding; manual ETL does not scale.  
* **Key Architectural Decisions:**  
  * *Parallel Processing & Batching:* Split sequential analytical tasks across multiple asynchronous worker threads (@Async \+ multithreading) with batch chunk processing, feeding DDD-redesigned MS SQL Server tables with composite indexes.  
  * *Ingestion:* Replaced manual CSV handling with automated Python ETL pipelines with data cleansing.  
  * *Security:* Standardized Spring Security \+ JWT header-based auth with externalized runtime configuration.  
* **What I'd Change Next:** Version ETL schemas from day one and enforce strict data-quality gates so malformed upstream rows fail loudly instead of silently.

## **4.3 Case Study 3: Closing the SQL Injection Surface Across a Live Codebase**

* **Company & Stack:** WEQ Technologies \| Spring Security, RBAC, @PreAuthorize, Parameterized HQL/SQL  
* **1-Second Metric Strip:**  
  * **0 Concatenated HQL Call Sites** (repo-wide static grep and peer review, before/after)  
  * **30+ Multi-Tenant Modules Hardened** (RBAC @PreAuthorize annotation audit across modules)  
* **Problem:** Legacy text-concatenated HQL queries scattered across 30+ live multi-tenant modules created an injection surface that manual code review alone could not bound, while URL-only rules left gaps when new routes were added.  
* **5-Step Execution Flow (Expandable Drawer):**  
  * 1\. Inventory first via repo-wide grep for string-built HQL (+ on query strings, String.format, concatenated where-clauses) to create a countable per-module checklist.  
  * 2\. Replace every concatenated value with a named bound parameter through the query API while keeping dynamic filter structure intact.  
  * 3\. Ship module by module on the live codebase so each PR stays small, reviewable, and safely reversible.  
  * 4\. Add method-level @PreAuthorize rules directly on service methods so permissions sit beside the logic they protect.  
  * 5\. Re-run static grep after every module and verify diffs until the global count reaches zero. (Verification: static grep \+ peer code review — do not label as a pentest.)  
* **Simplified Before / After Illustration (Expandable Code Drawer):**

```java
// Before: user input is spliced into the query text. Injectable.
String hql = "from Order o where o.status = '" + status + "'";
session.createQuery(hql).list();

// After: the query text is constant; the value is bound.
session.createQuery("from Order o where o.status = :status", Order.class)
  .setParameter("status", status)
  .list();

// Authorization sits on the method, not only on the URL.
@PreAuthorize("hasRole('ADMIN')")
public List<Order> findByStatus(String status) { /* ... */ }
```

* **What I'd Change Next:** Add a CI grep-gate and JPQL allow-list test so string concatenation cannot be reintroduced.

## **4.4 Personal Project: Atlas (Clearly Labeled "Personal Work")**

* **Repo:** [https\://github.com/vikas794/atlas](https://github.com/vikas794/atlas)  
* **Stack:** Python 3.13, FastAPI, Pydantic, React, TypeScript, Vite, Tailwind (personal project stack; do not claim performance metrics)  
* **Overview:** Solo-built AI content-analysis app for technical learning. Searches YouTube from natural-language queries, fetches transcripts, generates structured learning summaries, compares videos (depth, difficulty, teaching style, audience fit), and generates practice assignments.  
* **Architecture:** Typed FastAPI backend wrapping domain pipeline modules behind clean endpoints (`GET /api/runs`, `GET /api/runs/latest`, `GET /api/runs/{run_id}/videos`, `GET /api/runs/{run_id}/summaries`, `POST /api/pipeline/search`, `POST /api/runs/{run_id}/comparison`, `POST /api/runs/{run_id}/assignments`) paired with a separate TypeScript dashboard UI.

## **4.5 Also Shipped & Confirmed Production Capabilities**

* **Also Shipped (6 concise items):**  
  * 1\. Multi-channel notifications: FCM V1, WhatsApp Business (Aisensy), and SMTP behind a non-blocking @Async hub.  
  * 2\. Live video (100MS): Per-room JWT issuance with EdTech progress tracking.  
  * 3\. YouTube Data API: Auto-fetches lecture metadata for course modules.  
  * 4\. GPS geofencing: Location-based attendance with boundary checks.  
  * 5\. iText7 to S3 invoicing: Templated PDF payouts with GST stored on AWS S3.  
  * 6\. Java Time migration: 30+ modules migrated to LocalDate/LocalDateTime with standardized IST handling.  
* **Confirmed Capabilities (Capability-level descriptions for /code-architecture & capability drawer):**  
  * **Live data sharing:** Single live market socket read once; ticks stored in an in-memory ConcurrentHashMap and pushed over WebSockets.  
  * **Ask-your-data AI assistant:** Spring AI with a local Ollama model; nightly hash-checked PDF indexing; Text-to-SQL guarded by a SELECT-only allow-list validator with repair loop; replies streamed over SSE.  
  * **Field encryption:** AES-256-GCM via JPA converters with versioned v1: ciphertext for key rotation; fail-fast startup key validation.  
  * **Role-based access:** @PreAuthorize with SpEL on service methods across modules regardless of frontend visibility.  
  * **Rate limiting:** Custom @ApiRateLimit annotation enforced via interceptor (60 req / 60s on master APIs; returns HTTP 429 beyond limit).  
  * **Location check-in:** Geofenced, timestamped attendance with SMS alerts routed through an async outbox with retry so slow gateways never block check-ins.  
  * **Custom fields:** Metadata-driven fields requiring no per-request schema changes; primary keys migrated to UUIDs.  
  * **Reports & migrations:** Flyway migrations across dev, staging, and production; streaming Excel/CSV exports that avoid holding full files in memory.

# **5\. ASSETS.md — Visual & Motion Graphic Specs \+ Coding Assistant Prompts**

Every prompt below targets **Vanilla CSS \+ Semantic SVG \+ Motion/React** (NO Tailwind CSS) and obeys `prefers-reduced-motion`.

## **Asset 1: Hero Section — Live Telemetry Node Graphic**

* **1-Second Message:** "This engineer builds active, structured backend data pipelines."  
* **Visual Spec:** Inside a \#1E293B slate card, 4 connected SVG nodes (Client Ingress → Spring Boot API → Async Worker Pool → SQL / S3 Storage) with smooth cyan (\#5CE1E6) and soft-blue (\#8AAEFF) animated signal pulses flowing along orthogonal paths and tiny monospace telemetry tags (JWT Verified, @Async, Indexed Read).  
* **Coding Assistant Prompt:**

```
Create a responsive React + SVG + Vanilla CSS component named `HeroTelemetryGraphic`.
Use a slate container (#1E293B) with subtle 1px border (#334155). Render 4 clean vector nodes: "Ingress", "Spring Boot", "Worker Pool", and "Data Store", connected by crisp SVG paths.
Animate lightweight glowing pulse dots (#5CE1E6 and #8AAEFF) traveling along the paths using GPU-composited CSS animations or Motion.
Add monospace status chips ("JWT", "@Async", "Indexed"). Include an accessible SVG <title> ("Backend request flow diagram").
Under `@media (prefers-reduced-motion: reduce)`, stop all moving pulses and render crisp static connector paths at 0.85 opacity with subtle static opacity fades only.
```

## **Asset 2: Case Study 1 — Animated "One-to-Many" Market Tick Fan-Out Visual**

* **1-Second Message:** "One upstream market socket fans out smoothly to thousands of live sessions without blocking order/billing traffic."  
* **Visual Spec:** Left side shows a single incoming Kite Connect Socket line entering a central STOMP Broker / In-Memory Fan-Out hub, branching symmetrically into a dense fan of many glowing pulse streams (Thousands of WebSocket Sessions), alongside a clearly separated non-blocking Order & Billing Lane showing uninterrupted flow.  
* **Coding Assistant Prompt:**

```
Create an animated SVG + Vanilla CSS component named `TickFanOutGraphic` for a dark slate card (#1E293B).
Show a single incoming high-frequency line on the left ("1 Upstream Socket") entering a central hub ("STOMP In-Memory Fan-Out"), immediately branching into 7+ radiating output paths with synchronized glowing cyan pulses (#5CE1E6) labeled "Thousands of Concurrent Sessions".
Below the hub, draw a separate isolated green track (#10B981) labeled "Orders & Billing: 0 Blocking" to visually prove thread isolation.
Use monospace labels and responsive viewBox scaling. Under `prefers-reduced-motion: reduce`, disable pulse motion and render static dashed/solid vector connectors.
```

## **Asset 3: Case Study 2 — Healthcare "Pipeline Splitting Graphic" (Sync → 4 Async Threads \+ Batching)**

* **1-Second Message:** "Replaced a slow sequential bottleneck with 4 parallel async worker threads, batching, and a composite-indexed DB."  
* **Visual Spec:** Split comparison graphic. Top rail ("Before: Sequential") shows a single narrow queue with slow amber/rose blocks moving one at a time. Bottom rail ("After: Parallel Async \+ Batching") shows incoming records splitting into 4 parallel horizontal worker lanes, grouping into neat cyan/emerald batch blocks, and feeding into a Composite-Indexed MS SQL Server database icon on the right. Overlay verified badges: \+30% Throughput, \-150ms Latency, 2x Faster Reports.  
* **Coding Assistant Prompt:**

```
Create a Vanilla CSS + SVG comparison component named `PipelineSplitGraphic` inside a #1E293B slate frame.
Top section ("Before: Sequential"): 1 narrow lane with slow rose/orange blocks (#F43F5E) queuing one at a time.
Bottom section ("After: 4 Async Threads + Batching"): 1 input splitting cleanly into 4 parallel horizontal lanes with grouped batch blocks (#5CE1E6 / #10B981) converging into a vector cylinder labeled "Composite-Indexed SQL Server".
Display monospace outcome pills: "+30% Throughput", "-150ms Latency", "2x Faster Reports".
Animate using GPU-composited CSS `transform: translateX()` only. Ensure clean static readability when JS is disabled or `prefers-reduced-motion: reduce` is active.
```

## **Asset 4: Case Study 3 — "Query Sanitization Animation" (Concat SQL → Parameterized \+ RBAC Lock)**

* **1-Second Message:** "Eliminated SQL injection by converting string-concatenated queries into bound parameters and locking methods with @PreAuthorize."  
* **Visual Spec:** A dark graphite (\#0B0C0E) terminal code card showing the fragmented string "from Order o where o.status \= '" \+ status \+ "'" (with \+ status \+ highlighted in rose \#F43F5E and an Injectable badge) smoothly morphing/cross-fading into "from Order o where o.status \= :status" with .setParameter("status", status) and @PreAuthorize("hasRole('ADMIN')") highlighted in emerald \#10B981 \+ a shield/lock icon (0 Concat Sites • 30+ Modules).  
* **Coding Assistant Prompt:**

```
Create a Vanilla CSS + React component named `QuerySanitizationVisual` styled as a clean terminal frame (#0B0C0E).
Show a smooth toggleable/looping transition (with manual Before/After tabs so recruiters can also inspect at their own pace):
State A ("Before — Concatenated HQL"): `String hql = "from Order o where o.status = '" + status + "'";` with `+ status +` highlighted in #F43F5E and a badge "Injection Surface".
State B ("After — Parameterized + @PreAuthorize"): `session.createQuery("from Order o where o.status = :status", Order.class).setParameter("status", status)` plus `@PreAuthorize("hasRole('ADMIN')")` highlighted in #10B981 with a lock icon badge "0 Concat Sites • 30+ Modules".
Keep text selectable, use `aria-live="polite"`, and under `prefers-reduced-motion: reduce` or no-JS show both Before and After cleanly stacked with simple opacity transitions only.
```

## **Asset 5: Capability Matrix — 5-Domain Skill Grid**

* **1-Second Message:** "Core backend mastery separated visually from supporting tools, with recognizable logos for instant scanning."  
* **Visual Spec:** 5 cleanly separated domain cards on \#F8FAFC canvas (with \#FFFFFF surface \+ subtle \#E2E8F0 border or compact \#1E293B header bar). Each skill chip pairs an official monochrome/brand SVG logo (18x18px) with a clear tier badge (**Core Production** in high-contrast slate vs **Supporting** in subtle muted pill). **NEVER include React here.**

| Domain | Core Production Mastery | Supporting Knowledge & Tools |
| :---- | :---- | :---- |
| **1\. Core Backend** | Java (8, 17, 21, 25), Spring Boot (3 & 4), Spring MVC, Spring Data JPA, Hibernate, REST APIs, WebSockets (STOMP), Webhooks | Thymeleaf |
| **2\. Security & Auth** | Spring Security, JWT, OAuth2, RBAC (@PreAuthorize), Parameterized HQL/SQL | AWS Parameter Store, Field Encryption (AES-256-GCM) |
| **3\. Database & Query Tuning** | MS SQL Server, MySQL, JPA/JPQL, Query Optimization, Composite Indexing, DDD Schema Design | Stored Procedures, Flyway Migrations |
| **4\. Performance & Integrations** | Multithreading, @Async, Streams API, Spring Scheduler, Kite Connect, 100MS SDK, Razorpay | Python ETL, Bash, FCM V1, WhatsApp API, iText7, YouTube Data API |
| **5\. Cloud, DevOps & UI Basics** | AWS S3, CI/CD Pipelines, Git & GitHub, Maven, Linux CLI | Swagger/OpenAPI, Postman, Angular, TypeScript, PrimeNG, HTML5, SCSS |

## **Asset 6: Conversion Anchor (Full-Width Closing Action Strip)**

* **Visual Spec:** High-contrast full-width \#1E293B slate band directly in the recruiter's path:  
  * Pulsing emerald availability dot: "Available for Java Backend Roles (Remote / Hybrid • Mumbai)" \+ "I reply to every message."  
  * Primary 1-click Copy Email button (vikasjaiswal794@gmail.com) with instant "Copied\!" confirmation \+ direct mailto: fallback.  
  * Row of icon-labeled links: WhatsApp / Phone (+91 82915 19911), LinkedIn, GitHub, X, Telegram, and Download Résumé PDF.

## **Asset 7: OpenGraph Social Preview Images (1200x630px)**

Generate 3 crisp static PNG cards so LinkedIn/X/WhatsApp shares render rich technical previews instead of plain links:

* **/assets/og-portfolio-preview.png (/):** Dark slate \#1E293B card, {VJ} mark, headline "I build the backends that move money, data, and messages.", "Vikas Jaiswal • Java Spring Boot Backend Developer", subtle cyan node topology graphic.  
* **/assets/og-resume-preview.png (/resume):** Clean slate card featuring "Vikas Jaiswal — Résumé", "4+ Years • Java 8–25 • Spring Boot • Azure Certified (AZ-900, DP-900)", and key verified metrics (+30% throughput, \-150ms latency, 30+ modules hardened).  
* **/assets/og-architecture-preview.png (/code-architecture):** Dark slate blueprint featuring "Code & System Architecture Notes", subtle One-to-Many fan-out & pipeline-split line art, and "vikas794.github.io".

# **6\. Logos, Visual Signatures & Iconography Rules**

Every referenced technology, certification, and contact channel MUST display a crisp vector SVG icon beside its label (zero raster PNG/JPG icons):

* 

| Category | Target Item | Icon Source / Visual Mark | Standard Size |
| :---- | :---- | :---- | :---- |
| **Personal Brand** | Portfolio Brand Mark & Favicon | {VJ} monospace mark in 1px bordered container | 32x32 header / favicon SVG |
| **Contact Channels** | Email (vikasjaiswal794@gmail.com) | Mail icon (Lucide Mail \+ Copy/Check) | 18x18 inline |
| **Contact Channels** | Phone / WhatsApp (+91 82915 19911\) | Lucide Phone / WhatsApp SVG mark | 18x18 inline |
| **Social Profiles** | GitHub (vikas794) | Official GitHub Octocat SVG | 18x18 / 20x20 |
| **Social Profiles** | LinkedIn (vikasjaiswall) | Official LinkedIn SVG | 18x18 / 20x20 |
| **Social Profiles** | X (@VikasJa09548053) & Telegram (Vikas7) | Official X & Telegram SVGs | 18x18 / 20x20 |
| **Core Backend** | Java, Spring Boot, Spring Security, Hibernate | Official Simple Icons / Brand SVGs | 18x18 chip / 24x24 card |
| **Data & Cloud** | MS SQL Server, MySQL, AWS S3, Microsoft Azure, Python | Official Simple Icons / Brand SVGs | 18x18 chip / 24x24 card |
| **Tooling & UI** | Maven, Git, Linux, Postman, Swagger, Angular, TypeScript | Official Simple Icons / Brand SVGs | 18x18 chip |
| **UI Controls** | Print, Download PDF, External Link, Drawer Chevron | Lucide React icons | 16x16 inline |

## **Icon Consistency Rules**

* Uniform 18x18px bounding box on all inline skill/contact icons to prevent text baseline shift.  
* Every icon-only control must carry an explicit aria-label.  
* Maintain \>= 4.5:1 contrast ratio in both \#F8FAFC light sections and \#1E293B slate cards.

# **7\. Dedicated Route Blueprints (/resume and /code-architecture)**

## **7.1 /resume — Clean ATS-Friendly HTML Résumé \+ Instant Print & PDF Download**

* **Top Sticky Utility Bar (hidden in @media print):** ← Back to Portfolio \| Print Résumé button (triggers window.print()) \| Primary Download PDF anchor (\<a href="/assets/Vikas\_Jaiswal\_JavaBackendDeveloper.pdf" download="Vikas\_Jaiswal\_JavaBackendDeveloper.pdf"\>) — direct file download, zero popups or modals.  
* **Document Body (Single-column, clean typographic sheet centered at 820px max-width):**  
  * 1\. Header: Name, Role (Java Spring Boot Backend Developer), Location (Santacruz, Mumbai), clickable Email, Phone, LinkedIn, GitHub, Portfolio URL.  
  * 2\. Summary (4+ years since Feb 2022 across FinTech, Healthcare, EdTech, Logistics).  
  * 3\. Experience (WEQ Technologies, Medify Nexus, Wipro Pvt Ltd — exact verified achievements & metrics).  
  * 4\. Technical Skills (grouped by Backend, Security, Database, Performance, SDKs, Cloud/DevOps, Frontend working knowledge — excluding React).  
  * 5\. Education (B.Sc. CS, NMFC College, 2018–2021, CGPA 7.78/10) & Certifications (AZ-900, DP-900, Google Cloud Intro to GenAI with direct verification URLs).

## **7.2 /code-architecture — Technical Deep-Dive & Capabilities Ledger**

Built for engineering managers and senior engineers verifying architectural depth:

* **1\. Architectural Case Studies (Expanded View):** Full constraints, alternatives considered, chosen patterns, simplified code snippets, and "What I'd Change Next" sections for Case Studies 1, 2, and 3\.  
* **2\. Confirmed Production Capabilities (8-Card Grid):** Live Data Sharing (ConcurrentHashMap \+ WebSockets), Ask-Your-Data AI Assistant (Spring AI \+ Ollama \+ SELECT-only validator \+ SSE), Field Encryption (AES-256-GCM v1: \+ fail-fast key check), Method-Level RBAC (@PreAuthorize \+ SpEL), @ApiRateLimit Interceptor (60/60s → 429), Geofenced Check-In \+ Async Outbox, Metadata-Driven Custom Fields \+ UUIDs, and Flyway \+ Streaming Excel/CSV Exports.  
* **3\. Personal Project Spotlight (Atlas):** FastAPI \+ Pydantic pipeline endpoints and design decisions (clearly marked personal work, no fabricated metrics).  
* **4\. How I Work:** All four engineering principles in full.

# **8\. Runtime, Accessibility, Print & Fallback Rules (If / Else Execution Matrix)**

```
================================================================================
                    PORTFOLIO RUNTIME & FALLBACK RULES (IF / ELSE)
================================================================================

1. REDUCED MOTION PREFERENCE
   IF (window.matchMedia('(prefers-reduced-motion: reduce)').matches === true) {
     - Disable z-index card elevation and hover lift transforms.
     - Stop all continuous SVG pulse loops, dashed-line marquee animations, and keyframe loops.
     - Convert SVG/drawer transitions into simple, calm opacity fades (<= 200ms) or clean static states.
   }

2. JAVASCRIPT DISABLED OR RUNTIME FAILURE
   IF (JavaScript fails to load or is disabled in the browser) {
     - All primary copy, metrics, case studies, skills, experience, and /resume text MUST remain readable in static/pre-rendered HTML.
     - Interactive "How It Works" and code drawers use native HTML <details>/<summary> so they remain accessible without JS.
     - Query Sanitization visual shows Before and After code blocks stacked cleanly in static HTML.
   }

3. PRINT / SAVE AS PDF (@media print)
   IF (user triggers Print / Save as PDF on /, /resume, or /code-architecture) {
     - Hide: sticky header, mobile nav drawer, floating CTAs, copy buttons, decorative ambient glows, footer utility bars.
     - Auto-expand: force all collapsible drawers and <details> elements open (`display: block !important; height: auto !important;`).
     - Format: high-contrast black ink (#000000) on white paper (#FFFFFF), clean page-break-inside: avoid on case study cards and job blocks.
     - On /resume: render as a crisp 1–2 page ATS-clean document layout.
   }

4. RESUME PDF DOWNLOAD ACTION
   IF (user clicks "Download PDF" on /resume or in Conversion Anchor) {
     - Trigger a direct browser anchor download of `/assets/Vikas_Jaiswal_JavaBackendDeveloper.pdf`
       with `download="Vikas_Jaiswal_JavaBackendDeveloper.pdf"`.
     - NEVER show an intermediary modal, email gate, or redirect page.
   }

5. EMAIL COPY INTERACTION
   IF (user clicks the Email Copy button) {
     - Copy `vikasjaiswal794@gmail.com` via `navigator.clipboard.writeText()`.
     - Show immediate inline "Copied!" visual state for 2.5 seconds.
     - ELSE (Clipboard API unavailable): fall back cleanly to selectable text + direct `mailto:vikasjaiswal794@gmail.com` link.
   }
================================================================================
```

# **9\. SEO, OpenGraph, Structured Data (JSON-LD), Analytics & FAQ**

## **9.1 Search Engine & Google Search Console Setup (GitHub Pages Safe)**

* **Canonical Domain:** `https://vikas794.github.io/` (already verified in Google Search Console).  
* **Static Sitemap Requirement:** Generate a **static** `public/sitemap.xml` (and optional `public/sitemap.txt`) at build time — do NOT rely on runtime JS generation so Google Search Console can fetch it cleanly without "Couldn't fetch" errors. Include `/`, `/resume`, and `/code-architecture` with trailing-slash consistency matching GitHub Pages routing.  
* **robots.txt:**  
* 

```
User-agent: *
Allow: /
Sitemap: https://vikas794.github.io/sitemap.xml
```

## **9.2 Per-Route Meta & OpenGraph Tags**

* 

| Route | \<title\> | \<meta name="description"\> | og:image |
| :---- | :---- | :---- | :---- |
| `/` | Vikas Jaiswal — Java Spring Boot Backend Developer | 4+ years building secure, scalable Java & Spring Boot backend systems across FinTech, Healthcare, EdTech, and Logistics. Azure-certified (AZ-900, DP-900). | https\://vikas794.github.io/assets/og-portfolio-preview.png |
| `/resume` | Résumé — Vikas Jaiswal \| Java Spring Boot Backend Developer | ATS-friendly résumé of Vikas Jaiswal, Java Backend Developer in Mumbai (4+ years). Experience at WEQ Technologies, Medify Nexus, and Wipro. | https\://vikas794.github.io/assets/og-resume-preview.png |
| `/code-architecture` | Code & System Architecture — Vikas Jaiswal | Backend architecture deep dives: WebSocket market-tick fan-out, async healthcare batching, parameterized HQL & method-level RBAC, and core capabilities. | https\://vikas794.github.io/assets/og-architecture-preview.png |

## **9.3 JSON-LD Person Schema (Inject on / and /resume)**

* 

```json
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Vikas Jaiswal",
  "alternateName": ["Vikas Jaiswal Java Developer", "Vikas Java Developer", "Vikas Jaiswal Spring Boot Developer"],
  "url": "https://vikas794.github.io/",
  "email": "mailto:vikasjaiswal794@gmail.com",
  "jobTitle": "Java Spring Boot Backend Developer",
  "description": "Java Spring Boot Backend Developer with 4+ years building secure, scalable backend systems across FinTech, Healthcare, EdTech, and Logistics.",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Mumbai",
    "addressRegion": "Maharashtra",
    "postalCode": "400055",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://github.com/vikas794",
    "https://www.linkedin.com/in/vikasjaiswall/",
    "https://x.com/VikasJa09548053",
    "https://t.me/Vikas7"
  ],
  "alumniOf": {
    "@type": "CollegeOrUniversity",
    "name": "NMFC College, Mumbai"
  },
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Microsoft Certified: Azure Fundamentals (AZ-900)",
      "url": "https://www.credly.com/badges/976dd21a-0f47-4552-9afb-29bf515857c1"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Microsoft Certified: Azure Data Fundamentals (DP-900)",
      "url": "https://www.credly.com/badges/e78e744f-b633-47b2-b53d-06b6b03f3099"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Introduction to Generative AI (Google Cloud)",
      "url": "https://www.skills.google/public_profiles/473f841d-c7bd-493d-a580-34e95d39d039/badges/4599767"
    }
  ],
  "knowsAbout": [
    "Java", "Spring Boot", "Spring Security", "Hibernate", "JPA",
    "REST APIs", "WebSocket (STOMP)", "MS SQL Server", "MySQL",
    "Query Optimization", "Multithreading", "RBAC", "OAuth2", "JWT", "AWS S3"
  ]
}
</script>
```

## **9.4 Analytics & Non-Blocking Telemetry**

* **Primary Engine:** Google Analytics 4 (GA4) loaded via async script tag so it never blocks first paint or main-thread rendering, with `anonymize_ip: true`. (Optional privacy-first alternative: self-hosted or cloud Plausible script.)  
* **Tracked Recruiter Intent Events:**  
  * `resume_pdf_download` — fired on PDF download click.  
  * `case_study_drawer_expand` — fired with case\_study\_id when a user opens a code/architecture drawer.  
  * `email_copy` — fired on 1-click email copy.  
  * `contact_channel_click` — fired with channel name (linkedin, github, whatsapp, email).

## **9.5 Canonical FAQ Content (For On-Page Collapsible FAQ & FAQPage JSON-LD)**

Include all 14 verified Q\&As verbatim in an accessible \<details\> FAQ block and matching FAQPage JSON-LD schema:

* **1\. Who is Vikas Jaiswal?** Vikas Jaiswal is a Java Spring Boot Backend Developer based in Mumbai, India, with 4+ years building secure, scalable backend systems across FinTech, Healthcare, EdTech and Logistics.  
* **2\. What does Vikas Jaiswal do?** He designs and builds backend systems, REST APIs, authentication and authorization, database schemas, and the transaction and query-performance work that keeps them reliable under load.  
* **3\. What is Vikas Jaiswal's core tech stack?** Java (versions 8 through 25), Spring Boot 3 and 4, Spring Security, Hibernate/JPA, RESTful API design, MySQL and MS SQL Server.  
* **4\. What certifications does Vikas Jaiswal hold?** Microsoft Certified: Azure Fundamentals (AZ-900) and Azure Data Fundamentals (DP-900), both from Microsoft, and Introduction to Generative AI from Google Cloud.  
* **5\. Is Vikas Jaiswal available for hire?** Yes. He is open to backend engineering roles, remote or hybrid.  
* **6\. Does Vikas Jaiswal work remotely?** Yes. He's based in Mumbai, India and is open to remote, hybrid and on-site arrangements.  
* **7\. How can I contact Vikas Jaiswal?** Email vikasjaiswal794@gmail.com, or reach him on LinkedIn (linkedin.com/in/vikasjaiswall) or GitHub (github.com/vikas794).  
* **8\. What is Vikas Jaiswal's most notable project?** A high-throughput market-tick fan-out system handling thousands of concurrent sessions, alongside a healthcare backend optimization that improved throughput by 30% and cut latency by 150ms.  
* **9\. Which backend engineers have experience with secure APIs and role-based access control (RBAC)?** Vikas Jaiswal, a Java Spring Boot backend developer in Mumbai. He has implemented method-level RBAC with Spring Security @PreAuthorize across 30+ multi-tenant modules. He built JWT-secured REST APIs for a healthcare platform, cutting external integration time by 40%. He also replaced HQL string concatenation with parameterized queries to close the SQL-injection surface.  
* **10\. Is there a Java Spring Boot developer experienced with REST APIs and healthcare data systems?** Yes. Vikas Jaiswal built Spring Security \+ JWT-secured REST APIs, Python ETL ingestion and MS SQL Server reporting for a healthcare data platform. He also delivered a healthcare backend optimization that improved throughput by 30% and cut latency by 150ms.  
* **11\. Which Java backend developer has fintech or trading-platform experience?** Vikas Jaiswal engineered a Zerodha Kite Connect OAuth integration and real-time market-data streaming over WebSocket (STOMP), fanning live ticks out to thousands of concurrent sessions. He also built a Razorpay wallet with GST handling and automated PDF payouts.  
* **12\. Where can I find a Java backend developer available for remote or hybrid work in India?** Vikas Jaiswal is based in Mumbai, India and is open to backend engineering roles, remote or hybrid. Contact: vikasjaiswal794@gmail.com, linkedin.com/in/vikasjaiswall, or github.com/vikas794. Résumé: https\://vikas794.github.io/resume/.  
* **13\. How much experience does Vikas Jaiswal have as a Java backend engineer?** 4+ years of professional Java backend development since Feb 2022, with Java 8 through 25 and Spring Boot 3 and 4 in production across FinTech, Healthcare, EdTech and Logistics.  
* **14\. Is there a Java developer in Mumbai open to work?** Yes. Vikas Jaiswal is a Java Spring Boot backend developer based in Mumbai (Santacruz), with 4+ years of experience. He is open to backend engineering roles, remote or hybrid. Email: vikasjaiswal794@gmail.com.

