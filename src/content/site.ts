/**
 * 落地页文案与结构数据。
 *
 * 定位：只承载「做决定需要的信息」。命令清单、/apply 八步原理、自定义细节、
 * 文件结构与效果技巧等长内容全部收在 docs.ts，由独立文档站承载。
 * 两处内容的唯一事实来源都是仓库根目录的 README.md。
 */

export type Link = {
  label: string;
  href: string;
  external?: boolean;
};

export type Step = {
  title: string;
  body: string;
  code?: string;
  /** 代码块左上角的标签，用来说明这一步跑的是哪个工具。 */
  codeLabel?: string;
  note?: string;
};

/** 前置要求条目。wide 的那项在卡片网格里占满一行。 */
export type Requirement = {
  name: string;
  tag: "必需" | "可选";
  body: string;
  wide?: boolean;
};

export const REPO_URL = "https://github.com/ai-job-search-dev/ai-job-search";
export const DOCS_URL = "/docs.html";

export const navLinks: Link[] = [
  { label: "工作流", href: "#workflow" },
  { label: "快速开始", href: "#quick-start" },
  { label: "有何不同", href: "#differences" },
  { label: "文档", href: DOCS_URL },
];

export const hero = {
  eyebrow: "AI 求职申请框架",
  title: "在你自己的机器上运行的求职系统",
  /**
   * 手动断行。中文标题交给浏览器自动断行会把「运行」两个字劈到两行，
   * 这里在语义完整的位置断开。
   */
  titleLines: ["在你自己的机器上", "运行的求职系统"],
  lead: "基于 Claude Code 构建。填好个人档案，让 AI 评估职位、定制简历、撰写求职信并准备面试。",
  primaryCta: { label: "Fork 仓库", href: REPO_URL, external: true },
  secondaryCta: { label: "查看快速开始", href: "#quick-start" },
  /**
   * 首屏右侧的实拍图：木桌上摊开的简历与求职信。
   * 这就是这套工作流的产物本身，不是氛围图。
   */
  image: "/media/resume-desk.webp",
  imageAlt: "木桌上摊开的两页简历与求职信，旁边放着一支铅笔和一只白瓷杯",
};

/**
 * 首屏里的那段会话记录。
 *
 * 每一行都对应 README 里写明的真实行为，没有编造的数字或指标：
 * /setup 读 documents/ 并写入 CLAUDE.md，/scrape 去重后按匹配度排序，
 * /apply 跑「评估、起草、审阅、修订」，并把简历压到 2 页、求职信压到 1 页。
 */
export const heroSession = {
  title: "一次完整的求职循环",
  lines: [
    { kind: "cmd", text: "/setup" },
    { kind: "out", text: "读取 documents/：简历、LinkedIn 导出、学历证书" },
    { kind: "out", text: "档案写入 CLAUDE.md" },
    { kind: "gap" },
    { kind: "cmd", text: "/scrape" },
    { kind: "out", text: "多个招聘网站，职位去重后按匹配度排序" },
    { kind: "gap" },
    { kind: "cmd", text: "/apply <url>" },
    { kind: "out", text: "评估 → 起草 → 审阅 → 修订" },
    { kind: "out", text: "简历 2 页，求职信 1 页" },
    { kind: "out", text: "ATS 关键词覆盖逐条核对" },
  ] as { kind: "cmd" | "out" | "gap"; text?: string }[],
};

/** 首屏下方的事实条。放在首屏之外，避免占用首屏的文字预算。 */
export const trustStrip: string[] = ["MIT 协议", "完全跑在本地机器上", "与 Anthropic 无隶属关系"];

/**
 * 全宽影像段。整页唯一一处图像主导的版面，用来做节奏上的换气。
 */
export const band = {
  image: "/media/hero-desk.webp",
  imageAlt: "夜里的书桌：笔记本电脑亮着暖光，旁边是一盏黄铜台灯",
  title: "每一步都留在你手里",
  body: "档案、模板、评分规则、职位追踪表，都是躺在你自己仓库里的普通文件。读得懂，改得动，也能带着走。",
};

export const story = {
  title: "真的有效吗",
  paragraphs: [
    "作者本行出身是地球物理学家。2025 年底岗位被裁撤，于是搭建了这套框架来跑自己的求职流程，也就是本仓库里的 /scrape、/apply 和 /interview 工作流，每周用在自己的职业发展上。",
    "他对接触过的每一家雇主都坦白了这一点。结果它非但没有成为减分项，反而常常引出一场真正的技术交流。",
    "六十九份定制申请、二十场初试、签下一份合同之后，他在 2026 年 6 月以 AI 工程师的身份入职。人们一直在问这到底有没有用。它确实帮他拿到了工作。现在，它是你的了。",
  ],
  stats: [
    { value: "69", unit: "份", label: "定制申请" },
    { value: "20", unit: "场", label: "初试" },
    { value: "1", unit: "份", label: "签下的合同" },
    { value: "2026.06", unit: "", label: "以 AI 工程师身份入职" },
  ],
  footnote:
    "更完整的版本（含整个申请漏斗数据）发布在他的 LinkedIn 上。如果这套流程帮你省下了一个写求职信的周日，那请他喝杯咖啡吧；如果帮你拿到了工作，那就两杯。",
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/mads-lorentzen/" },
  koFi: { label: "在 ko-fi.com 请他喝杯咖啡", href: "https://ko-fi.com/madslorentzen" },
};

