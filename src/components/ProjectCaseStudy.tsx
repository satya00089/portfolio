import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { CaseStudy } from "../types/portfolio";

export function ProjectCaseStudy({ study }: { study: CaseStudy }) {
  const [active, setActive] = useState(0);
  const architecture = study.architecture;
  const step = architecture?.steps[active];
  return (
    <section className="project-case" aria-labelledby="project-case-heading">
      <p className="project-case__kicker">Behind the build</p>
      <h3 id="project-case-heading">From problem to product.</h3>
      <div className="project-case__brief">
        <div><h4>The challenge</h4><p>{study.problem}</p></div>
        <div><h4>My role</h4><p>{study.role}</p></div>
      </div>
      {architecture && step && (
        <section className="project-case__architecture" aria-labelledby="architecture-heading">
          <div className="project-case__arch-heading">
            <div><p className="project-case__kicker">How it works</p><h4 id="architecture-heading">System at a glance</h4></div>
            <span>SELECT A STEP</span>
          </div>
          <ol className="project-case__steps" aria-label="Architecture flow">
            {architecture.steps.map((item, index) => (
              <li key={item.label}>
                <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
                  <span className="project-case__step-number">0{index + 1}</span>
                  <strong>{item.label}</strong>
                  <small>{item.technology}</small>
                </button>
                {index < architecture.steps.length - 1 && <span className="project-case__connector" aria-hidden="true"><ArrowRight size={16} className="project-case__arrow-right" /><ArrowDown size={16} className="project-case__arrow-down" /></span>}
              </li>
            ))}
          </ol>
          <div className="project-case__step-detail" aria-live="polite"><strong>{step.label}</strong><p>{step.detail}</p></div>
          <p className="project-case__note">{architecture.caption}</p>
        </section>
      )}
      <div className="project-case__decisions">
        <h4>Design decisions</h4>
        <ol>{study.decisions.map((decision, index) => <li key={decision.title}><span aria-hidden="true">0{index + 1}</span><div><strong>{decision.title}</strong><p>{decision.detail}</p></div></li>)}</ol>
      </div>
      <div className="project-case__outcome"><h4>What it delivers</h4><p>{study.outcome}</p></div>
    </section>
  );
}
