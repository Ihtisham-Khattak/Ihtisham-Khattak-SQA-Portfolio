import Chapter, { SecTitle } from "./Chapter";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { SkillIcon } from "./SkillIcon";
import "./Skills.css";

const GROUP_ICON = {
  "testing-ai": "brain",
  "automation-api": "automation",
  "ai-dev": "sparkles",
  cicd: "workflow",
  "project-management": "kanban",
  methodologies: "agile",
};

const Skills = ({ data }) => {
  const words = data.title.split(" ");
  const tail = words.pop();
  const lead = words.join(" ");
  return (
    <Chapter id="skills" labelledBy="skills-title">
      <Reveal className="sec-head has-aside">
        <SecTitle id="skills-title" lead={lead} tail={tail} />
        <p className="sec-aside">
          Grouped by discipline across manual QA, test automation, AI evaluation, API security,
          and delivery.
        </p>
      </Reveal>

      <RevealGroup className="skill-grid">
        {data.groups.map((group) => (
          <RevealItem
            as="section"
            key={group.id}
            className={`bezel skill-card ${group.size ? `is-${group.size}` : ""}`}
            aria-labelledby={`g-${group.id}`}
          >
            <div className="bezel-in">
              <header className="skill-head">
                <span className="icon-tile">
                  <SkillIcon name={GROUP_ICON[group.id] || "target"} size={19} />
                </span>
                <h3 id={`g-${group.id}`}>{group.title}</h3>
                <span className="skill-count" aria-hidden="true">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </header>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item.label} className="skill-row">
                    <SkillIcon name={item.icon} size={17} />
                    <span className="skill-name">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Chapter>
  );
};

export default Skills;
