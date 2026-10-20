import { requirements } from "../content/site";
import { Reveal } from "./Reveal";

/**
 * 前置要求：顶部标题行 + 卡片网格。
 *
 * 刻意不用逐行发丝线的规格表，那套版式在整站已经出现过一次；
 * 也刻意不用侧边栏 + 粘性标题，那套版式是快速开始那一段的。
 */
export function Requirements() {
  const required = requirements.items.filter((item) => item.tag === "必需").length;
  const optional = requirements.items.length - required;

  return (
    <section className="section requirements" id="requirements">
      <div className="container">
        <div className="requirements-head">
          <Reveal className="requirements-title">
            <h2>{requirements.title}</h2>
          </Reveal>

          <Reveal className="requirements-lead" delay={70}>
            <p className="requirements-count">
              {required} 项必需 · {optional} 项可选
            </p>
            <p>{requirements.lead}</p>
          </Reveal>
        </div>

        <div className="spec-grid">
          {requirements.items.map((item, index) => (
            <Reveal
              key={item.name}
              className={item.wide ? "spec-card spec-card-wide" : "spec-card"}
              delay={index * 60}
            >
              <span className={item.tag === "可选" ? "spec-tag is-optional" : "spec-tag"}>
                {item.tag}
              </span>
              <h3 className="spec-name">{item.name}</h3>
              <p className="spec-body">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
