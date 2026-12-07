import { ArrowUpRight, Wrench } from "lucide-react";
import Chapter, { SecTitle } from "./Chapter";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { toolsData } from "../data/toolsData";
import "./ToolsPreview.css";

const ToolsPreview = () => (
  <Chapter id="tools" labelledBy="tools-title">
    <Reveal className="sec-head has-aside">
      <SecTitle id="tools-title" lead="Free QA &amp; AI" tail="testing tools." />
      <p className="sec-aside">
        Practical, browser-based calculators and checklists built for QA engineers, AI teams, and
        developers.
      </p>
    </Reveal>

    <RevealGroup as="ul" className="tools-preview-grid">
      {toolsData.map((tool) => (
        <RevealItem as="li" key={tool.slug} className="bezel tool-preview-card">
          <a className="bezel-in tool-preview-in" href={`/tools/${tool.slug}`}>
            <p className="tool-preview-cat">
              <Wrench size={14} strokeWidth={1.8} aria-hidden="true" />
              {tool.category}
            </p>
            <h3 className="tool-preview-title">{tool.shortTitle}</h3>
            <p className="tool-preview-desc">{tool.description}</p>
            <span className="tool-preview-more">
              Open tool
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </a>
        </RevealItem>
      ))}
    </RevealGroup>

    <Reveal className="tools-preview-foot" delay={0.08}>
      <a href="/tools" className="btn btn-ghost">
        Explore all free QA tools
        <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
      </a>
    </Reveal>
  </Chapter>
);

export default ToolsPreview;
