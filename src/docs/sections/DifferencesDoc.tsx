import { differentiators } from "../../content/docs";

export function DifferencesDoc() {
  return (
    <section className="doc-section" id="differences">
      <h2 className="doc-h2">{differentiators.title}</h2>
      <p className="doc-lead">{differentiators.lead}</p>

      <div className="doc-diff-list">
        {differentiators.items.map((item, index) => (
          <article key={item.title} className="doc-diff">
            <span className="doc-diff-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="doc-h4">{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
