import { SkillIcon } from "./SkillIcon";
import "./BugHunt.css";

const EXAMPLES = [
  "e.g. Risk-ranked edge cases before coding starts",
  "e.g. Regression & state checks on every commit",
  "e.g. Grounding, context & prompt edge cases",
];

export default function BugHunt({ values }) {
  return (
    <ul className="principles-row">
      {values.map((value, index) => (
        <li key={value.title} className="bezel principle-card">
          <div className="bezel-in principle-card-in">
            <div className="principle-top">
              <span className="icon-tile">
                <SkillIcon name={value.icon} size={20} />
              </span>
              <span className="label-caps principle-no" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="principle-title">{value.title}</h3>
            <p className="principle-text">{value.text}</p>
            <p className="principle-example">{EXAMPLES[index] || ""}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
