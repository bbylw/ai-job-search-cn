import { ArrowRight } from "@phosphor-icons/react";
import { quickStart } from "../content/site";
import { CodeBlock } from "./CodeBlock";
import { Reveal } from "./Reveal";

/**
 * 快速开始：命令驱动的阶梯。
 * 左侧标记是真正要敲的命令，不是装饰性的序号。
 */
export function QuickStart() {
  return (
    <section className="section quick-start" id="quick-start">
      <div className="container quick-start-grid">
        <Reveal className="quick-start-intro">
          <h2>{quickStart.title}</h2>
          <p>{quickStart.lead}</p>
          <a className="link-arrow" href={quickStart.moreHref}>
            {quickStart.moreLabel}
            <ArrowRight size={14} weight="bold" />
          </a>
        </Reveal>

        <ol className="ladder">
          {quickStart.steps.map((step, index) => (
            <Reveal key={step.title} className="ladder-step" delay={index * 80}>
              <div className="ladder-marker">
                <span className="ladder-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="ladder-command">{step.codeLabel ?? "shell"}</span>
              </div>
              <div className="ladder-body">
                <h3 className="ladder-title">{step.title}</h3>
                <p className="ladder-text">{step.body}</p>
                {step.code ? <CodeBlock code={step.code} label={step.codeLabel ?? "bash"} /> : null}
                {step.note ? <p className="ladder-note">{step.note}</p> : null}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
