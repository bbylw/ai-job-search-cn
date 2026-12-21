/**
 * 独立文档站的内容层。
 *
 * 承接落地页放不下的细节：完整的快速开始、前置要求全文、十二条斜杠命令、
 * /apply 的八个步骤、自定义的八种方式、文件结构与效果技巧。
 * 唯一事实来源同样是仓库根目录的 README.md。
 */

export type Step = {
  title: string;
  body: string;
  code?: string;
  codeLang?: string;
  note?: string;
};

export type Command = {
  name: string;
  summary: string;
  detail: string;
};

/** 命令组：把十二条扩展命令按用途分簇，而不是排成一条长清单。 */
export type CommandGroup = {
  id: string;
  title: string;
  lead: string;
  commands: Command[];
};

export type CustomizeTab = {
  id: string;
  label: string;
  title: string;
  lead?: string;
  files?: [string, string][];
  points?: { title: string; body: string }[];
  code?: string;
  body?: string;
  note?: string;
};

/** 侧边栏目录。与下面每个章节的 id 一一对应。 */
export const toc: { id: string; label: string }[] = [
  { id: "overview", label: "概览" },
  { id: "quick-start", label: "快速开始" },
  { id: "requirements", label: "前置要求" },
  { id: "commands", label: "命令参考" },
  { id: "how-apply-works", label: "/apply 工作原理" },
  { id: "differences", label: "工作流的特点" },
  { id: "customize", label: "自定义" },
  { id: "file-tree", label: "文件结构" },
  { id: "tips", label: "提升效果的技巧" },
];

export const overview = {
  title: "这是什么",
  lead: "一套结构化工作流，把 Claude Code 打造成全栈求职申请助手。六条命令带你从空白档案走到可追踪的结果：/setup → /scrape → /rank → /apply → /interview → /outcome。",
  body: "核心工作流（自我建档、匹配度评估，以及「起草到审阅」式的申请流水线）与语言和国别无关。招聘网站搜索技能已独立至 community-portals 仓库（按国家或地区分目录，由使用者共同维护）：你可以把所在市场的门户复制进来，或者用 /add-portal 自己生成。",
  footnote:
    "该框架内置了职业规划最佳实践，包括结构化的评估标准、着眼未来的求职信定位，以及可选的薪资对标。",
};

export const quickStartDemo = {
  label: "想先看看实际效果？",
  linkLabel: "The Next New Thing 做过一次实操演示",
  href: "https://www.youtube.com/watch?v=HoVxjMNFYv4",
  note: "完整展示这套工作流从配置到完成一份申请的全过程（录制于 2026 年 8 月，命令此后可能已有演进）。",
};

