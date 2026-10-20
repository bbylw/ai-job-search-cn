import { describe, expect, it } from "vite-plus/test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DocsApp from "./DocsApp";
import { toc } from "../content/docs";

describe("文档站", () => {
  it("渲染出目录中的每一个章节", () => {
    const { container } = render(<DocsApp />);
    for (const item of toc) {
      expect(container.querySelector(`#${item.id}`), `缺少章节 #${item.id}`).not.toBeNull();
    }
  });

  it("侧边栏列出全部目录条目", () => {
    render(<DocsApp />);
    const nav = screen.getByRole("navigation", { name: "文档目录" });
    const links = within(nav).getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(toc.length);
    for (const item of toc) {
      expect(within(nav).getByRole("link", { name: item.label })).toHaveAttribute(
        "href",
        `#${item.id}`,
      );
    }
  });

  it("正文中包含 /apply 的八个步骤", () => {
    const { container } = render(<DocsApp />);
    const apply = container.querySelector("#how-apply-works")!;
    expect(within(apply as HTMLElement).getAllByRole("listitem")).toHaveLength(8);
  });

  it("自定义标签页切换后面板内容随之更新", async () => {
    const user = userEvent.setup();
    render(<DocsApp />);

    const tab = screen.getByRole("tab", { name: "自定义模板" });
    await user.click(tab);

    expect(tab).toHaveAttribute("aria-selected", "true");
    const panel = document.getElementById("doc-panel-template")!;
    expect(within(panel).getByRole("heading", { level: 3 })).toHaveTextContent("换成你自己的模板");
    expect(document.getElementById("doc-panel-manual")).toHaveAttribute("hidden");
  });

  it("标签页能用方向键切换，整组只占一个 Tab 停靠点", async () => {
    const user = userEvent.setup();
    render(<DocsApp />);

    const first = screen.getByRole("tab", { name: "手动编辑" });
    first.focus();

    await user.keyboard("{ArrowRight}");
    const second = screen.getByRole("tab", { name: "更新搜索条件" });
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(second).toHaveFocus();
    expect(first).toHaveAttribute("tabindex", "-1");

    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "保持更新" })).toHaveAttribute("aria-selected", "true");
  });

  it("页面结尾有页脚，而不是在正文后直接断掉", () => {
    const { container } = render(<DocsApp />);
    const footer = container.querySelector(".docs-footer");
    expect(footer).not.toBeNull();
    expect(within(footer as HTMLElement).getByRole("link", { name: /介绍页/ })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("提供回到介绍页的入口", () => {
    render(<DocsApp />);
    const links = screen.getAllByRole("link", { name: /回到介绍页/ });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute("href", "/");
  });

  it("主题按钮会在深浅色之间切换", async () => {
    const user = userEvent.setup();
    render(<DocsApp />);

    const before = document.documentElement.dataset.theme;
    await user.click(screen.getByRole("button", { name: /切换到/ }));
    expect(document.documentElement.dataset.theme).not.toBe(before);
  });
});
