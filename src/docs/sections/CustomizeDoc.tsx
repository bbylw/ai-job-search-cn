import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { customizeTabs } from "../../content/docs";
import type { CustomizeTab } from "../../content/docs";
import { CodeBlock } from "../../components/CodeBlock";

function TabPanel({ tab }: { tab: CustomizeTab }) {
  return (
    <>
      <h3 className="doc-h4">{tab.title}</h3>

      {tab.lead ? <p className="doc-p">{tab.lead}</p> : null}

      {tab.files ? (
        <ul className="doc-files">
          {tab.files.map(([file, desc]) => (
            <li key={file}>
              <code>{file}</code>
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {tab.points ? (
        <ul className="doc-points">
          {tab.points.map((point) => (
            <li key={point.title}>
              <strong>{point.title}</strong>
              <span>{point.body}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {tab.code ? <CodeBlock code={tab.code} label="bash" /> : null}

      {tab.body ? <p className="doc-p">{tab.body}</p> : null}

      {tab.note ? <p className="doc-note">{tab.note}</p> : null}
    </>
  );
}

export function CustomizeDoc() {
  const [activeId, setActiveId] = useState<string>(customizeTabs[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  /**
   * tablist 的键盘契约：左右方向键在标签间移动，Home / End 跳到首尾。
   * 只有鼠标能切换的 tablist 对键盘用户等于不存在。
   */
  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const count = customizeTabs.length;
    const current = customizeTabs.findIndex((tab) => tab.id === activeId);
    let next = -1;

    if (event.key === "ArrowRight") next = (current + 1) % count;
    else if (event.key === "ArrowLeft") next = (current - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;

    if (next < 0) return;
    event.preventDefault();
    setActiveId(customizeTabs[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="doc-section" id="customize">
      <h2 className="doc-h2">自定义</h2>
      <p className="doc-lead">
        档案、搜索条件、模板、招聘网站、评估标准，都可以按你的市场与目标重写。
      </p>

      <div className="doc-tabs" role="tablist" aria-label="自定义方式" onKeyDown={onTabKeyDown}>
        {customizeTabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`doc-tab-${tab.id}`}
            aria-selected={tab.id === activeId}
            aria-controls={`doc-panel-${tab.id}`}
            /* 漫游 tabindex：整组只占一个 Tab 停靠点，进组后用方向键移动 */
            tabIndex={tab.id === activeId ? 0 : -1}
            className="doc-tab"
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {customizeTabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`doc-panel-${tab.id}`}
          aria-labelledby={`doc-tab-${tab.id}`}
          className="doc-tab-panel"
          hidden={tab.id !== activeId}
        >
          <TabPanel tab={tab} />
        </div>
      ))}
    </section>
  );
}