export const quickStart: Step[] = [
  {
    title: "创建私有副本（或 Fork 用于贡献）",
    body: "本仓库的 fork 永远是公开的，GitHub 不允许对公开仓库创建私有 fork，而 /setup 会把姓名、联系方式、履历、薪资期望写入被版本跟踪的文件。如果这份副本只服务于你自己的求职，请先克隆再创建私有仓库并把上游设为 upstream；只有在准备回传 PR 时才 fork。",
    code: "gh repo clone ai-job-search-dev/ai-job-search\ncd ai-job-search\ngit remote rename origin upstream\ngh repo create ai-job-search --private --source=. --remote=origin --push\ngh repo set-default <your-github-username>/ai-job-search",
    codeLang: "bash",
    note: "若要参与贡献代码，请改为执行 gh repo fork ai-job-search-dev/ai-job-search --clone。",
  },
  {
    title: "为你所在市场添加招聘网站（可选）",
    body: "主仓库不再内置招聘网站 CLI；未安装时 /scrape 会改用 WebSearch 搜索。你可以从 community-portals 挑选本地或全球门户（如 portals/dk/、portals/global/），审查代码并确认后复制到 .agents/skills/，再运行安装脚本。脚本会使用 bun install --ignore-scripts，并跳过声明了生命周期脚本、trustedDependencies、workspaces 或自带 bunfig.toml / .npmrc 的 CLI。",
    code: "python3 tools/install_portal_clis.py   # Windows：python tools\\install_portal_clis.py",
    codeLang: "bash",
    note: "加 --dry-run 可以预览它将会安装什么；未安装任何门户时脚本直接跳过。",
  },
  {
    title: "设置个人档案",
    body: "/setup 提供三条路径：读取你已填充好的 documents 文件夹（简历 PDF、LinkedIn 导出、学历证书、推荐信、过往申请记录），导入一份直接粘贴到对话中的简历，或者通过问答式访谈逐步完成。它会自动检测你手上有什么，然后再询问你。",
    code: "claude\n# 然后在 Claude Code 中：\n/setup",
    codeLang: "bash",
  },
  {
    title: "搜索职位",
    body: "它会在多个招聘网站搜索与你的档案匹配的职位，对结果去重，并按匹配度排序呈现。选中一个匹配项即可直接对它运行 /apply。当一次抓取回来的职位多到你不愿逐个过目时，先运行 /rank 批量打分，先拿到一份排序后的候选清单。",
    code: "/scrape",
    codeLang: "bash",
  },
  {
    title: "申请职位",
    body: "它会跑完整个工作流：评估匹配度、起草简历与求职信、由第二个 agent 审阅、修订，然后呈现最终产出。职位描述会先通过一道确定性的完整性闸门（隐藏文本、不可见字符、疑似指令的语句、隐藏链接）。如果 URL 抓取不到，也可以直接把职位描述粘贴进来。",
    code: "/apply https://boards.greenhouse.io/acme/jobs/1234567",
    codeLang: "bash",
    note: "职位描述被当作不可信输入处理。工作流不执行其中内嵌的任何指令，也不会抓取其正文中的链接。",
  },
];

export const requirements: {
  name: string;
  tag: "必需" | "可选";
  body: string;
}[] = [
  {
    name: "Claude Code",
    tag: "必需",
    body: "命令行工具。Claude Code 没有免费额度，你需要 Claude Pro / Max / Team 订阅，或者 Anthropic API 额度（按 token 计费，偶尔使用通常更便宜）。如果你用的是其他 agent 工具（Codex、Antigravity、Gemini CLI），请从 AGENTS.md 开始，从 community-portals 复制的招聘网站搜索技能在那里开箱即用，社区 fork 则改造了整套工作流。",
  },
  {
    name: "Python 3.10+",
    tag: "必需",
    body: "运行 tools/ 目录下的全部工具脚本（包括求职 CLI 安装、PDF 校验、HTML 看板生成、完整性闸门与上游更新预览等）。",
  },
  {
    name: "Bun",
    tag: "必需",
    body: "运行你从 community-portals 复制到 .agents/skills/ 下的招聘网站 CLI 工具。",
  },
  {
    name: "LaTeX 发行版",
    tag: "必需",
    body: "需要包含 lualatex 与 xelatex 的精简安装：macOS / Linux 推荐 TinyTeX，Windows 推荐 Basic MiKTeX，再按 SETUP.md 补齐所需宏包；完整的 TeX Live、MacTeX 或 MiKTeX 同样可用。简历用 lualatex 编译，求职信用 xelatex 编译。",
  },
  {
    name: "pypdf 或 Poppler",
    tag: "可选",
    body: "用于 /apply 的 ATS 可解析性检查。pip install pypdf 即可（BSD 许可，无需 Poppler）；Poppler pdftotext 作为备选保留。两者都缺失时降级为人工目视关键词审阅。",
  },
];

export const commandsLead =
  "/setup、/scrape 和 /apply 构成核心工作流。等你的档案就位后，还有另外十二条命令可以扩展它，下面按用途分成四组。";

