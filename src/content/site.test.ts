import { describe, expect, it } from "vite-plus/test";
import {
  band,
  closing,
  differentiators,
  footer,
  hero,
  navLinks,
  quickStart,
  requirements,
  story,
  trustStrip,
  workflow,
  DOCS_URL,
  REPO_URL,
} from "./site";

describe("落地页内容数据", () => {
  it("导航链接唯一，页内锚点指向本页，文档指向独立文档站", () => {
    const hrefs = navLinks.map((link) => link.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs.filter((href) => href.startsWith("#")).length).toBeGreaterThan(0);
    expect(hrefs).toContain(DOCS_URL);
  });

  it("文档链接统一指向 /docs.html", () => {
    expect(DOCS_URL).toBe("/docs.html");
    expect(quickStart.moreHref.startsWith(DOCS_URL)).toBe(true);
    expect(differentiators.moreHref.startsWith(DOCS_URL)).toBe(true);
    for (const row of closing.index) {
      expect(row.href.startsWith(DOCS_URL)).toBe(true);
    }
  });

  it("收尾段只留一个行动，文档入口由右侧目录承担", () => {
    expect(closing.primary.href).toBe(REPO_URL);
    expect(closing.index.length).toBeGreaterThan(0);
  });

  it("工作流由三个阶段组成，并以 /apply 收尾", () => {
    expect(workflow.stages).toHaveLength(3);
    expect(workflow.stages[0].command).toBe("/setup");
    expect(workflow.stages[2].command).toContain("/apply");
    for (const stage of workflow.stages) {
      expect(stage.flow.length).toBeGreaterThan(0);
    }
  });

  it("快速开始的三步都带标题、正文与命令", () => {
    expect(quickStart.steps).toHaveLength(3);
    for (const step of quickStart.steps) {
      expect(step.title.length).toBeGreaterThan(0);
      expect(step.body.length).toBeGreaterThan(0);
      expect(step.code?.length ?? 0).toBeGreaterThan(0);
      expect(step.codeLabel?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it("前置要求区分必需与可选，且至少各一项", () => {
    expect(requirements.items.every((item) => item.tag === "必需" || item.tag === "可选")).toBe(
      true,
    );
    expect(requirements.items.some((item) => item.tag === "可选")).toBe(true);
    expect(requirements.items.some((item) => item.tag === "必需")).toBe(true);
  });

  it("前置要求的卡片网格有一项跨满整行", () => {
    expect(requirements.items.filter((item) => item.wide)).toHaveLength(1);
  });

  it("Hero、叙事、事实条与页脚文案完整", () => {
    expect(hero.title.length).toBeGreaterThan(0);
    expect(hero.lead.length).toBeGreaterThan(0);
    expect(story.paragraphs).toHaveLength(3);
    expect(story.stats.length).toBeGreaterThan(0);
    expect(trustStrip.length).toBeGreaterThan(0);
    expect(footer.disclaimer).toContain("Anthropic");
  });

  it("首屏标题手动断行，且拼接后等于完整标题", () => {
    expect(hero.titleLines.length).toBeGreaterThan(1);
    expect(hero.titleLines.join("")).toBe(hero.title);
    for (const line of hero.titleLines) {
      expect(line.length).toBeGreaterThan(0);
    }
  });

  it("落地页不再承载长内容：这些细节应当在文档站", () => {
    expect(differentiators.items.length).toBeGreaterThan(0);
    expect(differentiators.items.length).toBeLessThan(5);
  });

  it("三个差异点用三种不同的材质，不共用一张卡", () => {
    const variants = differentiators.items.map((item) => item.variant);
    expect(variants).toEqual(["pdf", "ats", "trim"]);
    expect(new Set(variants).size).toBe(variants.length);
  });

  it("影像段与收尾段各自带有标题和说明", () => {
    expect(band.title.length).toBeGreaterThan(0);
    expect(band.body.length).toBeGreaterThan(0);
    expect(band.image.startsWith("/media/")).toBe(true);
    expect(closing.title.length).toBeGreaterThan(0);
    expect(closing.body.length).toBeGreaterThan(0);
    expect(closing.index.length).toBeGreaterThan(0);
  });
});
