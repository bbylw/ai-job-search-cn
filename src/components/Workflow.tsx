import { workflow } from "../content/site";
import { Reveal } from "./Reveal";

/**
 * 工作流：横向阶段轨。
 * 三段用竖向发丝线分隔，序号与命令在每段顶端，替代原来的圆点轨。
 *
 * 标题右侧是仓库的吉祥物。首屏右侧留给那段真实的会话记录，
 * 这里放一个角色，让这一段不至于又变成一块纯文字。
 */
export function Workflow() {
  return (
    <section className="section workflow" id="workflow">
      <div className="container">
        <div className="workflow-intro-row">
          <Reveal className="workflow-intro">
            <h2>{workflow.title}</h2>
            <p className="workflow-lead">{workflow.lead}</p>
          </Reveal>

          <Reveal className="workflow-mascot" delay={80}>
            <figure className="mascot-plate">
              <img
                src={workflow.mascot.image}
                alt=""
                aria-hidden="true"
                width={560}
                height={560}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <p className="mascot-caption">{workflow.mascot.caption}</p>
          </Reveal>
        </div>

        <ol className="workflow-track">
          {workflow.stages.map((stage, index) => (
            <Reveal key={stage.command} className="stage" delay={index * 90}>
              <div className="stage-head">
                <span className="stage-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="cmd">{stage.command}</span>
              </div>

              <h3 className="stage-title">{stage.title}</h3>
              <ul className="stage-flow">
                {stage.flow.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120}>
          <div className="workflow-notes">
            <p>{workflow.body}</p>
            <p className="workflow-footnote">{workflow.footnote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
