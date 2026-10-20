import { applySteps } from "../../content/docs";

export function ApplyDoc() {
  return (
    <section className="doc-section" id="how-apply-works">
      <h2 className="doc-h2">/apply 工作原理</h2>
      <p className="doc-lead">
        /apply 运行一套「起草到审阅」的工作流，并强制进行 PDF
        编译。八个步骤，每一步都有明确的产出与检查点。
      </p>

      <ol className="doc-flow">
        {applySteps.map((step, index) => (
          <li key={step.title} className="doc-flow-item">
            <div className="doc-flow-marker" aria-hidden="true">
              {index + 1}
            </div>
            <div className="doc-flow-body">
              <h3 className="doc-h4">{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
