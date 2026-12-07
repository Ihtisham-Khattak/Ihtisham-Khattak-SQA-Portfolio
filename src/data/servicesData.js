// Dedicated service landing pages data — each with distinct scope, methodology, deliverables, FAQs, and internal links.
export const servicesData = [
  {
    slug: "software-quality-assurance",
    shortTitle: "Software Quality Assurance",
    title: "Software Quality Assurance & Risk-Based QA Strategy",
    metaTitle: "Software Quality Assurance Services & QA Strategy | Ihtisham Khattak",
    metaDescription:
      "Risk-based software quality assurance, exploratory testing, regression governance, and Agile QA project management for web, mobile, and SaaS teams.",
    serviceType: "Software Quality Assurance Consulting",
    targetAudience: "Product startups, engineering managers, and SaaS teams shipping weekly or bi-weekly releases.",
    visitorProblem:
      "Releases feel risky, bugs escape into production, or manual testing bottlenecks sprint velocity because test effort is spread evenly instead of mapped to business risk.",
    valueProposition:
      "Structured, risk-based QA that catches critical defects before release while keeping Agile sprint velocity predictable.",
    description:
      "I establish practical QA processes—mapping high-risk user journeys, writing maintainable test plans, running time-boxed exploratory charters, and coordinating defect triage with developers and stakeholders.",
    capabilities: [
      "Risk-based test planning and release readiness criteria",
      "Time-boxed exploratory testing charters for complex user flows",
      "Cross-browser and cross-device functional & regression testing",
      "Defect lifecycle management, root-cause triage, and reproduction logs",
      "Agile/Scrum QA governance and stakeholder quality reporting",
    ],
    tools: ["Jira", "Linear", "Trello", "Miro", "Browser DevTools", "Scrcpy"],
    methodology: [
      { step: "01. Risk Mapping", detail: "Identify revenue, auth, data-integrity, and high-traffic flows before writing test cases." },
      { step: "02. Test Design", detail: "Create concise test charters, boundary matrices, and regression suites tied to sprint goals." },
      { step: "03. Exploratory & Regression", detail: "Combine scripted verification with structured exploratory sessions to uncover edge cases." },
      { step: "04. Release Sign-off", detail: "Deliver clear go/no-go quality summaries with open risk visibility for stakeholders." },
    ],
    deliverables: [
      "Risk-based Test Plan & Coverage Matrix",
      "Exploratory Session Charters & Defect Reports",
      "Release Readiness & Escaped-Defect Summary",
      "Sprint QA Workflow & Definition-of-Done Checklist",
    ],
    projectIds: ["timer-platform", "lern-app"],
    articleSlugs: [
      "a-test-plan-is-a-risk-map",
      "exploratory-testing-inside-a-sprint",
      "reading-a-coverage-number-honestly",
    ],
    toolSlugs: ["qa-coverage-calculator", "bug-report-generator"],
    faqs: [
      {
        question: "How do you prioritize what to test when release timelines are tight?",
        answer:
          "I map features against failure impact (revenue, security, data loss, core user journeys) and change frequency, testing high-risk paths deeply first rather than treating every screen equally.",
      },
      {
        question: "Do you work embedded inside existing Agile/Scrum teams?",
        answer:
          "Yes. I participate in sprint planning, backlog refinement, daily standups, and retrospectives, aligning developers and product owners on acceptance criteria before coding begins.",
      },
    ],
    ctaLabel: "Request a QA Audit",
    ctaIntent: "Senior QA / Project Management",
  },
  {
    slug: "test-automation",
    shortTitle: "Test Automation",
    title: "End-to-End Test Automation & CI/CD Quality Gates",
    metaTitle: "Playwright & Cypress Test Automation Services | Ihtisham Khattak",
    metaDescription:
      "Maintainable Playwright and Cypress end-to-end test automation integrated with GitHub Actions, Jenkins, and Docker to cut manual regression effort.",
    serviceType: "Test Automation Engineering",
    targetAudience: "Engineering teams slowed down by manual regression cycles or plagued by flaky E2E tests.",
    visitorProblem:
      "Manual regression takes days before every deploy, or an existing Selenium/E2E suite is so flaky that developers ignore red builds and re-run pipelines until they pass.",
    valueProposition:
      "Deterministic Playwright and Cypress suites wired into CI/CD that run fast, isolate test state, and earn developer trust.",
    description:
      "I architect and maintain end-to-end test automation using Playwright, Cypress, and MCP-assisted exploration—replacing brittle sleeps and shared fixtures with isolated test data, condition-based waits, and containerized CI execution.",
    capabilities: [
      "Playwright and Cypress E2E framework architecture (Page Object / fixture patterns)",
      "Playwright MCP & Appium MCP exploration converted into durable, readable suites",
      "Flaky test triage, quarantine policies, and deterministic state isolation",
      "CI/CD pipeline integration with GitHub Actions, Jenkins, and Docker",
      "HTML/trace artifact reporting for fast failure debugging",
    ],
    tools: ["Playwright", "Cypress", "Playwright MCP", "Appium MCP", "GitHub Actions", "Jenkins", "Docker"],
    methodology: [
      { step: "01. Suite Audit", detail: "Evaluate current regression bottlenecks, flake rates, and critical path gaps." },
      { step: "02. Architecture & Data Isolation", detail: "Set up per-test account/data isolation and resilient role/label selectors." },
      { step: "03. Critical-Path Automation", detail: "Automate high-value user journeys first—auth, checkout, core CRUD, and integrations." },
      { step: "04. CI/CD Gatekeeping", detail: "Run suites in Dockerized GitHub Actions or Jenkins on every PR with trace artifacts." },
    ],
    deliverables: [
      "Playwright or Cypress Automation Repository",
      "CI/CD Pipeline Workflow (GitHub Actions / Jenkins / Docker)",
      "Test Data Isolation & Flake Triage Guidelines",
      "Automated Trace & Failure Reporting Setup",
    ],
    projectIds: ["nexa", "metodovicon", "nextpak"],
    articleSlugs: [
      "driving-a-browser-with-an-agent",
      "flaky-tests-are-a-signal",
      "the-account-that-belonged-to-yesterdays-test",
    ],
    toolSlugs: ["qa-coverage-calculator", "bug-report-generator"],
    faqs: [
      {
        question: "Should we choose Playwright or Cypress for our web app?",
        answer:
          "Playwright excels at multi-tab/multi-origin flows, speed, and cross-browser coverage (Chromium, Firefox, WebKit). Cypress offers great interactive DX for single-origin React/Vue apps. I help you pick based on your architecture.",
      },
      {
        question: "How do you prevent automated E2E tests from becoming flaky?",
        answer:
          "By eliminating fixed timeouts, isolating test-owned data per run, mocking unstable third-party webhooks where appropriate, and running new tests 20x in parallel before merging.",
      },
    ],
    ctaLabel: "Request a QA Automation Audit",
    ctaIntent: "QA Automation Audit",
  },
  {
    slug: "ai-testing",
    shortTitle: "AI & LLM Testing",
    title: "AI, LLM, RAG & Agentic System Quality Assurance",
    metaTitle: "AI, LLM, RAG & Chatbot Testing Services | Ihtisham Khattak",
    metaDescription:
      "Specialized AI testing for chatbots, voice agents, RAG pipelines, and MCP agents: hallucination detection, context retention, and prompt injection defense.",
    serviceType: "AI & LLM Quality Assurance",
    targetAudience: "AI product teams, SaaS companies shipping LLM copilots, RAG assistants, or voice/agentic workflows.",
    visitorProblem:
      "Traditional pass/fail assertions break on nondeterministic AI outputs—leaving teams exposed to silent hallucinations, multi-turn memory leaks, and prompt injection.",
    valueProposition:
      "Evidence-based evaluation harnesses and adversarial probe sets that measure grounding, memory, and safety across model releases.",
    description:
      "Chatbots, RAG systems, and agentic workflows fail differently from deterministic code. I build curated ground-truth probe sets, score claims against source documents, test 30+ turn context retention, and probe MCP tool-calling guardrails.",
    capabilities: [
      "Hallucination & factual grounding evaluation against source documents",
      "RAG retrieval precision, empty-context fallback, and citation accuracy testing",
      "Multi-turn context retention, correction handling, and scope isolation testing",
      "AI voice-agent and conversational flow edge-case validation",
      "Agentic AI & MCP tool-calling parameter and safety guardrail testing",
    ],
    tools: ["Custom Probe Harnesses", "Playwright", "Postman", "Claude / OpenAI APIs", "MCP Servers"],
    methodology: [
      { step: "01. Ground-Truth Capture", detail: "Collect real user queries and pair each with verified source passages and expected refusals." },
      { step: "02. Probe Set Design", detail: "Build normal, near-miss, multi-turn, and adversarial prompt suites." },
      { step: "03. Multi-Run Scoring", detail: "Execute probes multiple times to measure nondeterministic drift and claim accuracy." },
      { step: "04. Release Regression Tracking", detail: "Track hallucination and refusal rates across prompt or model version changes." },
    ],
    deliverables: [
      "Curated AI Evaluation Probe Dataset",
      "Hallucination, Grounding & Refusal Scoring Rubric",
      "Multi-Turn Context Retention Test Matrix",
      "Adversarial & Prompt Injection Finding Report",
    ],
    projectIds: ["nexa", "nextpak"],
    articleSlugs: [
      "testing-chatbots-for-hallucination",
      "context-retention-the-memory-test",
      "driving-a-browser-with-an-agent",
    ],
    toolSlugs: ["ai-testing-checklist", "bug-report-generator"],
    faqs: [
      {
        question: "How do you test an AI chatbot when answers vary slightly every run?",
        answer:
          "Instead of matching exact phrasing, we score underlying claims (supported, unsupported, missing, or appropriate refusal) against ground-truth sources and run probes multiple times to track failure rates.",
      },
      {
        question: "What do you check in RAG and MCP agentic workflows?",
        answer:
          "For RAG, we verify retrieval relevance, outdated-chunk handling, and refusal when retrieval is empty. For MCP agents, we test tool parameter validation, unauthorized action blocking, and indirect prompt injection.",
      },
    ],
    ctaLabel: "Discuss an AI Testing Project",
    ctaIntent: "AI & LLM Testing Project",
  },
  {
    slug: "api-performance-testing",
    shortTitle: "API & Performance Testing",
    title: "API Contract Automation & k6 / JMeter Performance Testing",
    metaTitle: "API Testing (Postman/Newman) & k6 Performance Testing | Ihtisham Khattak",
    metaDescription:
      "Thorough API contract testing with Postman and Newman plus k6 and JMeter load testing to catch integration bugs and latency bottlenecks before scale.",
    serviceType: "API & Performance Testing",
    targetAudience: "Backend, microservices, and platform engineering teams preparing for traffic spikes or partner integrations.",
    visitorProblem:
      "API suites only check 200 OK happy paths while pagination duplicates, idempotency bugs, and p95 latency spikes surface under real customer load.",
    valueProposition:
      "Contract-level API suites and realistic load-test baselines that protect backend reliability and response times.",
    description:
      "I test beyond the 200 response—validating error schemas, idempotency, pagination seams, and boundary payloads in Postman/Newman, then modeling smoke, load, and spike traffic in k6 and JMeter.",
    capabilities: [
      "REST/JSON API contract, schema, and negative-path testing",
      "Postman & Newman automated collections wired into CI/CD",
      "Idempotency, race-condition, and pagination boundary verification",
      "k6 and JMeter load, stress, and spike test scripting",
      "p95/p99 latency, throughput, and error-budget reporting",
    ],
    tools: ["Postman", "Newman", "k6", "JMeter", "Docker", "GitHub Actions"],
    methodology: [
      { step: "01. Contract Inventory", detail: "Map critical endpoints, auth boundaries, SLAs, and failure modes." },
      { step: "02. Negative & Edge Suites", detail: "Automate 4xx/5xx contracts, duplicate creates, and payload boundary checks." },
      { step: "03. Load Modeling", detail: "Script realistic user arrival rates and thresholds in k6 or JMeter." },
      { step: "04. Bottleneck Analysis", detail: "Report latency percentiles, saturation points, and actionable tuning targets." },
    ],
    deliverables: [
      "Automated Postman / Newman Test Collection",
      "k6 or JMeter Load & Spike Test Scripts",
      "p95/p99 Latency & Throughput Baseline Report",
      "CI/CD API Regression Integration",
    ],
    projectIds: ["pulsar", "metodovicon", "timer-platform"],
    articleSlugs: [
      "api-testing-beyond-the-happy-path",
      "the-bug-that-only-appeared-on-tuesdays",
    ],
    toolSlugs: ["api-testing-checklist", "qa-coverage-calculator"],
    faqs: [
      {
        question: "When should we use k6 vs JMeter?",
        answer:
          "k6 is ideal for developer-friendly JavaScript load tests, CI/CD threshold gates, and modern HTTP/API workloads. JMeter fits teams needing GUI test plans or legacy protocol support.",
      },
      {
        question: "What API bugs do teams miss most often?",
        answer:
          "Idempotency failures on retried POST requests, resource-level authorization gaps, and unindexed pagination sorting that duplicates or drops records at page seams.",
      },
    ],
    ctaLabel: "Request an API & Performance Audit",
    ctaIntent: "API, Security & Performance Testing",
  },
  {
    slug: "security-testing",
    shortTitle: "Security Testing",
    title: "Application, OWASP API & AI Security Testing",
    metaTitle: "Application & OWASP API Security Testing | Ihtisham Khattak",
    metaDescription:
      "Practical web and API security testing aligned with OWASP API Security Top 10: authentication, authorization (BOLA/IDOR), and AI prompt injection testing.",
    serviceType: "Application & API Security Testing",
    targetAudience: "SaaS, fintech, and AI product teams needing pre-release security validation integrated into QA.",
    visitorProblem:
      "Authentication is tested once at login, leaving resource-level authorization (BOLA/IDOR), mass assignment, rate limits, and AI prompt injection exposed.",
    valueProposition:
      "Security-first QA that systematically probes OWASP API Top 10 vectors, access control, and LLM safety boundaries before attackers do.",
    description:
      "I embed application and API security checks directly into the QA lifecycle—testing broken object-level authorization, token expiration, mass assignment, error leakage, and adversarial prompt injection.",
    capabilities: [
      "OWASP API Security Top 10 & Web Top 10 functional verification",
      "Authentication, session lifecycle, and JWT validation testing",
      "Authorization & access control testing (BOLA/IDOR, privilege escalation)",
      "Input validation, mass assignment, and sensitive data exposure checks",
      "Prompt injection, jailbreak, and indirect data-exfiltration testing for AI apps",
    ],
    tools: ["Postman", "Browser DevTools", "Playwright", "OWASP Checklists", "Custom AI Probes"],
    methodology: [
      { step: "01. Threat & Role Matrix", detail: "Map user roles, tenant boundaries, sensitive endpoints, and AI tool permissions." },
      { step: "02. Auth & Access Probing", detail: "Test cross-user IDs, expired tokens, missing scopes, and role-tampering payloads." },
      { step: "03. AI & Input Abuse", detail: "Probe injection vectors, boundary payloads, and rate-limit enforcement." },
      { step: "04. Remediation & Regression", detail: "Deliver reproducible PoC steps and convert fixed findings into automated regression checks." },
    ],
    deliverables: [
      "OWASP API & Access Control Finding Report",
      "Reproducible Proof-of-Concept Steps & Severity Classification",
      "Prompt Injection & AI Guardrail Assessment",
      "Automated Security Regression Test Cases",
    ],
    projectIds: ["nexa", "nextpak"],
    articleSlugs: [
      "api-testing-beyond-the-happy-path",
      "testing-chatbots-for-hallucination",
    ],
    toolSlugs: ["api-testing-checklist", "ai-testing-checklist"],
    faqs: [
      {
        question: "How does QA security testing differ from a traditional penetration test?",
        answer:
          "Security-focused QA runs continuously alongside feature development—catching BOLA/IDOR, broken auth, mass assignment, and prompt injection before code ever reaches production.",
      },
      {
        question: "Do you test AI applications for prompt injection and data leakage?",
        answer:
          "Yes. I test direct system-prompt extraction, role overrides, indirect injection via uploaded/retrieved documents, and unauthorized MCP tool execution.",
      },
    ],
    ctaLabel: "Request a Security QA Audit",
    ctaIntent: "API, Security & Performance Testing",
  },
];

export function getServiceBySlug(slug) {
  return servicesData.find((s) => s.slug === slug);
}