export const workflow = {
  title: "这是什么",
  lead: "一套结构化工作流，把 Claude Code 打造成全栈求职申请助手。",
  body: "核心工作流（自我建档、匹配度评估，以及「起草到审阅」式的申请流水线）与语言和国别无关。招聘网站搜索技能已迁移至 community-portals 仓库，按市场分目录维护：你可以复制所需门户到 .agents/skills/，也可以用 /add-portal 自建。",
  footnote:
    "该框架内置了职业规划最佳实践，包括结构化的评估标准、着眼未来的求职信定位，以及可选的薪资对标。",
  /**
   * 区块右侧的吉祥物。放在这里而不是首屏，是因为首屏右侧要留给
   * 那段真实的会话记录，那才是这个产品本身长什么样。
   */
  mascot: {
    image: "/media/pip.gif",
    caption: "Pip，仓库里的信使鸟。",
  },
  stages: [
    {
      command: "/setup",
      title: "填写你的个人档案",
      flow: [
        "三条入口：documents/ 文件夹、粘贴简历、问答访谈",
        "先扫描你手上已有的材料，再提问",
        "文档文件夹模式幂等，补充材料后可重跑",
      ],
    },
    {
      command: "/scrape",
      title: "搜索招聘网站",
      flow: [
        "并行搜索已安装的招聘网站技能",
        "结果去重",
        "按匹配度排序呈现",
        "挑中一条直接转交 /apply",
      ],
    },
    {
      command: "/apply <url>",
      title: "评估匹配度",
      flow: [
        "评分并推荐",
        "起草简历 + 求职信（LaTeX，定制）",
        "审阅 agent 提出批评",
        "修订并输出最终结果",
      ],
    },
  ],
};

export const requirements: {
  title: string;
  lead: string;
  items: Requirement[];
} = {
  title: "前置要求",
  lead: "装齐之后就可以开始配置你的档案。",
  items: [
    {
      name: "Claude Code",
      tag: "必需",
      body: "命令行工具。需要 Claude Pro / Max / Team 订阅，或按 token 计费的 Anthropic API 额度。",
    },
    {
      name: "Python 3.10+",
      tag: "必需",
      body: "运行 tools/ 目录下的全部工具脚本：求职 CLI 安装、PDF 校验、HTML 看板生成与上游更新预览。",
    },
    {
      name: "Bun",
      tag: "必需",
      body: "运行从 community-portals 复制到 .agents/skills/ 下的招聘网站 CLI 工具。",
    },
    {
      name: "LaTeX 发行版",
      tag: "必需",
      body: "推荐包含 lualatex 与 xelatex 的精简安装（macOS / Linux 用 TinyTeX，Windows 用 Basic MiKTeX），完整发行版同样可用。",
    },
    {
      name: "pypdf 或 Poppler",
      tag: "可选",
      body: "用于 /apply 的 ATS 可解析性检查。推荐 pip install pypdf，两者都缺失时降级为人工目视审阅。",
      wide: true,
    },
  ],
};

export const quickStart = {
  title: "快速开始",
  lead: "三步，从创建私有副本到发出第一份定制申请。",
  steps: [
    {
      title: "创建私有副本",
      body: "公开仓库的 fork 永远是公开的，而 /setup 会把个人资料写入被版本跟踪的文件。只用于自己求职请建私有副本；仅在回传贡献时才 fork。",
      code: "gh repo clone ai-job-search-dev/ai-job-search\ncd ai-job-search\ngit remote rename origin upstream\ngh repo create ai-job-search --private --source=. --remote=origin --push",
      codeLabel: "gh",
    },
    {
      title: "按需添加招聘网站（可选）",
      body: "主仓库不再内置门户 CLI；未安装时 /scrape 改用 WebSearch。从 community-portals 审查并复制所需目录到 .agents/skills/ 后运行安装脚本。",
      code: "python3 tools/install_portal_clis.py",
      codeLabel: "python3",
      note: "安装时强制 --ignore-scripts，并跳过含生命周期脚本的 CLI；加 --dry-run 可先预览。",
    },
    {
      title: "设置个人档案并申请",
      body: "/setup 读取你的 documents 文件夹，或通过问答式访谈逐步完成。之后 /scrape 搜索职位，/apply 负责评估匹配度、起草材料、审阅、修订并输出。",
      code: "claude\n# 然后在 Claude Code 中：\n/setup\n/scrape\n/apply https://boards.greenhouse.io/acme/jobs/1234567",
      codeLabel: "claude",
    },
  ] as Step[],
  moreLabel: "查看完整五步",
  moreHref: `${DOCS_URL}#quick-start`,
};

