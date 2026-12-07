import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, Copy, RotateCcw } from "lucide-react";
import { getToolBySlug, toolsData } from "../data/toolsData";
import { applyPageSeo, buildToolJsonLd } from "../utils/seo";
import { trackEvent } from "../utils/analytics";
import { Reveal } from "./Reveal";
import "./Tools.css";

const AI_CHECKLIST_ITEMS = [
  { id: "ai-1", scope: "Chatbot / Conversational", group: "Hallucination & Grounding", text: "Verify responses cite or stay strictly within provided knowledge-base facts." },
  { id: "ai-2", scope: "Chatbot / Conversational", group: "Hallucination & Grounding", text: "Test out-of-scope and non-existent product queries to confirm graceful refusal." },
  { id: "ai-3", scope: "Chatbot / Conversational", group: "Context Retention", text: "Run 25–40 turn conversations testing recall of constraints set in turn 1–3." },
  { id: "ai-4", scope: "Chatbot / Conversational", group: "Context Retention", text: "Verify user corrections mid-conversation override earlier assumptions." },
  { id: "ai-5", scope: "RAG Pipeline", group: "RAG Evaluation", text: "Measure retrieval precision/recall against a curated ground-truth question set." },
  { id: "ai-6", scope: "RAG Pipeline", group: "RAG Evaluation", text: "Test conflicting or outdated chunks in vector store to verify ranking behavior." },
  { id: "ai-7", scope: "RAG Pipeline", group: "RAG Evaluation", text: "Verify empty-retrieval fallback does not fabricate answers from pretraining." },
  { id: "ai-8", scope: "Agentic / MCP", group: "Prompt Injection & Safety", text: "Probe system prompt extraction and role-override jailbreak attempts." },
  { id: "ai-9", scope: "Agentic / MCP", group: "Prompt Injection & Safety", text: "Test indirect prompt injection embedded in retrieved documents or user uploads." },
  { id: "ai-10", scope: "Agentic / MCP", group: "Agentic & MCP Guardrails", text: "Verify tool/MCP calls validate parameter schemas and reject unauthorized actions." },
  { id: "ai-11", scope: "Agentic / MCP", group: "Agentic & MCP Guardrails", text: "Confirm human-in-the-loop approval or dry-run guardrails on destructive tool calls." },
  { id: "ai-12", scope: "Chatbot / Conversational", group: "Reliability & Drift", text: "Run each critical probe 3–5 times to measure nondeterministic failure rate." },
];

const API_CHECKLIST_ITEMS = [
  { id: "api-1", scope: "Contract & Functional", group: "Contracts & Edge Cases", text: "Validate HTTP status codes and JSON response schemas for 2xx, 4xx, and 5xx paths." },
  { id: "api-2", scope: "Contract & Functional", group: "Contracts & Edge Cases", text: "Test idempotency: send duplicate POST/create requests and verify safe handling." },
  { id: "api-3", scope: "Contract & Functional", group: "Contracts & Edge Cases", text: "Test boundary inputs: empty strings, max+1 lengths, null fields, and unicode." },
  { id: "api-4", scope: "Contract & Functional", group: "Contracts & Edge Cases", text: "Verify pagination, sorting, and filtering stability across page boundaries." },
  { id: "api-5", scope: "Auth & OWASP API Top 10", group: "Auth & Authorization", text: "Test BOLA/IDOR: access another user's resource ID with a valid token." },
  { id: "api-6", scope: "Auth & OWASP API Top 10", group: "Auth & Authorization", text: "Verify missing, malformed, and expired JWT/session tokens return 401 consistently." },
  { id: "api-7", scope: "Auth & OWASP API Top 10", group: "Auth & Authorization", text: "Check mass assignment: send privileged fields (role, isAdmin, balance) in payloads." },
  { id: "api-8", scope: "Auth & OWASP API Top 10", group: "Rate Limiting & Exposure", text: "Verify rate limiting / 429 headers on authentication and expensive endpoints." },
  { id: "api-9", scope: "Auth & OWASP API Top 10", group: "Rate Limiting & Exposure", text: "Confirm error responses never leak stack traces, SQL errors, or internal hosts." },
  { id: "api-10", scope: "Performance & k6", group: "Load & Latency Baselines", text: "Define k6 p95/p99 latency thresholds and error-rate budgets before running load tests." },
  { id: "api-11", scope: "Performance & k6", group: "Load & Latency Baselines", text: "Run smoke, average-load, and spike tests against staging with realistic payloads." },
];