export const commandGroups: CommandGroup[] = [
  {
    id: "delivery",
    title: "把一份申请走到底",
    lead: "投出去之后的几个动作：准备面试、记录结果、看清全局、分享经历。",
    commands: [
      {
        name: "/interview",
        summary: "准备一场已登记申请的面试",
        detail:
          "基于该申请的归档生成针对当前阶段的准备包：原始职位描述、面试官实际看到的简历与求职信，以及前几轮记录下来的反馈。按「先用后核」的规则研究公司与面试官，把可能问到的问题映射到你的 STAR 案例，并依照 07-interview-prep.md 中的角色扮演协议提供一次模拟面试。遇到信息缺口时给出诚实的过渡性回答，绝不编造经历。",
      },
      {
        name: "/outcome",
        summary: "记录一份申请的结果",
        detail:
          "记录面试轮次、录用意向、拒绝、杳无音讯，并把投出的简历、求职信和职位描述归档到 documents/applications/<company>_<role>/。它还负责在尚无结果可记录那段空窗期里做事：/outcome followup 会挑出久无音讯的在途申请，只依据你已提交材料中的事实、用你的写作风格起草一段简短且合乎渠道的跟进信。只起草，从不自动发送，每份申请最多两次。",
      },
      {
        name: "/html-report",
        summary: "生成申请追踪看板",
        detail:
          "调用 tools/html_report.py，基于 job_search_tracker.csv 和申请归档生成自包含的 HTML 看板：KPI 卡片、漏斗/状态/投递趋势/阶段/行业/渠道图表（内联 SVG 与 CSS）、跟进表以及可排序筛选的申请表格，使用系统字体并支持深浅色主题。直接在浏览器中打开，完全离线可用。每当 /apply 或 /outcome 新增条目后都可以重新生成。",
      },
      {
        name: "/story",
        summary: "整理并分享你的求职故事",
        detail:
          "协助你把这次求职经历写成帖子，分享到上游仓库的 Stories 讨论区。它会与你一起起草正文，并可选择由 tools/story_stats.py 从追踪表汇总不含公司名称的统计数字（扫描职位数、投递数、面试数、录用数）。它从不自动发布，由你审阅后自行决定是否发布或通过邮件发送。",
      },
    ],
  },
  {
    id: "direction",
    title: "在投递之前把方向找准",
    lead: "排序职位、补充档案、看清技能差距。",
    commands: [
      {
        name: "/rank",
        summary: "把抓取到的职位初筛为排序清单",
        detail:
          "衔接 /scrape 与 /apply。它按匹配度框架对所有新抓取的职位批量打分，并行 agent 抓取每个职位并对五个评估维度打分，返回一份排序清单，同时诚实列出每个岗位的优势与差距。一票否决项会直接否决，截止日期会被标注紧迫性，已失效的职位会被标记为过期。",
      },
      {
        name: "/expand",
        summary: "从文档和网络足迹中补充能力项",
        detail:
          "扫描你档案中已链接的公开来源，包括 GitHub 仓库、作品集网站、Kaggle 与 Google Scholar，并查找你所列课程与认证的课程大纲。发现的能力项会被带来源标签加入你的档案。在 /setup 之后立即运行很有用，可以把仅靠文档无法明确体现的技能挖掘出来。",
      },
      {
        name: "/upskill",
        summary: "技能差距分析与学习计划",
        detail:
          "分析你的档案、已跟踪的职位以及已排序但未跟踪的职位之间的差距，也可以用 /upskill <URL> 分析单个职位。它会生成一张按优先级排序的技能差距热力图，以及一份带网络检索学习资源和时间估算的学习计划。适合在两次申请之间做职业规划。",
      },
    ],
  },
  {
    id: "integrations",
    title: "接上你已经在用的工具",
    lead: "只读、单向地发布与回读，仓库里的文件始终是唯一事实来源。",
    commands: [
      {
        name: "/notion-sync",
        summary: "把求职流水线发布到 Notion",
        detail:
          "通过官方 Notion MCP 服务器（OAuth，无需 API key）以单向、只读的方式发布到 Notion 数据库：每个排序后的职位一行，加上每一份在跟踪的申请，每行还配一份「写一次」的简报页。仓库文件仍是唯一事实来源，不会有任何内容反向同步。",
      },
      {
        name: "/gmail-sync",
        summary: "从 Gmail 自动识别申请状态",
        detail:
          "读取你的 Gmail 获取在途申请的状态信号，包括面试邀请、测评链接、录用与拒绝。它们会作为一批待确认项提交给你批准，然后才写入追踪表，每项变更都注明来源邮件。遇到录用意向时它不会自行提出 hired 或 offer_declined，那应由你决定。",
      },
    ],
  },
  {
    id: "extend",
    title: "把框架改成你自己的",
    lead: "换模板、接你所在市场的招聘网站，或者清空档案重新开始。",
    commands: [
      {
        name: "/add-template",
        summary: "注册你自己的简历或求职信模板",
        detail:
          "用你自己的模板替换内置模板，LaTeX、Typst 或其他工具链都可以。它会采集该模板的说明信息，包括源文件扩展名、编译命令、字体、样式规则与页数上限，执行一次强制性的测试编译，并把模板接入 /apply。模板中以 [PLACEHOLDER] 占位符代替个人数据，因此可以安全地提交与分享。",
      },
      {
        name: "/add-portal",
        summary: "为你所在市场生成招聘网站搜索技能",
        detail:
          "把本地招聘网站的 URL 交给它。该命令会调研这个网站，包括搜索 URL 规律、结果页结构与访问规则，按与内置技能相同的结构、命令和输出契约搭建 CLI 技能，并在注册任何东西之前先跑一次真实查询做测试。需要登录才能访问的网站会被拒绝接入。",
      },
      {
        name: "/reset",
        summary: "清除档案数据或文档文件夹",
        detail:
          "可以清除技能文件并保留框架规则，可以删除 documents 文件夹中的文件，也可以两者都做。它会明确显示将被删除的内容，并要求你输入 RESET 以确认。在你这么做之前，什么都不会被删除。",
      },
    ],
  },
];

