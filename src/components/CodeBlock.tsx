import { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

type CodeBlockProps = {
  code: string;
  /** 代码块上方的标题，可选。 */
  label?: string;
};

/** 优先用 Clipboard API；权限被拒时回退到 execCommand。 */
async function writeToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 继续尝试回退方案
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function CodeBlock({ code, label }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!(await writeToClipboard(code))) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="code-wrap">
      <div className="code-head">
        <span className="code-label">{label ?? "bash"}</span>
        <button type="button" className="code-copy" onClick={copy} aria-label="复制代码">
          {copied ? <Check size={14} weight="bold" /> : <Copy size={14} />}
          <span>{copied ? "已复制" : "复制"}</span>
        </button>
      </div>
      <pre className="code-block">
        <code>{code}</code>
      </pre>
    </div>
  );
}
