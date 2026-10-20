import { ArrowUpRight } from "@phosphor-icons/react";
import { story } from "../content/site";
import { Reveal } from "./Reveal";

export function Story() {
  return (
    <section className="section story" id="story">
      <div className="container story-grid">
        <div className="story-narrative">
          <Reveal>
            <h2 className="story-title">{story.title}</h2>
          </Reveal>

          {story.paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={index * 70}>
              <p className="story-p">{paragraph}</p>
            </Reveal>
          ))}

          <Reveal delay={230}>
            <p className="story-footnote">{story.footnote}</p>
            <div className="story-links">
              <a
                className="link-arrow"
                href={story.linkedin.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {story.linkedin.label}
                <ArrowUpRight size={14} weight="bold" />
              </a>
              <a
                className="link-arrow"
                href={story.koFi.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {story.koFi.label}
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          </Reveal>
        </div>

        <aside className="story-stats" aria-label="求职漏斗数据">
          {story.stats.map((stat, index) => (
            <Reveal key={stat.label} className="stat" delay={index * 80}>
              <div className="stat-value">
                {stat.value}
                {stat.unit ? <span className="stat-unit">{stat.unit}</span> : null}
              </div>
              <div className="stat-label">{stat.label}</div>
            </Reveal>
          ))}
        </aside>
      </div>
    </section>
  );
}