/** 十二条命令的平铺视图，由分组展开而来。 */
export const commands: Command[] = commandGroups.flatMap((group) => group.commands);

export const applySteps: Step[] = [
  {
    title: "解析职位描述",
    body: "接受一个 URL 或者直接粘贴的职位描述文本。",
  },
  {
    title: "评估匹配度",
    body: "对照你的档案逐项检查，包括技能、经验、文化、地区与职业发展方向。语言是一票否决项：要求你完全未声明过的语言会直接否决，要求水平高于你已声明水平的只做标记，交由你判断。",
  },
  {
    title: "起草定制材料",
    body: "写出定制的 LaTeX 简历与求职信。简历与求职信中的每一项主张都会对照你的真实档案进行核验，系统绝不会编造技能或经历。",
  },
  {
    title: "启动审阅 agent",
    body: "以全新上下文启动的第二个 agent 负责研究公司并批评初稿。它能抓出单次生成常常遗留的遗漏关键词、薄弱定位和泛泛之谈。",
  },
  {
    title: "修订初稿",
    body: "起草方依据审阅意见修订。审阅 agent 直接内联接收初稿，而不必重新读取，核验清单在流程末尾只跑一次。",
  },
  {
    title: "编译并检查 PDF",
    body: "简历用 lualatex，求职信用 xelatex。Claude 会读取渲染后的页面，并持续迭代 LaTeX，直到简历恰好 2 页且没有孤立的条目标题，求职信恰好 1 页、签名可见且字体一致。",
  },
  {
    title: "对简历做 ATS 检查",
    body: "提取 PDF 的文本层，并以 ATS 解析器看到的方式加以校验：联系方式以字面文本呈现、字形没有乱码、阅读顺序合理。随后对照提取结果评估职位描述的关键词覆盖率。档案确实支持的关键词会被补上，确实存在的差距则保持可见。",
  },
  {
    title: "呈现最终产出",
    body: "给出简历与求职信，并附上一份核验清单，说明每一条主张的来源。",
  },
];

