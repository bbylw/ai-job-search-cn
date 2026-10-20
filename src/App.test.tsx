import { describe, expect, it } from "vite-plus/test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("落地页", () => {
  it("渲染出全部精简后的主区块", () => {
    const { container } = render(<App />);
    expect(container.querySelectorAll("main section")).toHaveLength(8);
  });

  it("前置要求渲染为卡片网格，而不是逐行发丝线的规格表", () => {
    const { container } = render(<App />);
    const cards = container.querySelectorAll(".spec-grid .spec-card");
    expect(cards.length).toBe(5);
    expect(container.querySelector(".spec-list")).toBeNull();
  });

  it("首屏展示主标题与行动按钮", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "在你自己的机器上运行的求职系统",
    );
    expect(screen.getAllByRole("link", { name: /Fork 仓库/ }).length).toBeGreaterThan(0);
  });

  it("首屏标题按手动断行渲染，不依赖浏览器自动折行", () => {
    const { container } = render(<App />);
    const lines = container.querySelectorAll(".hero-title-line");
    expect(lines).toHaveLength(2);
    expect(
      Array.from(lines)
        .map((l) => l.textContent)
        .join(""),
    ).toBe("在你自己的机器上运行的求职系统");
  });

  it("导航锚点在页面中都能找到对应目标", () => {
    const { container } = render(<App />);
    const links = container.querySelectorAll('.nav-links a[href^="#"]');
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      const id = link.getAttribute("href")!.slice(1);
      expect(container.querySelector(`#${id}`), `缺少锚点目标 #${id}`).not.toBeNull();
    }
  });

  it("导航提供通往独立文档站的入口", () => {
    render(<App />);
    const links = screen.getAllByRole("link", { name: "文档" });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute("href", "/docs.html");
  });

  it("收尾段只留一个行动，文档目录承担文档入口", () => {
    const { container } = render(<App />);
    const closing = container.querySelector("#docs")!;
    const actions = within(closing as HTMLElement).getAllByRole("link", { name: /Fork 仓库/ });
    expect(actions).toHaveLength(1);
    expect(
      within(closing as HTMLElement).getAllByRole("link", { name: /命令参考/ })[0],
    ).toHaveAttribute("href", "/docs.html#commands");
  });

  it("影像段使用真实图片而不是渐变背景", () => {
    const { container } = render(<App />);
    const band = container.querySelector(".band")!;
    const image = band.querySelector("img")!;
    expect(image.getAttribute("src")).toMatch(/^\/media\//);
    expect(image.getAttribute("alt")).toBeTruthy();
  });

  it("移动端菜单可以展开并收起", async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    const toggle = screen.getByRole("button", { name: "打开菜单" });
    const menu = container.querySelector("#mobile-menu")!;

    expect(menu).toHaveAttribute("hidden");
    await user.click(toggle);
    expect(menu).not.toHaveAttribute("hidden");
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    await user.click(screen.getByRole("button", { name: "关闭菜单" }));
    expect(menu).toHaveAttribute("hidden");
  });

  it("移动端菜单可以用 Esc 关闭，并把焦点还给开关", async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = screen.getByRole("button", { name: "打开菜单" });
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("主题按钮会在深浅色之间切换", async () => {
    const user = userEvent.setup();
    render(<App />);

    const before = document.documentElement.dataset.theme;
    await user.click(screen.getByRole("button", { name: /切换到/ }));
    expect(document.documentElement.dataset.theme).not.toBe(before);
    expect(document.documentElement.dataset.theme).toBe(before === "dark" ? "light" : "dark");
  });
});
