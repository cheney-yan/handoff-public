window.D = {
oneLiner: 'Lauren Tan（网名 poteto，React 核心团队 / React Compiler 维护者）的 Cursor 插件，现已官方支持 Claude Code。目标不是让 AI 写得更快，而是让单个 agent 把活干扎实、交出真实运行证据，然后才敢并行。',
stats: [
 {n:'60',l:'skills（36 个命令 + 24 条原则）'},
 {n:'22',l:'playbooks（poteto-mode 的路由目标）'},
 {n:'179',l:'次提交，2026-05-23 → 12-05'},
 {n:'0.15.51',l:'当前版本，MIT'},
 {n:'21,989★',l:'所在仓库 cursor/plugins（几十个插件共享）'},
 {n:'2',l:'子代理：poteto-agent、Comment Sicko'}
],
layers: [
 {n:'L1',t:'入口：/poteto-mode',d:'读你的任务 → 挑一本 playbook → 把步骤原样复制进 todo → 按步骤路由到其他 skill',
  x:'<b>你平时只需要记这一个命令。</b> SKILL.md 只有 110 行，但它内联了 24 条原则的一行索引，并规定了"非协商项"：第一条消息先复述目标和最小改动；代码先说数据形状；跨函数边界→architect；并行→swarm；比稿→arena；争议设计→interrogate；任何回复→unslop；测得的数字→benchmark-checklist。<br><br>另有 <code>/poteto-help</code>（不知道用哪个时问它）和 <code>/automate-me</code>（从你自己的聊天记录里长出一个 &lt;你&gt;-mode）。'},
 {n:'L2',t:'22 本 playbook',d:'investigation / bug-fix / perf / feature / refactoring / prototype / arena… 每本是一张带证据要求的步骤清单',
  x:'playbook 住在 <code>skills/poteto-mode/playbooks/*.md</code>。分四组：<b>理解</b>（investigation、runtime/trace forensics）、<b>改代码</b>（bug-fix、feature、refactoring、perf、hillclimb、prototype、visual-parity）、<b>流程</b>（opening-a-pr、babysit、shipping、multi-phase-plan、session-pickup、pause-safely、worktree-cleanup）、<b>无人值守</b>（autonomous-run、autopilot-full、autopilot-stack）。还有 authoring-a-skill 和 eval 两本"元" playbook。每本结尾都规定 <b>Reply</b> 要包含什么证据。'},
 {n:'L3',t:'36 个单点 skill（原语）',d:'how / why / architect / arena / swarm / interrogate / correct / create-verification-skill / unslop…',
  x:'可以单独敲，也被 playbook 调用。按用途：<b>动手前</b> in-your-own-words、reframe、sharpen、recall；<b>读懂代码</b> how、why、teach；<b>设计</b> architect、arena、prototype（playbook）；<b>并行</b> swarm；<b>验证</b> create/maintain-verification-skill、create/maintain-formal-verification-skill、statechart、blast-radius、benchmark-checklist、interrogate、tdd；<b>纠偏</b> correct、no-prose、reflect、automate-me；<b>写字</b> unslop、technical-writing、no-comments、bro、ketchup；<b>杂项</b> make-bot-ui、setup-pstack、show-me-your-work、figure-it-out、typescript-best-practices。'},
 {n:'L4',t:'24 条原则',d:'每条一个 SKILL.md；索引内联在 poteto-mode，触发到哪条才读全文',
  x:'分五组：核心 10（laziness-protocol、foundational-thinking、subtract-before-you-add、build-the-lever…）、架构 6（model-the-domain、type-system-discipline、boundary-discipline…）、验证 5（prove-it-works、fix-root-causes、sequence-verifiable-units、test-behavior-not-implementation、explain-the-number）、委派 2（guard-the-context-window、never-block-on-the-human）、元 1（encode-lessons-in-structure）。回复里必须点名"哪条原则改变了哪个决策"，而且只能引用这个 session 真读过全文的原则。'}
],
flow: [
 {who:'你',what:'/poteto-mode 这个 PR 有个 bug：空闲时滚动每 750ms 漂一次。先复现，再修，再验证。',ev:'README 里的原话示例。注意是目标 + 验收标准，不是步骤。'},
 {who:'poteto-mode · 路由',what:'匹配到 bug-fix playbook，把 6 步原样复制进 todo',ev:'SKILL.md：“matches your task to a playbook and opens a todo list whose first items are its steps, copied in verbatim.”',q:'1 Reproduce  2 Binary-search  3 Plan the fix  4 Verify same surface  5 Stage commits  6 Opening a PR'},
 {who:'第一条回复',what:'先复述目标和"能满足它的最小改动"，然后开工',ev:'非协商项第一条：“First message → restate the user\'s goal and the smallest change that meets it, then proceed.”'},
 {who:'步骤 1 · 复现',what:'自己在真实界面上复现（control-ui / 项目的 verify skill），不让用户复现',ev:'bug-fix.md：“Reproduce it yourself on the matching surface… Ask the user only with a stated, specific reason the control surface cannot reach the target.”'},
 {who:'步骤 2 · 二分找因',what:'列假设 → 每轮选切掉最多可能性的实验 → 用运行时证据淘汰；不清楚就加日志读，不猜',ev:'“Don\'t guess.” 用 <code>why</code> 查回归历史。确认机制后才进入 architect / interrogate。'},
 {who:'步骤 3 · 计划修复',what:'跨函数边界先 architect 出类型和签名；实现交给 poteto-agent 子代理（默认 opus 5.5 xhigh）',ev:'子代理 kickoff 第一行必须是 “Read <path>/worker.md before anything else.” —— 规则只能这样传到另一个 agent。'},
 {who:'步骤 4 · 同一界面验证',what:'原复现路径现在要通过。"不确定"或换了个界面都不算过',ev:'“Unit tests show branch behavior, not bug absence.” 这是 prove-it-works 原则的落地。'},
 {who:'步骤 5 · 提交顺序',what:'失败的复现先入历史，修复叠在上面（tdd 便宜时用 tdd）',ev:'sequence-verifiable-units 原则：提交序列本身向 reviewer 证明过程。'},
 {who:'步骤 6 · 开 PR',what:'小而有序的 commit，conventional 标题，正文 ≤40 行：Why / What changed / Scope / Tradeoffs / Blast Radius / Verification',ev:'worker.md 规定正文格式；证据日志放文件或 PR 评论，正文只放链接。'},
 {who:'回复',what:'坏在哪、根因、改了什么、怎么验的；把"先失败后通过"的复现输出原样贴上',ev:'bug-fix.md Reply 段：“Paste failing-then-passing repro output verbatim.”'}
],
cf: [
 {k:'evidence',t:'完成前必须交出真实运行证据',s:'日志、截图、前后对比数据；"单测全绿"不算',bad:'agent 说"修好了"，你一启动服务就报错。这是 README 开头列的第一个痛点。'},
 {k:'structure',t:'代码库就是 agent 的记忆',s:'重复两次的错误 → 改接口 / 加类型 / 加带修复提示的 lint，而不是在 CLAUDE.md 里再写一遍',bad:'同一个低级错误今天提醒过，明天新会话照犯。文字规则对"只看到打开的几个文件、照着旁边代码抄"的 agent 无效。'},
 {k:'depth',t:'先深后宽：单 agent 可信了再并行',s:'arena / swarm / 过夜运行都建立在单个 agent 能自证之上',bad:'并行放大的是产出，不是质量：多开几个不可信的 agent 只会更快堆出半成品。README：“throughput without quality is not a goal i aspire to.”'}
],
ladder: [
 {k:'第 1 级 · 最硬',t:'架构上消灭',x:'给每份状态一个 owner、每件事一条支持路径；藏起内部实现让错误 import 根本找不到；手工同步的列表换成单一事实来源；删掉 agent 会照抄的旧写法和死代码。',ex:['例：tibo.dog 把每帧执行的热路径代码统一命名 .hot.ts —— 上下文编码进文件名，刚启动的 agent 也能看见。']},
 {k:'第 2 级',t:'类型 / lint / CI 挡住',x:'让坏状态写不出来；如果还能编译，加一条 lint，<b>报错信息直接写明该用哪个文件 / 类型 / 函数</b>。模式已经很普遍时，只对"新增"报错。',ex:['例：lint 禁止 .hot.ts 里出现对象字面量、闭包和 new，避免游戏循环卡顿。']},
 {k:'第 3 级',t:'行为测试',x:'修掉或删掉那些"行为坏了仍然通过、内部重构却失败"的测试（test-behavior-not-implementation）。',ex:[]},
 {k:'第 4 级 · 最软',t:'文档 / 规则',x:'只写判断题。因为 agent 跳过它时什么都不会失败。',ex:['correct 还要求：每条新检查拿历史上真出错的提交跑一遍，确认能拦住；并维护一张"规则 ↔ 谁在强制它"的表，无人强制的规则再犯就是重复，要升级。']}
],
dims: ['阶段','入口','核心主张','验证手段','并行/多模型','规模','适合'],
matrix: [
 {n:'pstack',阶段:'下游：写代码、验收、把错误关进仓库',入口:'/poteto-mode 路由 22 本 playbook',核心主张:'拿真实运行证据交卷；代码库即记忆',验证手段:['ok','create-verification-skill 驱动真实 UI；TLA+/Lean 形式化；blast-radius'],'并行/多模型':['ok','arena（多厂商比稿）、swarm、interrogate、过夜 autonomous-run'],规模:'60 skills / 22 playbooks / 24 原则',适合:'复杂老仓库、底层重构、想跑通自动化验收'},
 {n:'Matt Pocock skills',阶段:'上游：把模糊想法聊成规格和小票',入口:'grill-with-docs → to-spec → to-tickets → implement',核心主张:'小而可改、可组合；人深度参与写代码前的阶段',验证手段:['warn','tdd、code-review、diagnosing-bugs；无专门的真机验收生成器'],'并行/多模型':['na','不以多模型为卖点'],规模:'~20 个工程 skill + 生产力 skill（340k★ 仓库）',适合:'常规业务功能、习惯自己把控节奏'},
 {n:'Superpowers (obra)',阶段:'全流程方法论：brainstorm → plan → execute → review → finish',入口:'using-superpowers 自动触发',核心主张:'一套固定的开发方法论 + 子代理驱动开发',验证手段:['warn','verification-before-completion、systematic-debugging、TDD'],'并行/多模型':['warn','dispatching-parallel-agents、git worktrees'],规模:'15 个 skill（333k★）',适合:'想要一整套"流程接管"的人'}
],
timeline: [
 {d:'2026-05-23',t:'Add pstack plugin',x:'首次进入 cursor/plugins。几天内补上 figure-it-out、show-me-your-work、refactoring / session-pickup / trace-forensics playbook 和 build-the-lever 原则。'},
 {d:'2026-06',t:'原则与 playbook 成形',x:'pause-safely、hillclimb；sequence-verifiable-units 原则；arena 路由到"多形状"工作；recall、blast-radius；Benny 自动化包。'},
 {d:'2026-07-12',t:'create/maintain-verification-skill',x:'"最值钱的部分"诞生：为每个仓库生成项目级 verify skill + feature map。同日加 teach（how+why 合成）。'},
 {d:'2026-08-02',t:'0.13 / 0.14：一天两个版本',x:'autopilot playbooks、/no-comments + Comment Sicko、/technical-writing；bro、babysit/shipping/worktree-cleanup、ketchup 移植。'},
 {d:'2026-09-07',t:'密度与去腔调大扫除',x:'全部 skill 过一遍"density and mannered-prose"，删分号、长破折号、连接冒号——unslop 原则用在自己身上。'},
 {d:'2026-10-03',t:'/correct',x:'把"重复纠错"系统化：挖历史 → 分类 → 从架构到文档逐级消灭 → 用历史错误提交证明检查有效。'},
 {d:'2026-10-13 ~ 15',t:'动手前的刹车：in-your-own-words、sharpen',x:'同期"四条过度规定的原则改写成推理而非规则"，子代理 effort 按任务匹配。'},
 {d:'2026-10-16',t:'Claude Code 支持',x:'从生成树安装；docs/harness/claude-code.md 把 Task→Agent、readonly→Explore、.mdc→CLAUDE.md 等逐项映射；命令带 /pstack: 前缀。'},
 {d:'2026-10-18 ~ 22',t:'形式化验证线',x:'create/maintain-formal-verification-skill（TLA+ 默认）、statechart（TLA+ 画成 mermaid）。作者此时公开给 interrogate 降温：空口对抗审查烧 token，算力转去真机实测和形式化。'},
 {d:'2026-11-15',t:'新默认模型',x:'代码/判断走 opus 5.5 xhigh；fable 5.2 只在点名或两次 opus 失败后出场；评审面板 fable / opus / gemini 4 neon。how、why 合并成单文件。'},
 {d:'2026-11-23 ~ 12-04',t:'/reframe、Lean 4、/no-prose',x:'reframe 教你用行话描述需求；statechart 能编译 Lean 4 证明；no-prose 用盲测消融删掉无效的 agent 文档。当前 0.15.51。'}
],
wizard: {
 q1:{q:'你现在卡在哪个阶段？',opts:[{t:'需求还很模糊，不知道做什么',v:'up'},{t:'知道做什么，但老仓库难动 / bug 难查 / 性能差',v:'down'},{t:'想要一整套流程接管',v:'all'}]},
 q2:{q:'你更想要？',opts:[{t:'自己一步步把控',v:'ctl'},{t:'让 agent 自己闭环、过夜跑',v:'auto'}]},
 res:{
  'up-ctl':'<b>先用 Matt Pocock：</b>grill-with-docs → to-spec → to-tickets，再 implement。按微信作者的分工经验，顺手借 pstack 的 <code>in-your-own-words</code>、<code>how</code>、<code>why</code>、<code>correct</code>、<code>unslop</code> 补齐。',
  'up-auto':'<b>Matt Pocock 拆票，pstack 执行：</b>票拆好后新开会话用 <code>/poteto-mode</code> 的 feature / autonomous-run。过夜只有两条硬规矩：退出条件必须机器可判，全程 <code>/show-me-your-work</code> 写 decisions.tsv。',
  'down-ctl':'<b>pstack 单点 skill：</b>查实现用 <code>/how</code>，查原因用 <code>/why</code>，改前跑 <code>/blast-radius</code>；架构拿不准 <code>/architect</code> 或 <code>/prototype</code> 做两个能跑的原型。小活不要开 poteto-mode（它默认派子代理、拉高推理档位）。',
  'down-auto':'<b>pstack 全开：</b><code>/poteto-mode</code> + 先跑 <code>/create-verification-skill</code> 让 agent 能自己起服务、点界面、抓证据；重复错两次以上跑 <code>/correct</code>。单 agent 稳了再碰 <code>/arena</code>、<code>/swarm</code>。',
  'all-ctl':'<b>Superpowers：</b>brainstorm → plan → execute → review 一条龙，方法论固定。README 作者（Matt）的批评是这类"接管流程"的工具让流程里的 bug 难改——权衡点在这。',
  'all-auto':'<b>Superpowers 打底 + pstack 的验证线：</b>Superpowers 管流程，pstack 的 create-verification-skill / correct 管"交证据"和"关错误"。两套都不以多模型比稿为核心，需要再加 pstack 的 arena。'
 }
},
principles: [
 ['core','Laziness Protocol','偏向删除和能解决问题的最小改动。重构、估 diff 大小、想加抽象层时用。'],
 ['core','Foundational Thinking','写逻辑前先定核心类型和数据结构、脚手架与功能的顺序、并发参与者共享什么。'],
 ['core','Redesign from First Principles','把新需求当成第一天就有的基础假设来重新设计，而不是往上拼。'],
 ['core','Attack the Premise','两个以上共享同一前提的修复都没过同一道关：写下前提，直接实验证伪，再写下一个修复。'],
 ['core','Subtract Before You Add','先删死重、冗余校验、桩引用，再在更简单的底座上建。'],
 ['core','Minimize Reader Load','数一数问题到答案之间有几层、读者脑子里要装多少隐藏状态；合并只有一个调用者的包装，缩小可变作用域。'],
 ['core','Outcome-Oriented Execution','有明确阶段边界的重写与迁移：直奔目标架构，不为平滑中间态写一次性兼容代码。'],
 ['core','Experience First','用户愉悦优先于实现方便；少而精胜过多而糙。'],
 ['core','Exhaust the Design Space','没有先例的交互或架构决策：造 2–3 个竞争原型并排比，再承诺。'],
 ['core','Build the Lever','任何非平凡工作都造出"做它或证明它"的工具（codemod、脚本、生成器、子代理照着跑的 skill），而不是手工做。工具是 reviewer 能重跑的产物。'],
 ['architecture','Model the Domain','把领域编码进结构（状态机、类型模型、表/注册表、reducer、边界、合适的集合），而不是散落的条件判断。'],
 ['architecture','Boundary Discipline','校验集中在系统边界（CLI、配置、网络、外部 API）；内部信任类型；业务逻辑放纯函数。'],
 ['architecture','Type System Discipline','让非法状态不可表示；给语义原语打品牌类型；在边界解析外部数据；穷举变体；从权威 schema 派生。'],
 ['architecture','Make Operations Idempotent','不管之前跑了几次、跑到哪，都收敛到同一个终态。'],
 ['architecture','Migrate Callers Then Delete Legacy APIs','迁移调用者和删除旧 API 在同一波完成，不留兼容层。'],
 ['architecture','Separate Before Serializing Shared State','并发参与者可能写同一文件/分支/键/对象：先消灭共享；只在"单一写者"是真实不变量时才做串行化。'],
 ['verification','Prove It Works','完成后、宣称 done 之前：对着真实产物验证（跑功能、读实际值、看 diff），而不是代理指标、自述或"能编译"。'],
 ['verification','Fix Root Causes','把每个症状追溯到系统第一次出错的地方修。只有当被处理的状态是合法状态时，守卫才算修复。'],
 ['verification','Sequence Verifiable Units','多步工作拆成小单元，每个单元结束于可验证状态，逐个检查，交付顺序本身向 reviewer 证明过程。'],
 ['verification','Test Behavior, Not Implementation','断言用户可观察的行为：行为坏了测试要失败，只改内部实现测试要继续通过。'],
 ['verification','Explain the Number','信任、报告或据此行动之前：找出是什么限制了这个数，排除它测的其实是别的东西。'],
 ['delegation','Guard the Context Window','大块输出路由给子代理；主线程只留摘要，不留原始负载。'],
 ['delegation','Never Block on the Human','可逆工作直接做，呈现结果让人事后纠正；确认只留给不可逆操作。'],
 ['meta','Encode Lessons in Structure','发现自己第二次写同一条指令：改成 lint、元数据标志、运行时检查或脚本，而不是更多文字。推论：有结构性修法就只用结构性修法，指令是症状。']
],
sources: [
 ['pstack README（cursor/plugins @ ab87fbc，2026-12-05）','https://github.com/cursor/plugins/tree/main/pstack'],
 ['skills/poteto-mode/SKILL.md、playbooks/bug-fix.md、worker.md','https://github.com/cursor/plugins/tree/main/pstack/skills/poteto-mode'],
 ['skills/correct/SKILL.md','https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md'],
 ['skills/create-verification-skill/SKILL.md、skills/arena/SKILL.md','https://github.com/cursor/plugins/tree/main/pstack/skills'],
 ['docs/harness/claude-code.md','https://github.com/cursor/plugins/blob/main/pstack/docs/harness/claude-code.md'],
 ['GitHub commits API，path=pstack：179 次提交（2026-05-23 → 2026-12-05）','https://github.com/cursor/plugins/commits/main/pstack'],
 ['宇辰AI编程《pstack 上手指南》（微信，定题与 tibo.dog 案例、分工经验）','https://mp.weixin.qq.com/s/5D2AwIoardDyqjvhaziH5A'],
 ['mattpocock/skills README 与 skills/engineering/','https://github.com/mattpocock/skills'],
 ['obra/superpowers skills/','https://github.com/obra/superpowers']
]
};