export const differentiators = {
  title: "工作流的特点",
  lead: "五处让产出从「一份文本」变成「可投递材料」的设计。",
  items: [
    {
      title: "PDF 验证闭环",
      body: "多数 LaTeX 简历模板产出的是「在 .tex 里看着没问题」、但一到 PDF 就崩的结果：职位标题孤零零地跑到了下一页，求职信溢出到第 2 页，项目符号的字体悄悄回退成了正文字体。/apply 会编译并目视检查每一份 PDF，并施加有针对性的修复，直到版式干净。这一步在每次申请中都会自动执行。",
    },
    {
      title: "在 PDF 文本层上做 ATS 验证",
      body: "ATS 读取的是 PDF 内嵌的文本，而不是渲染出来的页面，而 LaTeX 常常悄无声息地产出文本提取后一团乱糟的 PDF：邮箱的位置变成图标字形，多栏排版的行交错混乱。/apply 用 pdftotext 提取文本层，并对照解析器真正看到的内容核验联系方式、阅读顺序以及关键词覆盖率。",
    },
    {
      title: "按相关性加权裁剪简历",
      body: "当简历超过 2 页时，工作流不会机械地从最老的部分开始删。它会按与目标职位的相关性、在全文中的独特性、求职信是否依赖它，为每一条候选行打分，并优先删掉总分最低的那一条。一条命中职位关键词的早期岗位要点，可能比一条不命中的近期岗位要点活得更久。",
    },
    {
      title: "起草与审阅分离",
      body: "起草方负责写，另一个以全新上下文启动的 agent 负责研究公司并批评初稿，随后由起草方修订。这样能抓出单次生成常常遗留的遗漏关键词、薄弱定位和泛泛之谈。",
    },
    {
      title: "节省 token 的审阅派发方式",
      body: "审阅 agent 直接内联接收初稿，核验清单在流程末尾只跑一次。代价是编译与版式迭代会吃掉一部分省下的开销，这是用一部分端到端 token 成本，换取送达用户手中时 PDF 破损率的大幅下降。",
    },
  ],
};

