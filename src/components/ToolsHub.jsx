import { useEffect } from "react";
import { ArrowUpRight, Wrench } from "lucide-react";
import { toolsData } from "../data/toolsData";
import { applyPageSeo, buildToolsIndexJsonLd } from "../utils/seo";
import { Reveal } from "./Reveal";
import "./Tools.css";

const ToolsHub = () => {
  useEffect(() => {
    applyPageSeo({
      title: "Free QA & AI Testing Tools | Ihtisham Khattak",
      description:
        "Free interactive calculators and checklist generators for QA coverage, AI/LLM testing, and API & OWASP security testing.",
      path: "/tools",
      jsonLd: buildToolsIndexJsonLd(toolsData),
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="tools-page">
      <section className="tools-hero" aria-labelledby="tools-hub-title">
        <div className="container">
          <Reveal>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Free Tools</span>
            </nav>
            <p className="pill tools-pill">
              <span className="pill-dot" aria-hidden="true" />
              Free QA &amp; AI Testing Utilities
            </p>
            <h1 id="tools-hub-title" className="tools-title">
              Practical tools from the <span className="tail">test bench.</span>
            </h1>
            <p className="tools-lead lead">
              Browser-based calculators and checklists for test coverage, LLM/RAG evaluation, and
              API security. No sign-up required—export directly to Markdown or JSON.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="tools-list" aria-label="Available tools">
        <div className="container">
          <div className="tools-hub-grid">
            {toolsData.map((tool, index) => (
              <Reveal key={tool.slug} delay={index * 0.05} className="bezel tool-hub-card">
                <a className="bezel-in tool-hub-in" href={`/tools/${tool.slug}`}>
                  <p className="tool-hub-cat">
                    <Wrench size={14} strokeWidth={1.8} aria-hidden="true" />
                    {tool.category}
                  </p>
                  <h2 className="tool-hub-title">{tool.title}</h2>
                  <p className="tool-hub-desc">{tool.description}</p>
                  <p className="tool-hub-audience">For: {tool.targetAudience}</p>
                  <span className="tool-hub-more">
                    Launch tool
                    <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ToolsHub;
