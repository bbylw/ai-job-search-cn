import { tips } from "../../content/docs";

export function TipsDoc() {
  return (
    <section className="doc-section" id="tips">
      <h2 className="doc-h2">{tips.title}</h2>

      <div className="doc-block">
        <h3 className="doc-h3">{tips.depthTitle}</h3>
        <p className="doc-lead">{tips.depthLead}</p>

        <div className="doc-cards">
          {tips.depthItems.map((item) => (
            <article key={item.title} className="doc-card">
              <h4 className="doc-h4">{item.title}</h4>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="doc-block">
        <h3 className="doc-h3">{tips.pathTitle}</h3>
        <p className="doc-lead">{tips.pathLead}</p>

        <div className="doc-cards doc-cards-2">
          {tips.pathItems.map((item) => (
            <article key={item.title} className="doc-card">
              <h4 className="doc-h4">{item.title}</h4>
              <p>{item.body}</p>
            </article>
          ))}
        </div>

        <p className="doc-note doc-note-block">{tips.pathNote}</p>
      </div>
    </section>
  );
}
