import { requirements } from "../../content/docs";

export function RequirementsDoc() {
  return (
    <section className="doc-section" id="requirements">
      <h2 className="doc-h2">前置要求</h2>
      <p className="doc-lead">四项必需，一项可选。装齐之后就可以开始配置你的档案。</p>

      <div className="doc-spec-grid">
        {requirements.map((item) => (
          <article key={item.name} className="doc-spec-card">
            <span className={item.tag === "可选" ? "doc-spec-tag is-optional" : "doc-spec-tag"}>
              {item.tag}
            </span>
            <h3 className="doc-spec-name">{item.name}</h3>
            <p className="doc-spec-desc">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