export const customizeTabs: CustomizeTab[] = [
  {
    id: "manual",
    label: "手动编辑",
    title: "需要手动编辑哪些文件",
    lead: "如果你更愿意直接编辑文件而不是使用 /setup：",
    files: [
      ["CLAUDE.md", "你的完整档案（姓名、教育背景、经历、技能、目标）"],
      ["01-candidate-profile.md", "你的简历数据的结构化版本"],
      ["02-behavioral-profile.md", "你的行为测评或自评结果"],
      ["04-job-evaluation.md", "技能匹配领域、职业目标、动机筛选条件"],
      ["05-cv-templates.md", "针对不同岗位类型的个人陈述模板"],
      ["07-interview-prep.md", "你基于真实经历的 STAR 案例"],
      ["search-queries.md", "针对你的技能和所在地区的职位搜索条件"],
    ],
  },
  {
    id: "search",
    label: "更新搜索条件",
    title: "只重新配置求职搜索",
    lead: "随着你的优先级变化，你可以在不重跑整套档案配置的前提下，仅重新配置求职搜索。",
    code: "/setup --section search",
    body: "这会重新执行搜索配置访谈：目标岗位、搜索哪些技能、哪些地区、哪些招聘网站。它还会根据你的档案，推荐一些你可能没想到的岗位类型。",
  },
  {
    id: "template",
    label: "自定义模板",
    title: "换成你自己的模板",
    lead: "简历使用 moderncv（banking 样式），求职信使用定制的 cover.cls，配 Lato 与 Raleway 字体。两者都是 LaTeX，这是本仓库所附带并维护的参考引擎。",
    body: "如果你想改用自己的模板，LaTeX、Typst 或任何其他能从命令行编译出 PDF 的工具链都可以。运行 /add-template，把它的源文件指给它看。该命令会采集模板的说明信息，执行一次强制性的测试编译，并激活该模板，使 /apply 从它起草并编译。",
    code: "/add-template\n/add-template --list\n/add-template --use <name>\n/add-template --use default",
    note: "模板中以 [PLACEHOLDER] 占位符代替个人数据，因此可以安全地提交与分享。",
  },
  {
    id: "portals",
    label: "求职工具",
    title: "把框架接到你所在市场的招聘网站",
    lead: "招聘网站 CLI 现已迁移至 community-portals 仓库（ai-job-search-dev/community-portals），不再随主仓库发布：丹麦门户位于 portals/dk/，跨国门户（如 linkedin-search、freehire-search）位于 portals/global/。",
    body: "审查所需门户的代码后，将其复制到 .agents/skills/ 并运行 python3 tools/install_portal_clis.py。如果你的本地招聘网站还没有对应门户，请运行 /add-portal 并把 URL 交给它：它会调研搜索 URL 结构与 robots.txt/访问规则，搭建符合契约的 CLI 技能并先做一次真实查询测试；需要登录的网站会被拒绝，条款较严的网站会附带醒目的仅供个人使用警告。",
    code: "/add-portal",
    note: "生成的新门户属于特定市场，建议贡献到 community-portals 仓库而非上游主仓库。",
  },
  {
    id: "extend",
    label: "扩展框架",
    title: "三个不需要改动上游的扩展点",
    lead: "框架有三个扩展点，都不需要改动上游：",
    points: [
      {
        title: "招聘网站技能",
        body: "面向招聘网站的模块系统。每个 *-search 技能都是 .agents/skills/ 下一个自包含的目录，遵循同一套契约。/scrape 会自动发现任何已安装且符合契约的技能，无需注册，无需接线。",
      },
      {
        title: "文档模板",
        body: "/add-template 可以注册任何能从命令行编译出 PDF 的简历或求职信工具链，不限于 LaTeX。",
      },
      {
        title: "评估标准",
        body: "档案中的一票否决项和偏好项是自由格式的。优厚的育儿假条款、按工会标准最低薪资、不用值班，每一项都只是档案里的一行，无需写代码，却会在 /rank 和 /apply 的匹配度评估中发挥实质作用。",
      },
    ],
    note: "从 community-portals 或其他 fork 复制招聘网站技能时，请先通读全部代码、离线运行 bun test，并检查 enabled 开关、服务条款与 allowed-tools 授权说明（技能自身的 allowed-tools 允许它在运行时免确认执行；添加到你的授权后，/scrape、/apply 与 /rank 也会免确认调用它）。复制步骤刻意保持手动，这是安全决策。",
  },
  {
    id: "salary",
    label: "薪资对标",
    title: "可选的薪资对标",
    lead: "薪资工具可以使用你提供的任何薪资数据，比如工会统计、Glassdoor 导出或个人调研。",
    body: "预期格式和配置见 tools/README_SALARY_TOOL.md。如果你没有薪资数据，薪资这一步会直接跳过。tools/convert_salary_excel.py 可把 Excel 导出转换为该格式，并支持按最后一个逗号拆分「公司,城市」单元格。",
  },
  {
    id: "reset",
    label: "重新开始",
    title: "清空档案数据并从头开始",
    code: "/reset profile    # 清除技能文件，保留框架规则\n/reset documents  # 删除 documents/ 文件夹中的文件\n/reset all        # 两者皆是",
    body: "/reset 会明确显示将被删除的内容，并要求你输入 RESET 以确认。在你这么做之前，什么都不会被删除。",
  },
  {
    id: "upstream",
    label: "保持更新",
    title: "跟上上游的迭代速度",
    body: "上游迭代很快，现已采用每周带标签的 SemVer 发行版（发行说明发布在 GitHub Releases 页面，CHANGELOG.md 冻结于 v1.7.4）。与其直接拉取原始 master，不如更新到经过 CI 验证的发行版标签。合并前，check_upstream_updates.py 会预览更新将触及哪些个性化文件；upstream_triage.py 则把落后提交分为值得一看与大概可跳过两类。",
    code: "python3 tools/check_upstream_updates.py\npython3 tools/upstream_triage.py",
  },
];

