import { describe, expect, it } from "vite-plus/test";
import {
  applySteps,
  commandGroups,
  commands,
  customizeTabs,
  docsFooter,
  fileTree,
  overview,
  quickStart,
  requirements,
  tips,
  toc,
} from "./docs";

describe("文档站内容数据", () => {
  it("目录条目唯一，且与章节 id 一一对应", () => {
    const ids = toc.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(toc.every((item) => item.id && item.label)).toBe(true);
  });

  it("快速开始的五步都有标题、正文与命令", () => {
    expect(quickStart).toHaveLength(5);
    for (const step of quickStart) {
      expect(step.title.length).toBeGreaterThan(0);
      expect(step.body.length).toBeGreaterThan(0);
      expect(step.code?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it("命令列表不重复，且都以斜杠开头", () => {
    const names = commands.map((command) => command.name);
    expect(new Set(names).size).toBe(names.length);
    expect(names.every((name) => name.startsWith("/"))).toBe(true);
    // 这份清单是核心工作流（/setup、/scrape、/apply）之外的扩展命令。
    expect(names).not.toContain("/apply");
    expect(names).not.toContain("/setup");
    expect(names).not.toContain("/scrape");
    expect(names).toContain("/story");
    expect(names).toContain("/reset");
  });

  it("十二条命令分成四组，每组有标题与用途说明", () => {
    expect(commandGroups).toHaveLength(4);
    expect(commands).toHaveLength(12);
    for (const group of commandGroups) {
      expect(group.title.length).toBeGreaterThan(0);
      expect(group.lead.length).toBeGreaterThan(0);
      expect(group.commands.length).toBeGreaterThan(0);
    }
    const grouped = commandGroups.flatMap((group) => group.commands.map((command) => command.name));
    expect(new Set(grouped).size).toBe(grouped.length);
    expect(grouped).toEqual(commands.map((command) => command.name));
  });

  it("自定义标签页的 id、标签与标题都唯一且非空", () => {
    const ids = customizeTabs.map((tab) => tab.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(customizeTabs.every((tab) => tab.id && tab.label && tab.title)).toBe(true);
  });

  it("/apply 流程共八个步骤", () => {
    expect(applySteps).toHaveLength(8);
  });

  it("文件结构包含关键路径", () => {
    for (const path of [
      "CLAUDE.md",
      ".claude/",
      "apply.md",
      ".agents/skills/",
      "tools/",
      "job_search_tracker.csv",
      "SETUP.md",
    ]) {
      expect(fileTree, `文件结构缺少 ${path}`).toContain(path);
    }
  });

  it("前置要求区分必需与可选", () => {
    expect(requirements.every((item) => item.tag === "必需" || item.tag === "可选")).toBe(true);
    expect(requirements.some((item) => item.tag === "可选")).toBe(true);
  });

  it("概览、技巧与页脚文案完整", () => {
    expect(overview.lead.length).toBeGreaterThan(0);
    expect(overview.body.length).toBeGreaterThan(0);
    expect(tips.depthItems).toHaveLength(3);
    expect(tips.pathItems).toHaveLength(2);
    expect(docsFooter.backHref).toBe("/");
  });
});
