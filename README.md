<p align="center">
  <img src="https://raw.githubusercontent.com/MadsLorentzen/ai-job-search/master/assets/mascot/pip_flight_loop.gif" alt="Pip，信使鸟" width="200">
</p>

# AI 求职

*在你自己的机器上运行的求职系统。*

<p align="center">
  <a href="https://trendshift.io/repositories/43622?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-43622" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/43622/daily" alt="MadsLorentzen%2Fai-job-search | Trendshift" width="250" height="55"/></a>
</p>

[![CI](https://github.com/MadsLorentzen/ai-job-search/actions/workflows/ci.yml/badge.svg)](https://github.com/MadsLorentzen/ai-job-search/actions/workflows/ci.yml)

一个基于 [Claude Code](https://claude.com/claude-code) 构建的 AI 求职申请框架。Fork 一份，填好你的个人档案，让 Claude 帮你评估职位、定制简历、撰写求职信，并准备面试。

> 注意：这是一个独立开源项目，与 Anthropic 无隶属、背书、赞助或维护关系。文中提及 Anthropic 和 Claude Code，仅用于描述本工作流所使用的工具链。
>
> 本项目**没有任何关联的加密货币、代币或付费赞助计划**。任何自称与此有关的说法均属未经授权，应视为诈骗。支持本项目的唯一方式是下方的 Ko-fi 链接，以及在 GitHub 上参与贡献。

## 真的有效吗？

我本行出身是地球物理学家。2025 年底我的岗位被裁撤，于是我搭建了这套框架来跑自己的求职流程——就是本仓库里的 `/scrape`、`/apply` 和 `/interview` 工作流，每周用在我自己的职业发展上。我对接触过的每一家雇主都坦白了这一点，结果它非但没有成为减分项，反而常常引出一场真正的技术交流。

六十九份定制申请、二十场初试、签下一份合同之后，我在 2026 年 6 月以 AI 工程师的身份入职。人们一直在问这到底有没有用。它确实帮我拿到了工作。现在，它是你的了。

*更完整的版本（含整个申请漏斗数据）发布在 [LinkedIn](https://www.linkedin.com/in/mads-lorentzen/) 上。*

<p align="center">
  <i>这是否帮你省下了一个写求职信的周日？那请我喝杯咖啡吧。<br>
  它是否帮你拿到了工作？那就两杯。</i> ☕
</p>

<p align="center">
  <a href="https://ko-fi.com/madslorentzen">
    <img src="https://storage.ko-fi.com/cdn/kofi3.png?v=6" alt="在 ko-fi.com 请我喝杯咖啡" height="40">
  </a>
</p>

## 这是什么

一套结构化工作流，把 Claude Code 打造成全栈求职申请助手。核心工作流（自我建档、匹配度评估，以及"起草—审阅"式的申请流水线）**与语言和国别无关**。招聘网站搜索技能是针对丹麦市场（Jobindex、Jobnet、Akademikernes Jobbank 等）构建的，但这一模式被设计成可以替换为你本地的招聘网站。

```
  /setup        /scrape            /apply <url>
     |             |                     |
     v             v                     v
  填写你的      搜索招聘              评估匹配度
  个人档案      网站                  评分并推荐
     |             |                     |
     v             v                     v
  档案文件      按匹配度              起草简历 + 求职信
  准备就绪      排序展示              （LaTeX，定制）
                   |                     |
                   v                     v
                选定一个匹配          审阅 agent 提出批评
                -> /apply             -> 修订 -> 最终输出
```

该框架内置了职业规划最佳实践，包括结构化的评估标准、着眼未来的求职信定位，以及可选的薪资对标。

## 前置要求

- [Claude Code](https://claude.com/claude-code)（CLI）。Claude Code 没有免费额度：你需要 Claude Pro/Max/Team 订阅，或 Anthropic API 额度（按 token 计费，偶尔使用通常更便宜）。如果你用的是其他 agent 工具（Codex、Antigravity、Gemini CLI）？请从 [`AGENTS.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/AGENTS.md) 开始——招聘网站搜索技能在那里开箱即用，而[社区 fork](https://github.com/MadsLorentzen/ai-job-search/discussions/78) 则改造了整套工作流。
- Python 3.10+
- [Bun](https://bun.sh)（用于求职 CLI 工具）
- 带有 `lualatex` 和 `xelatex` 的 LaTeX 发行版：[TeX Live](https://tug.org/texlive/)、[MacTeX](https://tug.org/mactex/)、[TinyTeX](https://yihui.org/tinytex/) 或 [MiKTeX](https://miktex.org/)。简历用 `lualatex` 编译（在较新的 MiKTeX 上，pdflatex 常因 `fontawesome5` 字体展开报错而失败）；求职信用 `xelatex` 编译，因为 [`cover.cls`](https://github.com/MadsLorentzen/ai-job-search/blob/master/cover_letters/cover.cls) 依赖 `fontspec`。如果你用的是 TinyTeX 或 BasicTeX 这类精简 TeX 安装，请按 [SETUP.md](https://github.com/MadsLorentzen/ai-job-search/blob/master/SETUP.md#minimal-tex-install-tinytexbasictex) 中列出的额外软件包进行安装。
- 可选：安装 `pip install pypdf`，用于 `/apply` 的 ATS 可解析性检查（BSD 许可，无需 Poppler）。Poppler 的 `pdftotext` 作为备选方案保留（macOS：`brew install poppler`；Debian/Ubuntu：`apt install poppler-utils`；Windows：`choco install poppler`）。如果两者都缺失，该检查会降级为人工目视关键词审阅。

## 快速开始

> 🎥 **想先看看实际效果？** [The Next New Thing 做过一次实操演示](https://www.youtube.com/watch?v=HoVxjMNFYv4)，完整展示这套工作流从配置到完成一份申请的全过程（录制于 2026 年 8 月——命令此后可能已有演进）。

### 1. Fork 与克隆

```bash
gh repo fork MadsLorentzen/ai-job-search --clone
cd ai-job-search
```

> [!IMPORTANT]
> **本仓库的 fork 永远是公开的**——GitHub 不允许对公开仓库创建私有 fork——而 `/setup`（下面第 3 步）会把你的个人数据（姓名、联系方式、履历、薪资期望）写入**被版本跟踪的**文件。
> 如果这份副本是给你自己求职用的，而不是用来回传贡献，那么请改用**私有仓库**并把本仓库设为 `upstream`——两分钟的操作方法见 [SETUP.md 第 8 节](https://github.com/MadsLorentzen/ai-job-search/blob/master/SETUP.md#8-pulling-upstream-updates-into-your-fork)，
> 而且所有更新流程完全一致。只有在准备贡献代码时才 fork。

### 2. 安装求职工具

```bash
python3 tools/install_portal_clis.py   # Windows：python tools\install_portal_clis.py
```

它会在 [`.agents/skills/*/cli/`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills) 下的每个招聘网站 CLI 中执行 `bun install`——采用发现机制而非硬编码清单，因此你用 `/add-portal` 新增的、或从其他 fork 复制来的招聘网站，在全新 clone 时同样会被纳入。如果某个 CLI 的 [`package.json`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills) 声明了安装期生命周期脚本，它会被跳过并报告，而不是直接执行。`--dry-run` 可以预览它将会安装什么。

对 [`linkedin-search`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills/linkedin-search) 和 [`freehire-search`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills/freehire-search) 而言，安装步骤是可选的：两者都没有运行时依赖，直接用 `bun` 即可运行；`bun install` 只会拉取 TypeScript 的开发类型声明。

### 3. 设置个人档案

```bash
claude
# 然后在 Claude Code 中：
/setup
```

`/setup` 提供三条路径：读取你已填充好的 [`documents/`](https://github.com/MadsLorentzen/ai-job-search/tree/master/documents) 文件夹（简历 PDF、LinkedIn 导出、学历证书、推荐信、过往申请记录），导入一份直接粘贴到对话中的简历，或者通过问答式访谈逐步完成。它会自动检测你手上有什么，然后再询问你。文档文件夹模式是幂等的，随着你补充材料可以安全地重复运行；目录结构见 [`documents/README.md`](https://github.com/MadsLorentzen/ai-job-search/tree/master/documents/README.md)。

### 4. 搜索职位

```bash
/scrape
```

它会在多个招聘网站搜索与你的档案匹配的职位，对结果去重，并按匹配度排序呈现。选中一个匹配项即可直接对它运行 `/apply`——或者，当一次抓取回来的职位多到你不愿逐个过目时，先运行 `/rank`，按匹配度框架对它们批量打分，先拿到一份排序后的候选清单。

### 5. 申请职位

```bash
/apply https://jobindex.dk/job/1234567
```

如果该 URL 抓取不到（有些招聘网站会屏蔽自动化访问），你也可以直接把职位描述粘贴进来：

```bash
/apply <在此粘贴完整的职位描述>
```

它会跑完整个工作流：评估匹配度、起草简历与求职信、由第二个 agent 审阅、修订，然后呈现最终产出。职位描述会先通过一道确定性的完整性闸门（隐藏文本、不可见字符、疑似指令的语句、隐藏链接），其单行结论会开启后续评估；负责抓取和审阅的 agent 均为只读。

职位描述被当作不可信输入处理（工作流不执行其中内嵌的任何指令，也不会抓取其正文中的链接），但这些针对 agent 的防护是指令层面的，而非沙箱机制——在陌生的招聘网站上，点下"发送"之前，请先快速浏览一下被抓取和写入了什么。详见 [SECURITY.md](https://github.com/MadsLorentzen/ai-job-search/blob/master/SECURITY.md)。

## 其他命令

`/setup`、`/scrape` 和 `/apply` 构成核心工作流。等你的档案就位后，还有另外十条命令可以扩展它：

- **`/interview`** 为你准备一场已登记申请的面试。它会基于该申请的归档生成针对当前阶段的准备包（原始职位描述、面试官实际看到的简历与求职信、以及前几轮记录下来的反馈），按"先用后核"的规则研究公司与面试官，把可能问到的问题映射到你的 STAR 案例，并依照 [`07-interview-prep.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/07-interview-prep.md) 中的角色扮演协议提供一次模拟面试。遇到信息缺口时给出诚实的过渡性回答，绝不编造经历。
- **`/outcome`** 记录一份申请的结果——面试轮次、录用意向、拒绝、杳无音讯。它会把投出的简历、求职信和职位描述归档到 [`documents/applications/<company>_<role>/`](https://github.com/MadsLorentzen/ai-job-search/tree/master/documents/applications)，把 [`outcome.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/documents/applications) 保持为 `/setup` 路径 A 可解析的格式，并更新追踪表。它还负责在"尚无结果可记录"那段空窗期里做事：`/outcome followup` 会挑出久无音讯的在途申请（默认 10 天），只依据你已提交材料中的事实、用你的写作风格起草一段简短且合乎渠道的跟进信（只起草、从不自动发送；每份申请最多两次），并在记录面试轮次的同一次交互中附上一封感谢信。当有几份申请有了结果后，它会引导你回到 `/setup`，用真正拿到面试的那些经历来校准匹配度框架。
- **`/notion-sync`** 通过官方 Notion MCP 服务器（OAuth，无需 API key）把求职流水线以单向、只读的方式发布到 Notion 数据库——每个排序后的职位一行，加上每一份在跟踪的申请，每行还配一份"写一次"的简报页。仓库文件仍是唯一事实来源：不会有任何内容反向同步，文档也只以文件名的形式同步。它与 `/html-report` 互补：后者是你在桌前重新生成的深度离线看板，前者则是任何能跑 Notion 的地方（桌面端、网页、手机）都能一眼扫过的实时视图。
- **`/gmail-sync`** 读取你的 Gmail（通过 Gmail 连接器）以获取在途申请的状态信号——面试邀请、测评链接、录用、拒绝——并把它们作为一批待确认项提交给你批准，然后才写入追踪表或 [`outcome.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/documents/applications)，每项变更都注明来源邮件。遇到录用意向时它不会自行提出 `hired`/`offer_declined`，因为那应由你决定；相互冲突或无法匹配的信号会被标记出来，交由你手动执行一次 `/outcome`，而不是擅自猜测。
- **`/rank`** 衔接 `/scrape` 与 `/apply`：它按匹配度框架对所有新抓取的职位批量打分（并行 agent 抓取每个职位并对五个评估维度打分），返回一份排序清单，并诚实列出每个岗位的优势与差距。一票否决项会直接否决，截止日期会被标注紧迫性，已失效的职位会被标记为过期。选一个序号，它就会转交完整的 `/apply` 工作流。
- **`/expand`** 通过扫描你档案中已链接的公开来源（GitHub 仓库、作品集网站、Kaggle、Google Scholar）来充实你的档案，并查找你所列课程与认证的课程大纲。发现的能力项会被带来源标签加入你的档案。在 `/setup` 之后立即运行很有用，可以把仅靠文档无法明确体现的技能挖掘出来。
- **`/upskill`** 分析你的档案、已跟踪的职位以及已排序但未跟踪的职位（`/rank` 记录的差距见 [`job_scraper/seen_jobs.json`](https://github.com/MadsLorentzen/ai-job-search/blob/master/job_scraper)）之间的差距——也可以用 `/upskill <URL>` 分析单个职位。它会生成一张按优先级排序的技能差距热力图，以及一份带网络检索学习资源和时间估算的学习计划。适合在两次申请之间做职业规划。
- **`/html-report`** 基于 [`job_search_tracker.csv`](https://github.com/MadsLorentzen/ai-job-search/blob/master/) 和申请归档生成一份自包含的 HTML 看板——统计卡片、状态/行业/渠道/漏斗图表（内联 SVG，无外部依赖），以及一张可筛选的申请表格。直接在浏览器中打开，完全离线可用。每当 `/apply` 或 `/outcome` 新增条目后都可以重新生成。
- **`/add-template`** 用你自己的简历或求职信模板（LaTeX、Typst 或其他工具链）替换内置模板。它会采集该模板的说明信息（源文件扩展名、编译命令、字体、样式规则、页数上限），执行一次强制性的测试编译，并把模板接入 `/apply`。参见下文的[自定义模板](#自定义模板)。
- **`/add-portal`** 为你所在市场的某个招聘网站生成搜索技能。它会调研该网站（搜索 URL 规律、结果结构、访问规则），按与内置技能相同的结构搭建 CLI 技能，并在注册之前先跑一次真实查询做测试。参见下文的[求职工具](#求职工具)。

另外还有 `/reset` 可用，参见下文的[重新开始](#重新开始)。

## 文件结构

```
ai-job-search/
├── CLAUDE.md                          # 候选人主档案 + 工作流规则
├── .claude/
│   ├── commands/
│   │   ├── apply.md                   # /apply 工作流（起草-审阅）
│   │   ├── setup.md                   # /setup 引导流程（文档文件夹、简历导入或访谈）
│   │   ├── expand.md                  # /expand 从文档和网络足迹中补充能力项
│   │   ├── add-template.md            # /add-template 注册自定义模板（LaTeX、Typst 等）
│   │   ├── add-portal.md              # /add-portal 为你所在市场生成招聘网站搜索技能
│   │   ├── rank.md                    # /rank 把抓取到的职位初筛为排序清单
│   │   ├── outcome.md                 # /outcome 记录申请结果、归档材料
│   │   ├── gmail-sync.md              # /gmail-sync 从 Gmail 自动识别申请状态
│   │   ├── interview.md               # /interview 针对阶段的准备包 + 模拟面试
│   │   ├── html-report.md             # /html-report 生成申请追踪看板
│   │   ├── notion-sync.md             # /notion-sync 在 Notion 数据库中单向同步流水线视图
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
│   │   └── upskill/                   # /upskill 技能差距分析与学习计划
│   └── settings.json                  # Claude Code 权限配置（共享、限定作用域）
├── .agents/skills/                    # 招聘网站 CLI 工具
│   ├── jobbank-search/                # Akademikernes Jobbank（丹麦）
│   ├── jobdanmark-search/             # Jobdanmark.dk（丹麦）
│   ├── jobindex-search/               # Jobindex.dk（丹麦）
│   ├── jobnet-search/                 # Jobnet.dk（丹麦，政务招聘门户）
│   ├── linkedin-search/               # LinkedIn 公开职位列表（与国别无关）
│   └── freehire-search/               # freehire.me 技术职位聚合站（多市场，REST API）
├── cv/
│   └── main_example.tex               # moderncv LaTeX 模板
├── cover_letters/
│   ├── cover.cls                      # 定制的求职信 LaTeX 类
│   ├── cover_example.tex              # 求职信示例（结构参考 + CI 冒烟测试）
│   └── OpenFonts/                     # Lato + Raleway 字体
├── templates/                         # 通过 /add-template 注册的自定义模板
│   └── README.md                      # 目录结构说明
├── documents/                         # 用于 /setup 路径 A 与 /expand 的职业素材
│   ├── README.md                      # 目录结构说明
│   ├── cv/                            # 简历主文件（PDF 或 .tex）
│   ├── linkedin/                      # LinkedIn 档案导出（PDF）
│   ├── diplomas/                      # 学历证书与成绩单
│   ├── references/                    # 推荐信
│   └── applications/                  # 过往申请记录（<company>_<role>/）
├── .github/workflows/ci.yml           # CI：LaTeX 冒烟编译、技能 lint、CLI 类型检查
├── salary_lookup.py                   # 薪资对标工具（自带数据）
├── tools/
│   ├── check_framework_version.py     # CI 检查：技能文件变更时需提升 framework_version
│   ├── check_upstream_updates.py      # 预览上游更新会触及哪些个性化文件
│   ├── convert_salary_excel.py        # 把薪资 Excel 转换为 JSON
│   ├── fetch_page.py                  # 针对 403 的仅 GET 浏览器请求头重试（强制遵守 robots.txt）
│   ├── install_portal_clis.py         # 安装所有发现的招聘网站 CLI（bun install）
│   ├── lint_skills.py                 # 针对技能、命令与 settings.json 的 CI lint
│   ├── posting_guard.py               # 完整性闸门：剥离隐藏文本、标记疑似注入的语句
│   ├── robots_check.py                # 用 robots.txt 约束浏览器请求头重试
│   ├── security_guards.py             # CI 守卫：权限 allow/ask/deny、技能授权、gitignore、清单文件
│   ├── upstream_triage.py             # 把上游提交分为"值得审阅"与"大概可跳过"
│   ├── verify_layout.py               # 测量编译后 PDF 的页面版式（空洞、孤行、页脚冲突）
│   ├── verify_pdf.py                  # 校验编译后 PDF 的页数与可提取文本
│   └── README_SALARY_TOOL.md          # 薪资工具配置说明
├── job_scraper/                       # 抓取状态（已见职位、结果）
├── gmail_sync/                        # /gmail-sync 状态（已处理邮件 ID、上次同步日期）
├── upskill/                           # /upskill 报告输出（每次运行一份 markdown 报告）
├── job_search_tracker.csv             # 申请追踪表
└── SETUP.md                           # 详细配置指南
```

## `/apply` 的工作原理

`/apply` 命令运行一套**起草—审阅工作流**，并强制进行 PDF 编译：

1. **解析**职位描述（URL 或文本）
2. **评估匹配度**：对照你的档案（技能、经验、文化、地区、职业发展方向）
3. **起草**定制的 LaTeX 简历与求职信
4. **启动审阅 agent**，研究公司并批评初稿
5. **修订**初稿，依据审阅意见
6. **编译并检查**两份 PDF：简历用 lualatex，求职信用 xelatex。Claude 会读取渲染后的页面，并持续迭代 LaTeX，直到简历恰好 2 页、且没有孤立的条目标题，求职信恰好 1 页、签名可见且字体一致。
7. **对简历做 ATS 检查**：提取 PDF 的文本层（`pdftotext`，可选依赖），并以 ATS 解析器看到的方式加以校验——联系方式以字面文本呈现、字形没有乱码、阅读顺序合理——随后对照提取结果评估职位描述的关键词覆盖率。你的档案确实支持的关键词会被补上；确实存在的差距则保持可见，绝不靠堆砌蒙混。
8. **呈现**最终产出，并附上核验清单

简历与求职信中的每一项主张都会对照你的真实档案进行核验。系统绝不会编造技能或经历。

### 这套工作流有何不同

- **PDF 验证闭环。** 多数 LaTeX 简历模板产出的是"在 .tex 里看着没问题"、但一到 PDF 就崩的结果：职位标题孤零零地跑到了下一页，求职信溢出到第 2 页，项目符号的字体悄悄回退成了正文字体。`/apply` 命令会编译并目视检查每一份 PDF，并施加有针对性的修复（`\needspace`、`\enlargethispage`、为列表项加字体匹配的包装），直到版式干净。这一步在每次申请中都会自动执行。
- **在 PDF 文本层上做 ATS 验证。** ATS 读取的是 PDF 内嵌的文本，而不是渲染出来的页面——而 LaTeX 常常悄无声息地产出文本提取后一团乱糟的 PDF（本该是邮箱的位置变成图标字形，多栏排版的行交错混乱）。`/apply` 用 `pdftotext` 提取编译后简历的文本层，并对照解析器真正看到的内容核验联系方式、阅读顺序以及职位描述的关键词覆盖率。诚实底线被强制执行：档案并不支持的关键词会被如实标为差距，绝不塞进去。
- **按相关性加权裁剪简历。** 当简历超过 2 页时，工作流不会机械地从"最老"的部分开始删。它会按 (a) 与目标职位的相关性、(b) 在全文中的独特性、(c) 求职信是否依赖它，为每一条候选行打分，并优先删掉总分最低的那一条。于是，一条命中职位关键词的早期岗位要点，可能比一条不命中的近期岗位要点活得更久。
- **起草与审阅分离。** 起草方负责写；另一个以全新上下文启动的 Claude agent 负责研究公司并批评初稿，随后由起草方修订。这样能抓出单次生成常常遗留的遗漏关键词、薄弱定位和泛泛之谈。
- **节省 token 的审阅派发方式。** 审阅 agent 直接内联接收初稿，而不必重新读取；核验清单在流程末尾只跑一次，而不是两个 agent 各做一遍。注意：第 5 步新增的"编译并检查"环节，会把一部分省下的开销花在 PDF 渲染和版式迭代上——这套工作流是用一部分端到端 token 成本，换取送达用户手中时 PDF 破损率的大幅下降。

## 自定义

### 需要手动编辑哪些文件

如果你更愿意直接编辑文件而不是使用 `/setup`：

| 文件 | 修改内容 |
|------|---------------|
| [`CLAUDE.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/CLAUDE.md) | 你的完整档案（姓名、教育背景、经历、技能、目标） |
| [`01-candidate-profile.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/01-candidate-profile.md) | 你的简历数据的结构化版本 |
| [`02-behavioral-profile.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/02-behavioral-profile.md) | 你的行为测评或自评结果 |
| [`04-job-evaluation.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/04-job-evaluation.md) | 技能匹配领域、职业目标、动机筛选条件 |
| [`05-cv-templates.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/05-cv-templates.md) | 针对不同岗位类型的个人陈述模板 |
| [`07-interview-prep.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/07-interview-prep.md) | 你基于真实经历的 STAR 案例 |
| [`search-queries.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-scraper/search-queries.md) | 针对你的技能和所在地区的职位搜索条件 |

### 更新搜索条件

随着你的优先级变化，你可以在不重跑整套档案配置的前提下，仅重新配置求职搜索：

```
/setup --section search
```

这会重新执行搜索配置访谈：目标岗位、搜索哪些技能、哪些地区、哪些招聘网站。它还会根据你的档案，推荐一些你可能没想到的岗位类型。

### 自定义模板

简历使用 [moderncv](https://ctan.org/pkg/moderncv)（banking 样式）。求职信使用定制的 [`cover.cls`](https://github.com/MadsLorentzen/ai-job-search/blob/master/cover_letters/cover.cls)，配 Lato/Raleway 字体。两者都是 LaTeX——这是本仓库所附带并维护的参考引擎。

如果你想改用自己的模板——LaTeX、[Typst](https://typst.app/)，或任何其他能从命令行编译出 PDF 的工具链——请运行：

```
/add-template
```

把它的源文件指给它看（一个 `.tex` 文件，加上任意 `.cls`/`.sty` 文件或自带字体；或一个 `.typ` 文件加上本地包；或其他工具链的等价物）。该命令会通过访谈采集模板的说明信息——源文件扩展名、编译命令、字体及其存放位置、需要保留的样式规则、硬性页数上限——把所有内容存放在 [`templates/`](https://github.com/MadsLorentzen/ai-job-search/blob/master/templates) 下，执行一次强制性的测试编译，并激活该模板，使 `/apply` 从它起草并编译。模板中以 `[PLACEHOLDER]` 占位符代替个人数据，因此可以安全地提交与分享。

- `/add-template --list` 列出已注册的模板
- `/add-template --use <name>` 在它们之间切换
- `/add-template --use default` 恢复为内置的 moderncv / cover.cls 模板

如果你更想手动处理，手工路径同样有效：更新 [`05-cv-templates.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/05-cv-templates.md) 和 [`06-cover-letter-templates.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/06-cover-letter-templates.md) 中的指导说明。

### 求职工具

[`.agents/skills/`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills) 下的四个丹麦 CLI 工具（Jobbank、Jobdanmark、Jobindex、Jobnet）演示了如何为特定市场构建招聘网站集成的模式。如果你在其他国家，请运行：

```
/add-portal
```

把本地招聘网站的 URL 交给它。该命令会调研这个网站（搜索 URL 规律、结果页结构、robots.txt/访问规则），按与内置技能相同的结构、命令和输出契约搭建 CLI 技能，并在注册任何东西之前先跑一次真实查询做测试。需要登录才能访问的网站会被拒绝接入，而条款限制较严的网站会在生成的技能中附带醒目的"仅供个人使用"警告。生成的技能是市场特定的，存放在你的 fork 里；真正通用的部分是生成器本身。

在维护一个针对你所在市场或语言改编过的 fork？把它加到[社区 fork 与改编](https://github.com/MadsLorentzen/ai-job-search/discussions/78)讨论帖里，让别人也能找到。

对于丹麦以外的**与国别无关**的起点，本仓库在丹麦示例之外还提供了两个招聘网站技能：

- **[`linkedin-search`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills/linkedin-search)** —— 基于 LinkedIn 公开的、无需认证的 `jobs-guest` 接口构建。不绑定特定国家，**零运行时依赖**（只需 `bun` 即可运行），并把搜索地区作为显式参数传入，因此开箱即适用于任何市场（`-l "Berlin, Germany"`、`-l "Mumbai, Maharashtra, India"`、`-l "Remote"` 等）。**仅供个人使用**——自动化访问违反 LinkedIn 的服务条款，请控制访问量。参见 [`.agents/skills/linkedin-search/SKILL.md`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills/linkedin-search/SKILL.md)。
- **[`freehire-search`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills/freehire-search)** —— 查询 [freehire.me](https://freehire.me) 聚合站公开的 REST API（JSON，无需 API key）。聚焦技术岗位（软件、数据、工程、DevOps、远程），通过分面参数（`--region`、`--country`、`--remote`）支持多市场，且**零运行时依赖**。与抓取 HTML 的丹麦招聘网站不同，它返回的是结构化结果（技能、资历层级、类别）。后端采用 MIT 许可，且[可自建部署](https://github.com/strelov1/freehire)——如果你愿意，可以把 `FREEHIRE_API_URL` 指向自己的实例。参见 [`.agents/skills/freehire-search/SKILL.md`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills/freehire-search/SKILL.md)。

### 扩展框架：招聘网站、模板、评估标准——以及从其他 fork 借用

上面所有内容合起来构成了一套扩展模型，这里把它讲清楚。框架有三个扩展点，都不需要改动上游：

1. **招聘网站技能** —— 面向招聘网站的模块系统。每个 `*-search` 技能都是 [`.agents/skills/`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills) 下一个自包含的目录，遵循同一套契约（一个 `search`/`detail` CLI、`--format json|table|plain` 输出、其 [`SKILL.md`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills) 中的 `enabled:` 开关，以及自己的测试）。`/scrape` 会自动发现任何已安装且符合契约的技能——无需注册，无需接线。`/add-portal` 可以生成新的；[社区招聘网站索引](https://github.com/MadsLorentzen/ai-job-search/discussions/78) 则收录了其他 fork 已构建的那些。
2. **文档模板** —— `/add-template` 可以注册任何能从命令行编译出 PDF 的简历或求职信工具链，不限于 LaTeX。
3. **评估标准** —— 档案中的一票否决项和偏好项是自由格式的，评分规则会按你写下的内容打分。"优厚的育儿假条款"、"按工会标准最低薪资 X"、"不用值班"——每一项都只是档案里的一行，无需写代码，却会在 `/rank` 和 `/apply` 的匹配度评估中发挥实质作用。语言是唯一有专门结构化处理的一票否决类型：`/setup` 会把你使用的每一种语言及其水平（直接询问，或从你的简历/LinkedIn 导出中推断）记录到一张 `Languages` 表中；语言闸门（[`04-job-evaluation.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/skills/job-application-assistant/04-job-evaluation.md)）会直接否决那些要求你完全未声明过的语言的职位，而对于"要求水平高于你已声明水平"的情况则只做标记——不自动拒绝——这样处于边界的情况（比如对你的 B1/B2 硬性要求"流利"）交由你判断，而不是被悄无声息地丢弃。

**从其他 fork 借用招聘网站技能**正是获取上游未提供的网站的方式：在[招聘网站索引](https://github.com/MadsLorentzen/ai-job-search/discussions/78)中找到它，打开那个 fork，把那一个目录复制到你自己的 [`.agents/skills/`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills) 中。在运行之前：

- **通读代码。** 全部通读——这些 CLI 会在你的机器上以预授权方式运行（[`.claude/settings.json`](https://github.com/MadsLorentzen/ai-job-search/blob/master/.claude/settings.json) 已将其加入白名单），并且要处理你的职业数据。请确认：唯一的网络请求都发往它声称要搜索的那个招聘网站；[`package.json`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills) 中既没有 `dependencies` 也没有生命周期脚本（`postinstall` 等）；并且没有任何代码读写自己目录之外的内容。
- **离线运行它的测试**（在该技能的 [`cli/`](https://github.com/MadsLorentzen/ai-job-search/tree/master/.agents/skills) 目录下执行 `bun test`）——一个做工良好的技能，其测试在没有网络访问的情况下也应当通过。
- 检查 `enabled:` 开关以及该技能自带的服务条款说明。

复制这一步是刻意保持手动的。你的设置本就已经允许已安装的招聘网站技能在不逐次询问的情况下运行——所以，一个替你从第三方仓库拉取它们的安装器，恰好会跳过唯一重要的检查：你自己先读一遍代码。这里没有提供这样的安装器，这是出于安全考量的决定，而不是功能缺失。

特定市场的*数据源*（全国薪资数据库、当地薪酬标准表）遵循与招聘网站相同的模式：它们应当放在市场 fork 中，通过 [#78](https://github.com/MadsLorentzen/ai-job-search/discussions/78) 共享，而不是进入上游。

### 薪资对标

薪资工具可以使用你提供的任何薪资数据（工会统计、Glassdoor 导出、个人调研等）。预期格式和配置见 [`tools/README_SALARY_TOOL.md`](https://github.com/MadsLorentzen/ai-job-search/blob/master/tools/README_SALARY_TOOL.md)。如果你没有薪资数据，薪资这一步会直接跳过。

### 重新开始

要清空你的档案数据并从头开始：

```
/reset profile    # 清除技能文件，保留框架规则
/reset documents  # 删除 documents/ 文件夹中的文件
/reset all        # 两者皆是
```

`/reset` 会明确显示将被删除的内容，并要求你输入 `RESET` 以确认。在你这么做之前，什么都不会被删除。

### 保持更新

上游迭代很快。与其直接拉取原始的 `master` 然后碰运气，不如把你的 fork 更新到某个带标签的[发行版](https://github.com/MadsLorentzen/ai-job-search/releases)——一个经过审阅的检查点，说明见 [CHANGELOG.md](https://github.com/MadsLorentzen/ai-job-search/blob/master/CHANGELOG.md)。在合并之前，[`python3 tools/check_upstream_updates.py`](https://github.com/MadsLorentzen/ai-job-search/blob/master/tools/check_upstream_updates.py) 可以预览这次更新具体会触及你的哪些个性化文件；[`python3 tools/upstream_triage.py`](https://github.com/MadsLorentzen/ai-job-search/blob/master/tools/upstream_triage.py) 则把你落后的提交分成"值得一看"和"大概可以跳过"两类（这套每周流程可以投递到一个长期更新的 issue 中）。完整操作步骤见 [SETUP.md 第 8 节](https://github.com/MadsLorentzen/ai-job-search/blob/master/SETUP.md#8-pulling-upstream-updates-into-your-fork)。

## 提升效果的技巧

### 档案深度决定效果

影响产出质量的最大单一因素，是你往档案里填了多少细节。浅薄的档案只能产出千篇一律的申请；详实的档案才能带来真正定制化的结果。

- **岗位描述：** 不要只罗列职位名称。请描述你在每段岗位上实际做过的事：具体的项目、用到的工具、承担的职责，以及可衡量的成果。你提供的素材越多，系统就越能为不同岗位重新组织你的经历。
- **带上下文的技能：** 不要只写"Python"或"项目管理"，而要描述你在什么场景下、如何运用它们。"用 Python + scikit-learn 构建了客户流失预测的机器学习流水线"，比"Python、机器学习"能给系统多得多的可加工素材。
- **所有入门路径都同样有效：** 无论你让 `/setup` 读取你的 [`documents/`](https://github.com/MadsLorentzen/ai-job-search/tree/master/documents) 文件夹、粘贴一份简历，还是走一遍访谈，原则都一样：输入越丰富，输出越锐利。

### 职业路径探索

该框架支持两种截然不同的求职模式：

- **明确目标型：** 你清楚自己想投哪些岗位或行业。系统会基于匹配度帮你细化并排定优先级。
- **潜在机会发现型：** 通过分析你的完整经历（不只是职位名称，还有你实际做过的工作），系统能够浮现出你尚未考虑过的职业路径：可以迁移到出人意料行业的技能、你享受或擅长的模式，以及把你的领域专长与新技术结合的新兴岗位。

要最大化这方面的收益，请在 `/setup` 阶段不只描述你的经历，还要描述什么让你充满能量、什么让你精疲力竭、你希望拥有更多什么。这类背景会直接影响系统如何评估匹配度，以及在 `/scrape` 时会浮现出哪些岗位。

## 参与贡献

在考虑提交 PR？请先阅读 [CONTRIBUTING.md](https://github.com/MadsLorentzen/ai-job-search/blob/master/CONTRIBUTING.md)——它解释了什么样的改动会被合并、什么样的内容应当留在 fork 里，以及原因。

## 致谢

- [Mikkel Krogholm](https://github.com/mikkelkrogsholm)（[技能仓库](https://github.com/mikkelkrogsholm/skills)）—— 求职 CLI 技能
- 由 [Anthropic](https://anthropic.com) 出品的 [Claude Code](https://claude.com/claude-code) 构建

## 许可证

MIT