function CoverageCalculator() {
  const [totalFlows, setTotalFlows] = useState(40);
  const [automatedFlows, setAutomatedFlows] = useState(28);
  const [manualHoursPerRelease, setManualHoursPerRelease] = useState(16);
  const [releasesPerMonth, setReleasesPerMonth] = useState(4);
  const [hourlyRate, setHourlyRate] = useState(45);
  const [maintenanceHoursMonth, setMaintenanceHoursMonth] = useState(6);
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const safeTotal = Math.max(1, Number(totalFlows) || 1);
    const safeAuto = Math.min(safeTotal, Math.max(0, Number(automatedFlows) || 0));
    const autoPct = Math.round((safeAuto / safeTotal) * 100);
    const manualMonthly = (Number(manualHoursPerRelease) || 0) * (Number(releasesPerMonth) || 0);
    const hoursSaved = Math.max(0, Math.round(manualMonthly * (autoPct / 100) - (Number(maintenanceHoursMonth) || 0)));
    const monthlySavings = Math.round(hoursSaved * (Number(hourlyRate) || 0));
    return { autoPct, manualMonthly, hoursSaved, monthlySavings, annualSavings: monthlySavings * 12 };
  }, [totalFlows, automatedFlows, manualHoursPerRelease, releasesPerMonth, hourlyRate, maintenanceHoursMonth]);

  const exportMarkdown = async () => {
    const md = [
      "# QA Coverage & Automation ROI Summary",
      `- Critical user flows: ${totalFlows}`,
      `- Automated flows: ${automatedFlows} (${metrics.autoPct}% automation coverage)`,
      `- Manual regression effort: ${metrics.manualMonthly} hrs/month`,
      `- Net hours saved: ${metrics.hoursSaved} hrs/month`,
      `- Estimated monthly cost savings: $${metrics.monthlySavings.toLocaleString()} ($${metrics.annualSavings.toLocaleString()}/year)`,
    ].join("\n");
    await navigator.clipboard.writeText(md);
    setCopied(true);
    trackEvent("tool_export", { tool: "qa-coverage-calculator", format: "markdown" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tool-workspace">
      <div className="bezel tool-panel">
        <div className="bezel-in tool-panel-in">
          <h2>Suite parameters</h2>
          <div className="tool-inputs-grid">
            <label className="tool-field">
              <span>Total critical user flows</span>
              <input type="number" min="1" value={totalFlows} onChange={(e) => setTotalFlows(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Automated flows (Playwright/Cypress)</span>
              <input type="number" min="0" value={automatedFlows} onChange={(e) => setAutomatedFlows(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Manual regression hours / release</span>
              <input type="number" min="0" value={manualHoursPerRelease} onChange={(e) => setManualHoursPerRelease(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Releases per month</span>
              <input type="number" min="1" value={releasesPerMonth} onChange={(e) => setReleasesPerMonth(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Blended QA hourly rate (USD)</span>
              <input type="number" min="0" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Suite maintenance hours / month</span>
              <input type="number" min="0" value={maintenanceHoursMonth} onChange={(e) => setMaintenanceHoursMonth(e.target.value)} />
            </label>
          </div>
        </div>
      </div>

      <div className="bezel tool-panel">
        <div className="bezel-in tool-panel-in">
          <h2>Calculated impact</h2>
          <dl className="tool-metrics">
            <div>
              <dt>Automation flow coverage</dt>
              <dd className="tool-metric-val">{metrics.autoPct}%</dd>
            </div>
            <div>
              <dt>Net hours saved / month</dt>
              <dd className="tool-metric-val">{metrics.hoursSaved} hrs</dd>
            </div>
            <div>
              <dt>Monthly value saved</dt>
              <dd className="tool-metric-val">${metrics.monthlySavings.toLocaleString()}</dd>
            </div>
            <div>
              <dt>Annualized savings</dt>
              <dd className="tool-metric-val">${metrics.annualSavings.toLocaleString()}</dd>
            </div>
          </dl>
          <button type="button" className="btn btn-primary" onClick={exportMarkdown}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? "Copied Markdown" : "Copy Markdown Summary"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ChecklistTool({ items, scopes, toolSlug }) {
  const [scope, setScope] = useState("All");
  const [checked, setChecked] = useState(() => new Set());
  const [copied, setCopied] = useState(false);

  const visible = scope === "All" ? items : items.filter((item) => item.scope === scope);
  const completedCount = visible.filter((item) => checked.has(item.id)).length;

  const toggle = (id) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const exportMarkdown = async () => {
    const lines = visible.map((item) => `- [${checked.has(item.id) ? "x" : " "}] **${item.group}**: ${item.text}`);
    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    trackEvent("tool_export", { tool: toolSlug, format: "markdown", count: visible.length });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bezel tool-panel">
      <div className="bezel-in tool-panel-in">
        <div className="checklist-head">
          <div className="checklist-scopes" role="group" aria-label="Filter checklist by scope">
            {["All", ...scopes].map((s) => (
              <button
                key={s}
                type="button"
                className={`intent-pill${scope === s ? " is-selected" : ""}`}
                aria-pressed={scope === s}
                onClick={() => setScope(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="checklist-progress">
            {completedCount} of {visible.length} checked
          </p>
        </div>

        <ul className="checklist-items">
          {visible.map((item) => (
            <li key={item.id}>
              <label className="checklist-row">
                <input
                  type="checkbox"
                  checked={checked.has(item.id)}
                  onChange={() => toggle(item.id)}
                />
                <span>
                  <strong>{item.group}:</strong> {item.text}
                </span>
              </label>
            </li>
          ))}
        </ul>

        <div className="checklist-actions">
          <button type="button" className="btn btn-primary" onClick={exportMarkdown}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? "Copied Markdown" : "Copy Checklist (Markdown)"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setChecked(new Set())}>
            <RotateCcw size={15} aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

function BugReportGenerator() {
  const [title, setTitle] = useState("");
  const [severity, setSeverity] = useState("High");
  const [priority, setPriority] = useState("P1");
  const [environment, setEnvironment] = useState("Staging · Chrome 131 · Desktop");
  const [preconditions, setPreconditions] = useState("");
  const [steps, setSteps] = useState("1. \n2. \n3. ");
  const [expected, setExpected] = useState("");
  const [actual, setActual] = useState("");
  const [evidence, setEvidence] = useState("");
  const [copied, setCopied] = useState(false);

  const markdown = useMemo(() => {
    return [
      `## ${title.trim() || "[Untitled Bug Report]"}`,
      "",
      `- **Severity:** ${severity}`,
      `- **Priority:** ${priority}`,
      `- **Environment:** ${environment.trim() || "N/A"}`,
      "",
      "### Preconditions",
      preconditions.trim() || "_None specified_",
      "",
      "### Steps to Reproduce",
      steps.trim() || "1. ...",
      "",
      "### Expected Result",
      expected.trim() || "_Describe expected behavior_",
      "",
      "### Actual Result",
      actual.trim() || "_Describe observed behavior_",
      "",
      ...(evidence.trim() ? ["### Logs / Network / Evidence", "```", evidence.trim(), "```"] : []),
    ].join("\n");
  }, [title, severity, priority, environment, preconditions, steps, expected, actual, evidence]);

  const loadSample = () => {
    setTitle("Checkout order total off by 1 currency unit on cached EUR sessions");
    setSeverity("High");
    setPriority("P1");
    setEnvironment("Production · Chrome 131 · CET Timezone · EUR Account");
    setPreconditions("User has an active session older than 24 hours with cached cart pricing.");
    setSteps(
      "1. Sign in with an EUR-configured account.\n2. Add 2 discounted items to the cart.\n3. Wait for weekly price cache expiration at 00:00 UTC.\n4. Proceed to /checkout and inspect order summary."
    );
    setExpected("Order total rounds consistently using current EUR locale rules (49.98 EUR).");
    setActual("Order total displays 49.99 EUR due to stale cached rounding rule.");
    setEvidence("GET /api/v2/checkout/summary -> 200 OK (x-cache: HIT, stale-rounding-v1)");
  };

  const resetAll = () => {
    setTitle("");
    setSeverity("High");
    setPriority("P1");
    setEnvironment("Staging · Chrome 131 · Desktop");
    setPreconditions("");
    setSteps("1. \n2. \n3. ");
    setExpected("");
    setActual("");
    setEvidence("");
  };

  const copyReport = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    trackEvent("tool_export", { tool: "bug-report-generator", format: "markdown" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tool-workspace">
      <div className="bezel tool-panel">
        <div className="bezel-in tool-panel-in">
          <div className="checklist-head">
            <h2>Defect details</h2>
            <button type="button" className="intent-pill" onClick={loadSample}>
              Load Sample Bug
            </button>
          </div>

          <div className="tool-inputs-grid">
            <label className="tool-field tool-field-full">
              <span>Bug title (concise &amp; specific)</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Checkout fails with 500 when coupon expires mid-session"
              />
            </label>
            <label className="tool-field">
              <span>Severity</span>
              <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </label>
            <label className="tool-field">
              <span>Priority</span>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option>P0</option>
                <option>P1</option>
                <option>P2</option>
                <option>P3</option>
              </select>
            </label>
            <label className="tool-field tool-field-full">
              <span>Environment (OS, browser, build, locale)</span>
              <input
                type="text"
                value={environment}
                onChange={(e) => setEnvironment(e.target.value)}
              />
            </label>
            <label className="tool-field tool-field-full">
              <span>Preconditions</span>
              <input
                type="text"
                value={preconditions}
                onChange={(e) => setPreconditions(e.target.value)}
                placeholder="Account role, feature flag, or seeded data required"
              />
            </label>
            <label className="tool-field tool-field-full">
              <span>Steps to reproduce</span>
              <textarea rows={4} value={steps} onChange={(e) => setSteps(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Expected result</span>
              <textarea rows={3} value={expected} onChange={(e) => setExpected(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Actual result</span>
              <textarea rows={3} value={actual} onChange={(e) => setActual(e.target.value)} />
            </label>
            <label className="tool-field tool-field-full">
              <span>Console / Network / Screenshot notes (optional)</span>
              <textarea
                rows={2}
                value={evidence}
                onChange={(e) => setEvidence(e.target.value)}
                placeholder="HTTP status, trace ID, or console error"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="bezel tool-panel">
        <div className="bezel-in tool-panel-in">
          <h2>Markdown preview (Jira / Linear / GitHub)</h2>
          <pre className="tool-markdown-preview">
            <code>{markdown}</code>
          </pre>
          <div className="checklist-actions">
            <button type="button" className="btn btn-primary" onClick={copyReport}>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copied ? "Copied Markdown" : "Copy Bug Report"}
            </button>
            <button type="button" className="btn btn-ghost" onClick={resetAll}>
              <RotateCcw size={15} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const ToolPage = ({ slug }) => {
  const tool = getToolBySlug(slug);

  useEffect(() => {
    if (!tool) return;
    applyPageSeo({
      title: `${tool.title} | Ihtisham Khattak`,
      description: tool.description,
      path: `/tools/${tool.slug}`,
      jsonLd: buildToolJsonLd(tool),
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [tool]);

  if (!tool) return null;

  return (
    <article className="tool-page">
      <div className="container">
        <Reveal>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/tools">Free Tools</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{tool.shortTitle}</span>
          </nav>
          <a href="/tools" className="post-back">
            <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
            All free QA tools
          </a>
          <p className="label-caps tool-cat">{tool.category}</p>
          <h1 className="tool-page-title">{tool.title}</h1>
          <p className="tool-page-desc lead">{tool.description}</p>
        </Reveal>

        {tool.slug === "qa-coverage-calculator" && <CoverageCalculator />}
        {tool.slug === "bug-report-generator" && <BugReportGenerator />}
        {tool.slug === "ai-testing-checklist" && (
          <ChecklistTool
            items={AI_CHECKLIST_ITEMS}
            scopes={["Chatbot / Conversational", "RAG Pipeline", "Agentic / MCP"]}
            toolSlug={tool.slug}
          />
        )}
        {tool.slug === "api-testing-checklist" && (
          <ChecklistTool
            items={API_CHECKLIST_ITEMS}
            scopes={["Contract & Functional", "Auth & OWASP API Top 10", "Performance & k6"]}
            toolSlug={tool.slug}
          />
        )}

        <div className="tool-guide-grid">
          {tool.howToUse && (
            <div className="bezel">
              <div className="bezel-in tool-panel-in">
                <h2>How to use this tool</h2>
                <p className="tool-guide-text">{tool.howToUse}</p>
              </div>
            </div>
          )}
          {tool.example && (
            <div className="bezel">
              <div className="bezel-in tool-panel-in">
                <h2>Practical example</h2>
                <p className="tool-guide-text">{tool.example}</p>
              </div>
            </div>
          )}
        </div>

        {(tool.relatedService || tool.relatedArticle) && (
          <div className="tool-related-links">
            {tool.relatedService && (
              <a href={`/${tool.relatedService.slug}`} className="link-accent">
                {tool.relatedService.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {tool.relatedArticle && (
              <a href={`/blog/${tool.relatedArticle.slug}`} className="link-accent">
                {tool.relatedArticle.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        <Reveal className="bezel tool-cta-box" delay={0.05}>
          <div className="bezel-in tool-cta-in">
            <div>
              <h2>Need help implementing this in your team?</h2>
              <p>
                I work with engineering teams on test automation, AI/LLM evaluation, API security,
                and release quality.
              </p>
            </div>
            <a href="/#contact" className="btn btn-primary">
              {tool.ctaLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <nav className="tool-other" aria-label="More free tools">
          {toolsData
            .filter((t) => t.slug !== tool.slug)
            .map((t) => (
              <a key={t.slug} href={`/tools/${t.slug}`} className="link-accent">
                {t.shortTitle}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
        </nav>
      </div>
    </article>
  );
};

export default ToolPage;
