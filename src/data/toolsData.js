// Single source of truth for Free QA & AI Testing Tools.
export const toolsData = [
  {
    slug: "ai-testing-checklist",
    title: "AI & LLM Testing Checklist Generator",
    shortTitle: "AI Testing Checklist",
    category: "AI and LLM Testing",
    description:
      "Generate a structured evaluation checklist for LLM chatbots, RAG pipelines, prompt injection defense, and agentic MCP workflows.",
    targetAudience: "AI QA Engineers, LLM Product Teams, AI Engineers",
    searchIntent: "Informational & Practical — testing AI chatbots, RAG systems, and agents",
    keywords: ["AI testing checklist", "LLM evaluation checklist", "prompt injection testing checklist"],
    howToUse:
      "Select your AI architecture (Chatbot, RAG Pipeline, or Agentic/MCP), work through each verification item during sprint testing, and copy the checked Markdown into your PR or Jira ticket.",
    example:
      "For a RAG customer-support bot, filter to RAG Pipeline + Chatbot to verify empty-retrieval fallback, multi-turn recall at 25+ turns, and indirect prompt injection.",
    relatedService: { slug: "ai-testing", label: "Explore AI & LLM Testing Services" },
    relatedArticle: { slug: "testing-chatbots-for-hallucination", label: "Read: How I test a chatbot for hallucination" },
    ctaLabel: "Discuss an AI Testing Project",
  },
  {
    slug: "qa-coverage-calculator",
    title: "QA Coverage & Automation ROI Calculator",
    shortTitle: "QA Coverage Calculator",
    category: "Software Quality Assurance",
    description:
      "Calculate risk-weighted test coverage, automation ROI, and regression time savings across manual and automated suites.",
    targetAudience: "QA Engineers, QA Leads, Engineering Managers",
    searchIntent: "Commercial & Informational — quantifying test coverage and automation ROI",
    keywords: ["QA coverage calculator", "test automation ROI calculator", "regression effort savings"],
    howToUse:
      "Enter your total critical user flows, currently automated flows, manual regression hours per release, and release cadence to estimate net hours and cost saved.",
    example:
      "A team with 40 critical flows (28 automated) shipping 4 times/month at 16 manual hours/release saves ~39 net QA hours/month after accounting for suite maintenance.",
    relatedService: { slug: "test-automation", label: "Explore Test Automation Services" },
    relatedArticle: { slug: "reading-a-coverage-number-honestly", label: "Read: Reading a coverage number honestly" },
    ctaLabel: "Request a QA Automation Audit",
  },
  {
    slug: "bug-report-generator",
    title: "Structured Bug Report Generator",
    shortTitle: "Bug Report Generator",
    category: "Software Quality Assurance",
    description:
      "Create clear, developer-ready bug reports with severity, environment details, reproduction steps, expected vs. actual behavior, and instant Markdown export.",
    targetAudience: "QA Engineers, Product Managers, Developers",
    searchIntent: "Practical — writing reproducible, high-signal defect reports for Jira/Linear/GitHub",
    keywords: ["bug report generator", "QA bug report template", "defect report format"],
    howToUse:
      "Fill in the concise summary, severity, environment, reproduction steps, and expected vs. actual behavior, then copy the formatted Markdown directly into Jira, Linear, or GitHub Issues.",
    example:
      "Click 'Load Sample Bug' to see a real-world localization/caching defect report formatted with reproducible inputs and clear evidence.",
    relatedService: { slug: "software-quality-assurance", label: "Explore Software QA Services" },
    relatedArticle: { slug: "the-bug-that-only-appeared-on-tuesdays", label: "Read: The bug that only appeared on Tuesdays" },
    ctaLabel: "Request a QA Audit",
  },
  {
    slug: "api-testing-checklist",
    title: "API & OWASP Security Testing Checklist",
    shortTitle: "API & Security Checklist",
    category: "API & Security Testing",
    description:
      "Build an actionable API contract, authorization, OWASP API Top 10, and k6 performance testing checklist for your endpoints.",
    targetAudience: "QA Engineers, Backend Developers, Security Testers",
    searchIntent: "Informational & Practical — API functional, security, and load testing",
    keywords: ["API testing checklist", "OWASP API security checklist", "Postman API testing checklist"],
    howToUse:
      "Filter by Contract & Functional, Auth & OWASP API Top 10, or Performance & k6, check off completed validations, and export Markdown for release sign-off.",
    example:
      "Use the Auth & OWASP API Top 10 filter before releasing any multi-tenant endpoint to verify BOLA/IDOR, expired JWTs, and mass-assignment protections.",
    relatedService: { slug: "security-testing", label: "Explore Security Testing Services" },
    relatedArticle: { slug: "api-testing-beyond-the-happy-path", label: "Read: API testing beyond the happy path" },
    ctaLabel: "Request an API & Security Audit",
  },
];

export function getToolBySlug(slug) {
  return toolsData.find((tool) => tool.slug === slug);
}
