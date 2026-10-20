import { useEffect, useRef, useState } from "react";
import { ArrowLeft, GithubLogo, Moon, Sun } from "@phosphor-icons/react";
import { REPO_URL } from "../content/site";
import { toc } from "../content/docs";
import { useTheme } from "../hooks/useTheme";
import { supportsIntersectionObserver } from "../utils/env";

import { Overview } from "./sections/Overview";
import { QuickStartDoc } from "./sections/QuickStartDoc";
import { RequirementsDoc } from "./sections/RequirementsDoc";
import { CommandsDoc } from "./sections/CommandsDoc";
import { ApplyDoc } from "./sections/ApplyDoc";
import { DifferencesDoc } from "./sections/DifferencesDoc";
import { CustomizeDoc } from "./sections/CustomizeDoc";
import { FileTreeDoc } from "./sections/FileTreeDoc";
import { TipsDoc } from "./sections/TipsDoc";

const SECTION_COMPONENTS: Record<string, () => React.JSX.Element> = {
  overview: Overview,
  "quick-start": QuickStartDoc,
  requirements: RequirementsDoc,
  commands: CommandsDoc,
  "how-apply-works": ApplyDoc,
  differences: DifferencesDoc,
  customize: CustomizeDoc,
  "file-tree": FileTreeDoc,
  tips: TipsDoc,
};

export default function DocsApp() {
  const { theme, toggle } = useTheme();
  const [activeId, setActiveId] = useState(toc[0].id);
  const [navOpen, setNavOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const navToggleRef = useRef<HTMLButtonElement>(null);

  // 窄屏下目录是一块覆盖正文的面板：Esc 与点外部都要能关掉它。
  useEffect(() => {
    if (!navOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setNavOpen(false);
      navToggleRef.current?.focus();
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (sidebarRef.current?.contains(target) || navToggleRef.current?.contains(target)) return;
      setNavOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [navOpen]);

  // 滚动监听：把当前视口内的章节同步到侧边栏高亮。
  useEffect(() => {
    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0 || !supportsIntersectionObserver()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -62% 0px", threshold: 0 },
    );

    for (const heading of headings) {
      observer.observe(heading);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#docs-main">
        跳到正文
      </a>

      <header className="docs-topbar">
        <div className="docs-topbar-inner">
          <a className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              /apply
            </span>
            <span className="brand-name">AI 求职系统</span>
          </a>

          <span className="docs-topbar-sep" aria-hidden="true">
            /
          </span>
          <span className="docs-topbar-title">文档</span>

          <div className="docs-topbar-actions">
            <a className="icon-btn" href="/" aria-label="回到介绍页" title="回到介绍页">
              <ArrowLeft size={18} />
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={toggle}
              aria-label={theme === "dark" ? "切换到明亮主题" : "切换到深色主题"}
              title={theme === "dark" ? "切换到明亮主题" : "切换到深色主题"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              className="icon-btn"
              href={REPO_URL}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub 仓库"
              title="GitHub 仓库"
            >
              <GithubLogo size={18} />
            </a>
            <button
              ref={navToggleRef}
              type="button"
              className="icon-btn docs-nav-toggle"
              aria-expanded={navOpen}
              aria-controls="docs-toc"
              aria-label={navOpen ? "关闭目录" : "打开目录"}
              onClick={() => setNavOpen((open) => !open)}
            >
              <span className="docs-nav-toggle-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="docs-shell">
        <nav
          ref={sidebarRef}
          className="docs-sidebar"
          id="docs-toc"
          aria-label="文档目录"
          data-open={navOpen ? "true" : "false"}
        >
          <div className="docs-sidebar-inner">
            <p className="docs-sidebar-label">目录</p>
            <ul>
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    className={item.id === activeId ? "docs-toc-link is-active" : "docs-toc-link"}
                    href={`#${item.id}`}
                    aria-current={item.id === activeId ? "location" : undefined}
                    onClick={() => setNavOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a className="docs-sidebar-cta" href="/">
              <ArrowLeft size={14} weight="bold" />
              回到介绍页
            </a>
          </div>
        </nav>

        <main className="docs-main" id="docs-main">
          <div className="docs-content">
            {toc.map((item) => {
              const Component = SECTION_COMPONENTS[item.id];
              if (!Component) return null;
              return <Component key={item.id} />;
            })}

            {/* 页面结尾：正文后面直接断掉会显得没写完。 */}
            <footer className="docs-footer">
              <p>本页内容与仓库根目录的 README.md 保持同步。</p>
              <div className="docs-footer-links">
                <a href={REPO_URL} target="_blank" rel="noreferrer noopener">
                  GitHub 仓库
                </a>
                <a href="/">介绍页</a>
                <span>MIT 协议</span>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </>
  );
}
