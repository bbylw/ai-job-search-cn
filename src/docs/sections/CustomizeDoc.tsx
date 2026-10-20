import { useState } from "react";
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

  return (
    <section className="doc-section" id="customize">
      <h2 className="doc-h2">自定义</h2>
      <p className="doc-lead">
        档案、搜索条件、模板、招聘网站、评估标准，都可以按你的市场与目标重写。
      </p>

      <div className="doc-tabs" role="tablist" aria-label="自定义方式">
        {customizeTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`doc-tab-${tab.id}`}
            aria-selected={tab.id === activeId}
            aria-controls={`doc-panel-${tab.id}`}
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
