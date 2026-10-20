import { ArrowDown, ArrowUpRight, Sparkle } from "@phosphor-icons/react";
import { hero, heroSession } from "../content/site";

/**
 * 首屏：非对称分栏。
 * 文字预算上限为 4 段（眉标、标题、导语、按钮），事实条移到了首屏之外的下一段。
 *
 * 右侧两件视觉元素，都不是氛围图：
 * 上半是这套工作流的真实产物（桌上摊开的简历），下半是一段真实的会话记录。
 */
export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span
            className="eyebrow enter"
            style={{ "--enter-delay": "40ms" } as React.CSSProperties}
          >
            <Sparkle size={13} weight="fill" />
            {hero.eyebrow}
          </span>

          <h1
            className="hero-title enter"
            style={{ "--enter-delay": "110ms" } as React.CSSProperties}
          >
            {hero.titleLines.map((line) => (
              <span className="hero-title-line" key={line}>
                {line}
              </span>
            ))}
          </h1>

          <p
            className="hero-lead enter"
            style={{ "--enter-delay": "190ms" } as React.CSSProperties}
          >
            {hero.lead}
          </p>

          <div
            className="hero-cta enter"
            style={{ "--enter-delay": "270ms" } as React.CSSProperties}
          >
            <a
              className="btn btn-primary"
              href={hero.primaryCta.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              {hero.primaryCta.label}
              <ArrowUpRight size={16} weight="bold" />
            </a>
            <a className="btn btn-ghost" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
              <ArrowDown size={16} weight="bold" />
            </a>
          </div>
        </div>

        <figure
          className="hero-visual enter-grow"
          style={{ "--enter-delay": "200ms" } as React.CSSProperties}
        >
          <div className="hero-shot">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              width={1200}
              height={900}
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="session">
            <div className="session-head">
              <span className="session-label">claude</span>
              <span className="session-title">{heroSession.title}</span>
            </div>
            <pre className="session-body">
              {heroSession.lines.map((line, index) => {
                if (line.kind === "gap") return <span key={index}>{"\n"}</span>;
                return (
                  <span key={index} className={`session-line is-${line.kind}`}>
                    {line.kind === "cmd" ? "$ " : "· "}
                    {line.text}
                    {"\n"}
                  </span>
                );
              })}
            </pre>
          </div>
        </figure>
      </div>
    </section>
  );
}