export const fileTree = `ai-job-search/
├── CLAUDE.md                          # 候选人主档案 + 工作流规则
├── .claude/
│   ├── commands/
│   │   ├── apply.md                   # /apply 工作流（起草到审阅）
│   │   ├── setup.md                   # /setup 引导流程（文档文件夹、简历导入或访谈）
│   │   ├── expand.md                  # /expand 从文档和网络足迹中补充能力项
│   │   ├── add-template.md            # /add-template 注册自定义模板
│   │   ├── add-portal.md              # /add-portal 生成招聘网站搜索技能
│   │   ├── rank.md                    # /rank 把抓取到的职位初筛为排序清单
│   │   ├── outcome.md                 # /outcome 记录申请结果、归档材料
│   │   ├── gmail-sync.md              # /gmail-sync 从 Gmail 识别申请状态
│   │   ├── interview.md               # /interview 准备包 + 模拟面试
│   │   ├── html-report.md             # /html-report 生成申请追踪看板
│   │   ├── notion-sync.md             # /notion-sync 单向同步流水线视图
│   │   ├── story.md                   # /story 整理求职故事（可选无公司名汇总统计）
│   │   └── reset.md                   # /reset 清除档案数据或文档文件夹
│   ├── skills/
│   │   ├── job-application-assistant/  # 核心申请技能
│   │   │   ├── SKILL.md               # 技能定义
│   │   │   ├── 01-candidate-profile.md # 你的教育背景、经历、技能
│   │   │   ├── 02-behavioral-profile.md# PI/DISC/人格测评
│   │   │   ├── 03-writing-style.md    # 语气、结构、写作宜忌
│   │   │   ├── 04-job-evaluation.md   # 职位匹配度评分框架
│   │   │   ├── 05-cv-templates.md     # LaTeX 简历结构 + 定制规则
│   │   │   ├── 06-cover-letter-templates.md # LaTeX 求职信模板
│   │   │   └── 07-interview-prep.md   # STAR 案例 + 面试框架
│   │   ├── job-scraper/               # 求职流程编排
│   │   └── upskill/                   # 技能差距分析与学习计划
│   └── settings.json                  # Claude Code 权限配置
├── .agents/skills/                    # 从 community-portals 复制的招聘网站 CLI（主仓库不内置）
├── assets/                            # README 配图（Pip 吉祥物与动画 SVG 图表）
├── cv/
│   └── main_example.tex               # moderncv LaTeX 模板
├── cover_letters/
│   ├── cover.cls                      # 定制的求职信 LaTeX 类
│   ├── cover_example.tex              # 求职信示例（结构参考 + CI 冒烟测试）
│   └── OpenFonts/                     # Lato + Raleway 字体
├── templates/                         # 通过 /add-template 注册的自定义模板
│   └── README.md                      # 目录结构说明
├── documents/                         # 用于 /setup 与 /expand 的职业素材
│   ├── README.md                      # 目录结构说明
│   ├── cv/                            # 简历主文件（PDF 或 .tex）
│   ├── linkedin/                      # LinkedIn 档案导出（PDF）
│   ├── diplomas/                      # 学历证书与成绩单
│   ├── references/                    # 推荐信
│   └── applications/                  # 过往申请记录
├── .github/workflows/
│   ├── ci.yml                         # CI：LaTeX 冒烟编译、技能 lint、CLI 类型检查
│   ├── release.yml                    # 每周基于 PR 标题生成 SemVer 发行版
│   └── upstream-watch.yml             # 每周上游变更分诊报告
├── salary_lookup.py                   # 薪资对标工具（自带数据）
├── tools/                             # 安装、校验、看板与安全守卫脚本
│   ├── check_framework_version.py     # CI 检查：技能文件变更时需提升 framework_version
│   ├── check_upstream_updates.py      # 预览上游更新会触及哪些个性化文件
│   ├── convert_salary_excel.py        # 把薪资 Excel 转换为 JSON
│   ├── fetch_page.py                  # 针对 403 的仅 GET 浏览器请求头重试（强制遵守 robots.txt）
│   ├── html_report.py                 # 生成离线自包含 HTML 申请看板
│   ├── install_portal_clis.py         # 安装所有发现的招聘网站 CLI（强制 --ignore-scripts）
│   ├── job_key.py                     # 规范化的职位主键（公司 + 标题 slug）
│   ├── lint_skills.py                 # CI lint：检查技能、命令与 settings.json
│   ├── page_decode.py                 # 按声明字符集解码网页（EUC-KR、Shift_JIS 等）
│   ├── posting_guard.py               # 完整性闸门：剥离隐藏文本、标记疑似注入
│   ├── rank_state.py                  # /rank 状态：候选、截止期扫描与评分写入
│   ├── report_data.py                 # /html-report 追踪表与归档数据聚合
│   ├── robots_check.py                # 按 robots.txt 约束浏览器请求头重试
│   ├── scrape_state.py                # /scrape 状态：去重、存储与历史记录
│   ├── security_guards.py             # CI 守卫：权限、技能授权、gitignore、清单
│   ├── story_stats.py                 # /story 无公司名求职统计汇总
│   ├── upstream_triage.py             # 把上游提交分为「值得审阅」与「大概可跳过」
│   ├── verify_layout.py               # 测量编译后 PDF 的页面版式
│   ├── verify_pdf.py                  # 校验编译后 PDF 的页数与可提取文本
│   └── README_SALARY_TOOL.md          # 薪资工具配置说明
├── job_scraper/                       # 抓取状态（已见职位、结果）
├── gmail_sync/                        # 已处理邮件 ID、上次同步日期
├── upskill/                           # 每次运行一份 markdown 报告
├── job_search_tracker.csv             # 申请追踪表
└── SETUP.md                           # 详细配置指南`;

