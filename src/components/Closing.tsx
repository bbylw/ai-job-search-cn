import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { closing } from "../content/site";
import { Reveal } from "./Reveal";

/**
 * 收尾段。
 * 左边是唯一一组行动，右边是文档目录。不居中，不对称。
 * 刻意只留一个按钮：文档的入口就是右边那份目录，
 * 再摆一个「完整文档」就是同一个意图说两遍。
 */
export function Closing() {
  return (
    <section className="closing" id="docs">
      <div className="container closing-grid">
        <Reveal className="closing-copy">
          <h2>{closing.title}</h2>
          <p>{closing.body}</p>
          <div className="closing-actions">
            <a
              className="btn btn-primary"
              href={closing.primary.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              <GithubLogo size={17} weight="fill" />
              {closing.primary.label}
              <ArrowUpRight size={16} weight="bold" />
            </a>
          </div>
        </Reveal>

        <Reveal className="closing-index" delay={90}>
          <p className="closing-index-title">{closing.indexTitle}</p>
          <ul>
            {closing.index.map((row) => (
              <li key={row.label}>
                <a href={row.href}>
                  <span className="closing-index-label">{row.label}</span>
                  <span className="closing-index-desc">{row.desc}</span>
                  <ArrowUpRight size={15} weight="bold" className="closing-index-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