export const differentiators = {
  title: "这套工作流有何不同",
  lead: "大部分简历工具止步于「生成出一份文本」。这里多出来的，是把文档变成可投递材料的三道关卡。",
  items: [
    {
      title: "PDF 验证闭环",
      body: "多数 LaTeX 简历模板产出的是「在 .tex 里看着没问题」、但一到 PDF 就崩的结果：职位标题孤零零地跑到了下一页，求职信溢出到第 2 页，项目符号的字体悄悄回退成了正文字体。/apply 会编译并目视检查每一份 PDF，并施加有针对性的修复，直到版式干净。这一步在每次申请中都会自动执行。",
      variant: "pdf",
    },
    {
      title: "在 PDF 文本层上做 ATS 验证",
      body: "ATS 读取的是 PDF 内嵌的文本，而不是渲染出来的页面。LaTeX 常常悄无声息地产出文本提取后一团乱糟的 PDF：邮箱的位置变成图标字形，多栏排版的行交错混乱。/apply 用 pdftotext 提取文本层，并对照解析器真正看到的内容核验联系方式、阅读顺序以及关键词覆盖率。",
      variant: "ats",
    },
    {
      title: "按相关性加权裁剪简历",
      body: "当简历超过 2 页时，工作流不会机械地从最老的部分开始删。它按与目标职位的相关性、在全文中的独特性、求职信是否依赖它，为每一条候选行打分，并优先删掉总分最低的那一条。",
      variant: "trim",
    },
  ] as { title: string; body: string; variant: "pdf" | "ats" | "trim" }[],
  moreLabel: "还有两条",
  moreHref: `${DOCS_URL}#differences`,
};

/**
 * 收尾段。文档入口与行动号召合并成一块：
 * 左侧是唯一一组行动，右侧是文档目录。
 */
export const closing = {
  title: "现在，它是你的了",
  body: "创建私有副本（或 fork 参与贡献），填好档案，让 Claude 帮你把每一份申请都写得像为你一个人定制的一样。整个过程跑在你自己的机器上。",
  primary: { label: "Fork 仓库", href: REPO_URL },
  /**
   * 这里刻意只留一个行动。文档的入口是右边的目录，
   * 再加一个「完整文档」按钮就是同一个意图说两遍。
   */
  indexTitle: "文档目录",
  index: [
    { label: "命令参考", desc: "十二条斜杠命令，各自负责哪一步", href: `${DOCS_URL}#commands` },
    { label: "/apply 原理", desc: "从评估到定稿的八个步骤", href: `${DOCS_URL}#how-apply-works` },
    { label: "自定义", desc: "档案、模板、招聘网站、评分标准", href: `${DOCS_URL}#customize` },
    { label: "文件结构", desc: "仓库里每样东西放在哪", href: `${DOCS_URL}#file-tree` },
    { label: "效果技巧", desc: "让产出更稳的几个做法", href: `${DOCS_URL}#tips` },
  ],
};

export const footer = {
  tagline: "在你自己的机器上运行的求职系统。",
  links: [
    { label: "GitHub 仓库", href: REPO_URL },
    { label: "文档", href: DOCS_URL },
    {
      label: "community-portals",
      href: "https://github.com/ai-job-search-dev/community-portals",
    },
    {
      label: "社区 fork 与改编",
      href: "https://github.com/ai-job-search-dev/ai-job-search/discussions/78",
    },
    {
      label: "参与贡献",
      href: "https://github.com/ai-job-search-dev/ai-job-search/blob/master/CONTRIBUTING.md",
    },
    {
      label: "安全说明",
      href: "https://github.com/ai-job-search-dev/ai-job-search/blob/master/SECURITY.md",
    },
    {
      label: "详细配置指南",
      href: "https://github.com/ai-job-search-dev/ai-job-search/blob/master/SETUP.md",
    },
  ],
  credits: [
    { label: "Mads Lorentzen & contributors", href: `${REPO_URL}/graphs/contributors` },
    { label: "Mikkel Krogholm", href: "https://github.com/mikkelkrogsholm" },
    { label: "Anthropic Claude Code", href: "https://claude.com/claude-code" },
  ],
  license: "MIT",
  disclaimer:
    "这是一个独立开源项目，与 Anthropic 无隶属、背书、赞助或维护关系。文中提及 Anthropic 和 Claude Code，仅用于描述本工作流所使用的工具链。本项目没有任何关联的加密货币、代币或付费赞助计划。",
};