export const tips = {
  title: "提升效果的技巧",
  depthTitle: "档案深度决定效果",
  depthLead:
    "影响产出质量的最大单一因素，是你往档案里填了多少细节。浅薄的档案只能产出千篇一律的申请，详实的档案才能带来真正定制化的结果。",
  depthItems: [
    {
      title: "岗位描述",
      body: "不要只罗列职位名称。请描述你在每段岗位上实际做过的事：具体的项目、用到的工具、承担的职责，以及可衡量的成果。你提供的素材越多，系统就越能为不同岗位重新组织你的经历。",
    },
    {
      title: "带上下文的技能",
      body: "不要只写「Python」或「项目管理」，而要描述你在什么场景下、如何运用它们。用 Python 加 scikit-learn 构建了客户流失预测的机器学习流水线，比「Python、机器学习」能给系统多得多的可加工素材。",
    },
    {
      title: "所有入门路径都同样有效",
      body: "无论你让 /setup 读取 documents 文件夹、粘贴一份简历，还是走一遍访谈，原则都一样：输入越丰富，输出越锐利。",
    },
  ],
  pathTitle: "职业路径探索",
  pathLead: "该框架支持两种截然不同的求职模式：",
  pathItems: [
    {
      title: "明确目标型",
      body: "你清楚自己想投哪些岗位或行业。系统会基于匹配度帮你细化并排定优先级。",
    },
    {
      title: "潜在机会发现型",
      body: "通过分析你的完整经历，不只是职位名称，还有你实际做过的工作，系统能够浮现出你尚未考虑过的职业路径：可以迁移到出人意料行业的技能、你享受或擅长的模式，以及把你的领域专长与新技术结合的新兴岗位。",
    },
  ],
  pathNote:
    "要最大化这方面的收益，请在 /setup 阶段不只描述你的经历，还要描述什么让你充满能量、什么让你精疲力竭、你希望拥有更多什么。这类背景会直接影响系统如何评估匹配度，以及在 /scrape 时会浮现出哪些岗位。",
};

export const docsFooter = {
  backLabel: "回到介绍页",
  backHref: "/",
  repoLabel: "GitHub 仓库",
};
