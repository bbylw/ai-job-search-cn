import { commandGroups, commandsLead } from "../../content/docs";

/**
 * 命令参考。
 *
 * 十二条命令排成一条长清单没有人会读完，所以按用途分成四组：
 * 走完一份申请、找准方向、接上已有工具、改造框架本身。
 */
export function CommandsDoc() {
  return (
    <section className="doc-section" id="commands">
      <h2 className="doc-h2">命令参考</h2>
      <p className="doc-lead">{commandsLead}</p>

      <div className="doc-command-groups">
        {commandGroups.map((group) => (
          <section
            key={group.id}
            className="doc-command-group"
            aria-labelledby={`doc-group-${group.id}`}
          >
            <div className="doc-command-group-head">
              <h3 className="doc-h3" id={`doc-group-${group.id}`}>
                {group.title}
              </h3>
              <p>{group.lead}</p>
            </div>

            <dl className="doc-commands">
              {group.commands.map((command) => (
                <div key={command.name} className="doc-command">
                  <dt>
                    <code className="cmd">{command.name}</code>
                    <span className="doc-command-summary">{command.summary}</span>
                  </dt>
                  <dd>{command.detail}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  );
}
