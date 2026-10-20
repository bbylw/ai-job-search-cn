import { overview, quickStartDemo } from "../../content/docs";

export function Overview() {
  return (
    <section className="doc-section" id="overview">
      <h1 className="doc-h1">{overview.title}</h1>
      <p className="doc-lead">{overview.lead}</p>
      <p className="doc-p">{overview.body}</p>

      <div className="doc-callout">
        <p className="doc-callout-label">顺带一提</p>
        <p>{overview.footnote}</p>
      </div>

      <div className="doc-callout doc-callout-accent">
        <p className="doc-callout-label">
          <a href={quickStartDemo.href} target="_blank" rel="noreferrer noopener">
            {quickStartDemo.label}
          </a>
        </p>
        <p>{quickStartDemo.linkLabel}</p>
        <p className="doc-note">{quickStartDemo.note}</p>
      </div>
    </section>
  );
}
