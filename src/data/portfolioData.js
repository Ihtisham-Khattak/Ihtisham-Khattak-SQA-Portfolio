// Single source of truth for all site content.
// Skill `icon` values are keys into src/components/skillIcons.jsx.

export const portfolioData = {
  personal: {
    name: "Ihtisham Khattak",
    title: "Senior QA Engineer",
    location: "Islamabad, Pakistan",
    phone: "+92-331-9038578",
    email: "ihtishamkhattak9504@gmail.com",
    social: {
      linkedin: "https://www.linkedin.com/in/ihtisham-khattak-6661641a5/",
      github: "https://github.com/Ihtisham-Khattak",
    },
  },

  hero: {
    status: "Available for opportunities & consulting",
    name: "Ihtisham Khattak",
    positioning: "Software Quality Assurance Engineer | Test Automation | AI & LLM Testing",
    subheadline: [
      "I help engineering teams improve ",
      { strong: "software reliability" },
      " through ",
      { strong: "test automation" },
      ", API & performance testing, ",
      { strong: "AI/LLM evaluation" },
      ", and security-focused quality assurance.",
    ],
    experience: "4+ years experience",
  },

  stats: [
    { value: "4+", label: "Years in QA" },
    { value: "95%+", label: "Test coverage achieved" },
    { value: "60%", label: "Less manual testing effort" },
    { value: "3", label: "Companies · multiple client projects" },
  ],

  about: {
    // UI only: phrases emphasised inside `body` (the text itself is unchanged)
    highlights: [
      "manual and automation testing",
      "test strategies",
      "automation that scales",
      "AI chatbot and LLM testing",
    ],
    portraitAlt: "Portrait of Ihtisham Khattak in a black suit and tie",
    title: "I find the bugs before your users do.",
    body:
      "Results-driven QA Engineer with 3+ years of experience in manual and automation testing across Agile/Scrum teams. I design comprehensive test strategies, build automation that scales, and catch defects early — so teams can ship with confidence. Lately, I've been focused on AI chatbot and LLM testing: hallucination detection, context-retention validation, prompt engineering, and AI-assisted test generation.",
    values: [
      {
        icon: "target",
        title: "Test Strategy",
        text: "Plans that map risk to coverage before a line of test code is written.",
      },
      {
        icon: "workflow",
        title: "Automation First",
        text: "Suites that run on every commit and that the team actually trusts.",
      },
      {
        icon: "brain",
        title: "AI Quality",
        text: "Validating chatbots and LLMs for grounding, memory and edge cases.",
      },
    ],
  },

  skills: {
    title: "Toolkit & expertise",
    groups: [
      {
        id: "testing-ai",
        title: "Testing & AI",
        size: "wide",
        items: [
          { label: "Manual Testing", icon: "manual" },
          { label: "Automation Testing", icon: "automation" },
          { label: "AI Chatbot Testing", icon: "chatbot" },
          { label: "LLM Testing", icon: "llm" },
          { label: "Hallucination Testing", icon: "hallucination" },
          { label: "RAG Evaluation", icon: "llm" },
          { label: "Context Retention Testing", icon: "context" },
          { label: "Prompt Injection Testing", icon: "prompt" },
          { label: "Agentic AI & MCP Testing", icon: "automation" },
          { label: "Prompt Engineering", icon: "prompt" },
          { label: "AI-Assisted Test Generation", icon: "aigen" },
          { label: "Regression Testing", icon: "regression" },
          { label: "Integration Testing", icon: "integration" },
          { label: "Exploratory Testing", icon: "exploratory" },
          { label: "Performance Testing", icon: "performance" },
        ],
      },
      {
        id: "automation-api",
        title: "Test Automation, API & Performance",
        items: [
          { label: "Playwright", icon: "playwright" },
          { label: "Cypress", icon: "cypress" },
          { label: "Postman & Newman", icon: "postman" },
          { label: "API Automation", icon: "api" },
          { label: "OWASP & API Security", icon: "target" },
          { label: "k6 Load Testing", icon: "performance" },
          { label: "JMeter", icon: "performance" },
        ],
      },
      {
        id: "ai-dev",
        title: "AI-Assisted Development",
        items: [
          { label: "ChatGPT", icon: "chatgpt" },
          { label: "Claude", icon: "claude" },
          { label: "Cursor", icon: "cursor" },
        ],
      },
      {
        id: "cicd",
        title: "CI/CD, Cloud & DevOps",
        items: [
          { label: "Git", icon: "git" },
          { label: "GitHub", icon: "github" },
          { label: "GitHub Actions", icon: "githubactions" },
          { label: "Jenkins", icon: "workflow" },
          { label: "Docker", icon: "docker" },
          { label: "AWS Fundamentals", icon: "workflow" },
        ],
      },
      {
        id: "project-management",
        title: "Project Management",
        items: [
          { label: "Jira", icon: "jira" },
          { label: "Trello", icon: "trello" },
          { label: "Linear", icon: "linear" },
          { label: "Miro", icon: "miro" },
        ],
      },
      {
        id: "methodologies",
        title: "Methodologies",
        size: "full",
        items: [
          { label: "Agile", icon: "agile" },
          { label: "Scrum", icon: "scrum" },
          { label: "Kanban", icon: "kanban" },
          { label: "Sprint Planning", icon: "sprint" },
          { label: "TDD", icon: "tdd" },
        ],
      },
    ],
    // Tool logos shown in the marquee above the grid
    marquee: [
      "playwright",
      "cypress",
      "postman",
      "git",
      "github",
      "githubactions",
      "docker",
      "jira",
      "trello",
      "linear",
      "miro",
      "chatgpt",
      "claude",
      "cursor",
    ],
  },

  experience: [
    {
      role: "Project Manager & QA Engineer",
      company: "Metodovicon",
      location: "Spain",
      duration: "Mar 2023 – Present",
      current: true,
      highlights: [
        "Gather client requirements, clarify technical needs, and translate business objectives into actionable tasks.",
        "Analyze requirements, document technical specifications, and assign tasks to development teams.",
        "Coordinate with stakeholders and developers to track progress and ensure timely delivery.",
        "Conducted API and integration testing to verify backend functionality, data integrity, and reliable communication between services.",
        "Perform API performance and load testing using k6.",
        "Develop automated end-to-end tests using Playwright and leverage MCP integrations and AI-assisted tools to improve testing efficiency.",
        "Conduct functional, regression, and compatibility testing for mobile applications, tracking defects and supporting release readiness.",
      ],
      tags: ["Project Management", "Playwright", "k6", "MCP", "API Testing", "Mobile QA"],
    },
    {
      role: "Senior Software Quality Assurance Engineer",
      company: "Nextpak Agile Solutions",
      location: "Rawalpindi",
      duration: "Dec 2022 – Present",
      current: true,
      highlights: [
        "Led QA activities across multiple client projects by implementing structured test strategies and automation frameworks to improve product quality and reduce production defects.",
        "Designed and executed test plans, test cases, and automation scripts for web applications, achieving 95%+ test coverage.",
        "Implemented Cypress-based end-to-end automation, reducing manual testing effort by 60% and improving regression testing efficiency.",
        "Conducted API and integration testing to verify backend functionality, data integrity, and reliable communication between services.",
        "Conducted functional, hallucination, and context-retention testing for AI chatbots across conversational scenarios and edge cases.",
        "Collaborated with cross-functional Agile teams throughout sprint planning, daily standups, and retrospectives.",
        "Mentored junior QA engineers on testing practices, automation, and Agile methodologies.",
      ],
      tags: ["Cypress", "Playwright", "Postman", "AI/LLM Testing", "Agile"],
    },
    {
      role: "Software Quality Assurance Engineer",
      company: "Xtreme Software Services Pvt Ltd",
      location: "Peshawar",
      duration: "Dec 2020 – Jun 2022",
      current: false,
      highlights: [
        "Executed comprehensive manual testing for enterprise applications, identifying critical defects before production release.",
        "Performed thorough API testing to validate backend functionality, data integrity, and system integrations.",
        "Participated actively in Agile ceremonies — sprint planning, daily standups, and retrospectives.",
        "Created detailed test documentation including test plans, test cases, and defect reports.",
        "Collaborated with developers to reproduce, debug, and resolve complex software issues.",
        "Performed regression, smoke, and sanity testing for each release cycle, ensuring stable deployments.",
      ],
      tags: ["Manual Testing", "API Testing", "Regression", "Jira"],
    },
  ],

  aiTesting: {
    title: "Testing the systems that talk back.",
    intro:
      "Chatbots and LLMs fail differently from deterministic software. These are the four areas I test them on.",
    cards: [
      {
        icon: "hallucination",
        title: "Hallucination Testing",
        text: "Verifying chatbot answers stay grounded in real data, not invented facts.",
      },
      {
        icon: "context",
        title: "Context Retention",
        text: "Validating that conversations stay coherent across many turns and topic shifts.",
      },
      {
        icon: "prompt",
        title: "Prompt Engineering",
        text: "Crafting adversarial and edge-case prompts to stress-test model behavior.",
      },
      {
        icon: "aigen",
        title: "AI-Assisted Test Generation",
        text: "Using ChatGPT, Claude and Cursor to accelerate test case design without losing rigor.",
      },
    ],
  },

  process: {
    title: "Quality built into every sprint",
    steps: [
      {
        id: "01",
        title: "Plan",
        text: "Test strategy agreed during sprint planning, before work starts.",
      },
      {
        id: "02",
        title: "Automate",
        text: "Playwright and Cypress suites for the critical paths.",
      },
      {
        id: "03",
        title: "Integrate",
        text: "GitHub Actions and Docker run the same checks in CI.",
      },
      {
        id: "04",
        title: "Verify",
        text: "Regression, exploratory and performance testing before release.",
      },
    ],
  },

  initiative: {
    alt: "A small reminder: Keep the Earth Green.",
  },

  credentials: [
    {
      icon: "education",
      title: "BS Computer Science",
      text: "City University of Science and Information Technology, Peshawar",
      meta: "2018 – 2022",
    },
    {
      icon: "certification",
      title: "Certifications",
      text: "Certified Git · Agile Project Management (HP Life)",
      meta: "",
    },
  ],

  // Projects. A project shows either a test-case story (details: problem / approach / outcome,
  // plus impact) or plain facts (platform, tooling, approach, plus headline). description =
  // what was tested; platform is "web" or "mobile".
  projects: [
    {
      "id": "pulsar",
      "title": "Pulsar",
      "category": "Open-source QA tool",
      "domain": "API & k6 Performance Testing UI",
      "platform": "web",
      "headline": { "label": "Built with", "value": "Next.js + Grafana k6" },
      "description": "Open-source browser interface on top of Grafana k6 that lets QA engineers test APIs for both functional correctness and load performance without writing scripts first.",
      "techStack": ["TypeScript", "Next.js", "Grafana k6", "GitHub Actions"],
      "serviceSlug": "api-performance-testing",
      "articleSlug": "api-testing-beyond-the-happy-path",
      "facts": [
        { "icon": "platform", "label": "Platform", "text": "Web UI & k6 runner" },
        { "icon": "tooling", "label": "Capabilities", "text": "Three-step builder, localhost testing, auth flows, JSON/status checks, p95 thresholds & run comparison." },
      ],
      "link": "https://github.com/Ihtisham-Khattak/pulsar",
      "private": false
    },
    {
      "id": "nexa",
      "title": "Nexa",
      "category": "Web automation",
      "domain": "Web application",
      "platform": "web",
      "headline": { "label": "Tested with", "value": "Playwright MCP" },
      "description": "Web application tested end to end with browser automation driven through the Playwright MCP, alongside other current testing tools.",
      "techStack": ["Playwright MCP"],
      "serviceSlug": "test-automation",
      "articleSlug": "driving-a-browser-with-an-agent",
      "facts": [
        { "icon": "platform", "label": "Platform", "text": "Web application" },
        { "icon": "tooling", "label": "Tooling", "text": "Playwright MCP, alongside other current testing tools." },
      ],
      "link": "",
      "private": true
    },
    {
      "id": "metodovicon",
      "title": "Metodovicon",
      "category": "Web automation",
      "domain": "Web application",
      "platform": "web",
      "headline": { "label": "Tested with", "value": "Playwright MCP" },
      "description": "Web application tested end to end with browser automation driven through the Playwright MCP, alongside other current testing tools.",
      "techStack": ["Playwright MCP"],
      "serviceSlug": "test-automation",
      "articleSlug": "flaky-tests-are-a-signal",
      "facts": [
        { "icon": "platform", "label": "Platform", "text": "Web application" },
        { "icon": "tooling", "label": "Tooling", "text": "Playwright MCP, alongside other current testing tools." },
      ],
      "link": "",
      "private": true
    },
    {
      "id": "timer-platform",
      "title": "Timer Platform",
      "category": "Mobile automation",
      "domain": "Mobile application",
      "platform": "mobile",
      "headline": { "label": "Tested with", "value": "Appium MCP" },
      "description": "Mobile application tested through the Appium MCP, with Appium and Scrcpy.",
      "techStack": ["Appium MCP", "Appium", "Scrcpy"],
      "serviceSlug": "software-quality-assurance",
      "articleSlug": "exploratory-testing-inside-a-sprint",
      "facts": [
        { "icon": "platform", "label": "Platform", "text": "Mobile application" },
        { "icon": "tooling", "label": "Tooling", "text": "Appium MCP, Scrcpy." },
      ],
      "link": "",
      "private": true
    },
    {
      "id": "lern-app",
      "title": "Lern App",
      "category": "Mobile automation",
      "domain": "Mobile application",
      "platform": "mobile",
      "headline": { "label": "Tested with", "value": "Appium MCP" },
      "description": "Mobile application tested through the Appium MCP, with Appium and Scrcpy.",
      "techStack": ["Appium MCP", "Appium", "Scrcpy"],
      "serviceSlug": "software-quality-assurance",
      "articleSlug": "a-test-plan-is-a-risk-map",
      "facts": [
        { "icon": "platform", "label": "Platform", "text": "Mobile application" },
        { "icon": "tooling", "label": "Tooling", "text": "Appium MCP, Scrcpy." },
      ],
      "link": "",
      "private": true
    },
    {
      "id": "nextpak",
      "title": "Nextpak",
      "category": "Web automation",
      "domain": "Web application",
      "platform": "web",
      "headline": { "label": "Tested with", "value": "Playwright MCP" },
      "description": "Web application tested end to end with browser automation driven through the Playwright MCP, alongside other current testing tools.",
      "techStack": ["Playwright MCP"],
      "serviceSlug": "test-automation",
      "articleSlug": "driving-a-browser-with-an-agent",
      "facts": [
        { "icon": "platform", "label": "Platform", "text": "Web application" },
        { "icon": "tooling", "label": "Tooling", "text": "Playwright MCP, alongside other current testing tools." },
      ],
      "link": "",
      "private": true
    }
  ],

  services: {
    title: "How I help engineering teams ship",
    intro:
      "Focused QA, automation, security, and AI evaluation engagements designed for product teams, startups, and enterprises.",
    items: [
      {
        id: "qa-strategy-pm",
        slug: "software-quality-assurance",
        icon: "target",
        title: "Software Quality Assurance & Strategy",
        audience: "Founders, PMs & engineering teams",
        text: "Risk-based test planning, exploratory testing, regression governance, and Agile QA delivery leadership from kickoff to release.",
        cta: "Explore Software QA",
        intent: "Senior QA / Project Management",
      },
      {
        id: "qa-automation",
        slug: "test-automation",
        icon: "automation",
        title: "Test Automation & CI/CD",
        audience: "Product & engineering teams",
        text: "End-to-end Playwright and Cypress frameworks integrated into GitHub Actions, Jenkins, and Docker so regressions are caught before merge.",
        cta: "Explore Test Automation",
        intent: "QA Automation Audit",
      },
      {
        id: "ai-llm-testing",
        slug: "ai-testing",
        icon: "llm",
        title: "AI, LLM & Agentic QA",
        audience: "AI product & RAG teams",
        text: "Structured evaluation for chatbots, voice agents, RAG pipelines, and MCP workflows—covering hallucinations, context retention, and prompt injection.",
        cta: "Explore AI & LLM Testing",
        intent: "AI & LLM Testing Project",
      },
      {
        id: "api-performance",
        slug: "api-performance-testing",
        icon: "api",
        title: "API & Performance Testing",
        audience: "Backend & platform teams",
        text: "Contract and integration suites with Postman/Newman alongside k6 and JMeter load testing baselines and bottleneck analysis.",
        cta: "Explore API & Performance",
        intent: "API, Security & Performance Testing",
      },
      {
        id: "security-testing",
        slug: "security-testing",
        icon: "hallucination",
        title: "Application & API Security Testing",
        audience: "Security-conscious product teams",
        text: "OWASP API Top 10 validation, authentication/authorization edge cases, access control checks, and prompt injection defense.",
        cta: "Explore Security Testing",
        intent: "API, Security & Performance Testing",
      },
    ],
  },

  testimonials: [
    {
      "name": "Tahir Nazir",
      "role": "Senior Fullstack Developer",
      "feedback": "Ihtisham doesn't just find bugs; he helps us understand the root cause. His automation scripts saved us countless hours."
    },
    {
      "name": "Cristina",
      "role": "Product Manager",
      "feedback": "Reliable, thorough, and communicative. Ihtisham ensures that what we ship meets the highest quality standards."
    }
  ],
};
