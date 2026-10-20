import { fileTree } from "../../content/docs";

export function FileTreeDoc() {
  const lines = fileTree.split("\n");

  return (
    <section className="doc-section" id="file-tree">
      <h2 className="doc-h2">文件结构</h2>
      <p className="doc-lead">
        规则、命令、技能与个人数据各归其位。框架本身（.claude/、tools/）与你自己的档案（documents/、
        CLAUDE.md）可以分开演进。
      </p>

      <div className="doc-tree">
        <pre>
          {lines.map((line, index) => {
            const hashIndex = line.indexOf(" # ");
            if (hashIndex === -1) {
              return <span key={index}>{line + "\n"}</span>;
            }
            return (
              <span key={index}>
                {line.slice(0, hashIndex)}
                <span className="c">{line.slice(hashIndex)}</span>
                {"\n"}
              </span>
            );
          })}
        </pre>
      </div>
    </section>
  );
}
