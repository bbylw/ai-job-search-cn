import { quickStart } from "../../content/docs";
import { CodeBlock } from "../../components/CodeBlock";

export function QuickStartDoc() {
  return (
    <section className="doc-section" id="quick-start">
      <h2 className="doc-h2">快速开始</h2>
      <p className="doc-lead">五步，从克隆仓库到发出第一份定制申请。</p>

      <ol className="doc-steps">
        {quickStart.map((step, index) => (
          <li key={step.title} className="doc-step">
            <div className="doc-step-head">
              <span className="doc-step-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="doc-h3">{step.title}</h3>
            </div>
            <p className="doc-p">{step.body}</p>
            {step.code ? <CodeBlock code={step.code} label={step.codeLang ?? "bash"} /> : null}
            {step.note ? <p className="doc-note">{step.note}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
