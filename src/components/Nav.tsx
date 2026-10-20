import { useEffect, useRef, useState } from "react";
import { GithubLogo, List, Moon, Sun, X } from "@phosphor-icons/react";
import { REPO_URL, navLinks } from "../content/site";
import { useTheme } from "../hooks/useTheme";
import { supportsIntersectionObserver } from "../utils/env";

/** 页内锚点。指向独立页面的链接不参与滚动高亮。 */
const anchorIds = navLinks
  .filter((link) => link.href.startsWith("#"))
  .map((link) => link.href.slice(1));

export function Nav() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // 页面滚动后给导航加一条分隔线。
  // 用 IntersectionObserver 观察文档顶部的一个哨兵元素，
  // 而不是监听 scroll 事件：后者每帧都要执行回调。
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !supportsIntersectionObserver()) return;

    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // 展开的菜单必须能被关掉：Esc 关闭并把焦点还给开关，点菜单以外也关闭。
  // 否则键盘用户会被困在一个只能靠再按一次按钮才能退出的面板里。
  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (menuRef.current?.contains(target) || toggleRef.current?.contains(target)) return;
      setMenuOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  // 当前所在章节高亮。只有穿过视口中线的那一节算作当前节。
  useEffect(() => {
    if (!supportsIntersectionObserver()) return;

    const targets = anchorIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    if (targets.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const next = targets.find((target) => visible.has(target.id));
        setActiveId(next ? next.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} className="nav-sentinel" aria-hidden="true" />

      <header className="nav" data-scrolled={scrolled ? "true" : "false"}>
        <div className="container nav-inner">
          <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark" aria-hidden="true">
              /apply
            </span>
            <span className="brand-name">AI 求职系统</span>
          </a>

          <nav className="nav-links" aria-label="主导航">
            {navLinks.map((link) => {
              const id = link.href.startsWith("#") ? link.href.slice(1) : null;
              const isActive = id !== null && id === activeId;
              return (
                <a
                  key={link.href}
                  className="nav-link"
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  data-active={isActive ? "true" : "false"}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggle}
              aria-label={theme === "dark" ? "切换到明亮主题" : "切换到深色主题"}
              title={theme === "dark" ? "切换到明亮主题" : "切换到深色主题"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* 仓库入口只留图标：同一个「去仓库」的意图，导航里不该再出现一次文字按钮 */}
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
              ref={toggleRef}
              type="button"
              className="icon-btn nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <List size={20} />}
            </button>
          </div>
        </div>

        <div className="nav-mobile" id="mobile-menu" ref={menuRef} hidden={!menuOpen}>
          <nav className="container" aria-label="移动端导航">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="nav-mobile-link"
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
