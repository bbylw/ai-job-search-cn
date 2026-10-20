import { ArrowRight } from "@phosphor-icons/react";
import { differentiators } from "../content/site";
import { Reveal } from "./Reveal";

/**
 * 差异点：三格材质完全不同的 bento。
 * 左上是编译后的 PDF 版式样张，右上是解析器读到的文本层，下方是裁剪评分表。
 * 三个格子不是同一张卡换三次文案。
 */

/**
 * PDF 版式样张：真实排版的两页迷你简历。
 * 用真的字、真的行、真的分页位置，展示「职位标题被挤到下一页」长什么样。
 * 姓名与邮箱是模板里的占位符，模板本身就是这个形状。
 */
function PdfProof() {
  return (
    <div className="bento-visual bento-visual-pdf">
      <div className="pdf-specimen" aria-hidden="true">
        <div className="pdf-page">
          <p className="pdf-name">你的名字</p>
          <p className="pdf-contact">name@example.com · 哥本哈根</p>
          <p className="pdf-label">工作经历</p>
          <p className="pdf-role">地球物理学家</p>
          <p className="pdf-meta">Nordic Geoscience · 2021–2025</p>
          <p className="pdf-line">海上风电选址的地震反演。</p>
          <p className="pdf-line">主导 3 个近海测区的数据处理。</p>
          <span className="pdf-break">
            <span className="pdf-break-label">第 2 页</span>
          </span>
        </div>
        <div className="pdf-page">
          <p className="pdf-role is-orphan">AI 工程师</p>
          <p className="pdf-meta">Aurora Energy · 2026</p>
        </div>
      </div>
      <p className="bento-caption">职位标题被挤到了第 2 页，修复后重新排版</p>
    </div>
  );
}

/** ATS 文本层：解析器真正读到的那几行。 */
function AtsTextLayer() {
  return (
    <div className="bento-visual bento-visual-ats">
      <p className="ats-line is-bad">
        <span className="ats-text">mads@example.com</span>
        <span className="ats-flag">邮箱变成图标字形</span>
      </p>
      <p className="ats-line">
        <span className="ats-text">Senior AI Engineer</span>
      </p>
      <p className="ats-line">
        <span className="ats-text">Python / scikit-learn / MLOps</span>
      </p>
      <p className="ats-line is-total">
        <span className="ats-text">关键词覆盖 14 / 19</span>
      </p>
      <span className="ats-scan" aria-hidden="true" />
    </div>
  );
}

/**
 * 裁剪评分：每条候选要点一个分数。
 * 最低分那条被标成「先删这条」，这就是相关性加权裁剪做的事。
 */
const trimRows = [
  { text: "海上风电选址的地震反演", score: 92 },
  { text: "Python 客户流失预测流水线", score: 78 },
  { text: "2019 年的 Excel 报表", score: 31, cut: true },
];

function TrimScore() {
  return (
    <div className="bento-visual bento-visual-trim">
      <div className="trim-head">
        <span>候选要点</span>
        <span>得分</span>
      </div>
      {trimRows.map((row) => (
        <div key={row.text} className={row.cut ? "trim-row is-cut" : "trim-row"}>
          <span className="trim-text">{row.text}</span>
          <span className="trim-score">{row.score}</span>
          <span className="trim-bar" aria-hidden="true">
            <span className="trim-bar-fill" style={{ width: `${row.score}%` }} />
          </span>
          {row.cut ? <span className="trim-flag">先删这条</span> : null}
        </div>
      ))}
    </div>
  );
}

export function Differentiators() {
  return (
    <section className="section differentiators" id="differences">
      <div className="container">
        <Reveal className="differentiators-head">
          <h2>{differentiators.title}</h2>
          <p>{differentiators.lead}</p>
        </Reveal>

        <div className="bento">
          {differentiators.items.map((item, index) => (
            <Reveal
              key={item.title}
              className={`bento-cell bento-${item.variant}`}
              delay={index * 90}
            >
              {item.variant === "pdf" ? <PdfProof /> : null}
              {item.variant === "ats" ? <AtsTextLayer /> : null}
              {item.variant === "trim" ? <TrimScore /> : null}

              <div className="bento-text">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <a className="link-arrow differentiators-more" href={differentiators.moreHref}>
            {differentiators.moreLabel}
            <ArrowRight size={14} weight="bold" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
