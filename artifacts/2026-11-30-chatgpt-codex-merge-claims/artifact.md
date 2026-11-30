# ChatGPT 与 Codex「合并」说法核查（核验日期：悉尼 2026-11-30）

**一句话结论：** 「ChatGPT 与 Codex 产品合并」没有官方依据。已证实的是三件不同的事：ChatGPT 里的 Chat 与 Work 两个标签页正在合并界面（先给少量 Pro 用户灰度）；从 2026 年 12 月起，Plus、Pro、Business 的用量额度在 ChatGPT 与 Codex 之间共享；Codex 本身仍是独立的体验。「12 月 1 日」这个具体日期只见于两家媒体，OpenAI 官方页面只写「12 月开始」。

> 本页是产品与政策信息的整理，不构成任何购买或订阅建议。

## 要点

1. **不是产品合并。** TechCrunch（2026-11-02）援引 OpenAI 发给用户的邮件：「Codex will remain a separate experience in the ChatGPT desktop app」（Codex 将在 ChatGPT 桌面端保持独立体验）。
2. **界面合并已在灰度。** OpenAI 产品负责人 Thibault Sottiaux（Tibo）在 X 上说，正在向一小批 Pro 用户推出合并的 Chat 与 Work 体验，以收集反馈，之后再更广泛推出。Tibo 的帖子发布于美国时间 2026-11-24（悉尼时间 11-25 上午）。
3. **额度共享是 12 月的计划，官方原文写的是「12 月」。** 官方帮助中心文章「Understanding ChatGPT and Codex usage limits」原文：「Starting in December, Plus, Pro, and Business plans' usage allowance will be shared across ChatGPT and Codex」。页面未给出具体日期。
4. **「12 月 1 日」来源不足。** hi-tech.ua 和 mezha.ua 两篇报道写的是「starting December 1」，但没有在 OpenAI 官方文字中找到对应原句，列为未证实。
5. **未公布的内容：** 每个套餐的额度大小没有公布（Dataconomy、Geekblog 等均这样说）。OpenAI 说「大多数用户不会比现在更频繁地等待额度重置」，但也承认「一小部分最重度的用户可能更快用完」。
6. **未核实：** 哪些地区、哪些平台、Enterprise/Edu 是否纳入共享额度，我在官方页面中没有找到明确说明。

## 逐层拆解：这几个「合并」不是一回事

| 层面 | 现状（已证实） | 计划（未完全证实） |
|---|---|---|
| 界面整合 | Chat 与 Work 合并界面，仅少量 Pro 用户灰度 | 逐步扩大推出，OpenAI 说目标是 2027 年 1 月前提供更简单的单一体验（Geekblog 引用 OpenAI 的说法） |
| 额度整合 | Work 与 Codex 已共用一个额度池；普通 Chat 额度独立 | 12 月起 Plus/Pro/Business 的 ChatGPT（含 Work）与 Codex 共用一个按 token 计的额度池；Instant 聊天不计入 |
| 账号/订阅权益 | 订阅档位不变 | 未见官方公告改动订阅档位与价格 |
| 底层能力 | Work 的代理能力正被引入 ChatGPT 主界面（官方原话） | 未披露技术细节 |
| 真正产品合并（Codex 并入 ChatGPT） | **无证据**。官方与 TechCrunch 都说 Codex 保持独立 | — |

## 对现有用户的影响（来自官方页面）

- **Plus / Pro / Business 用户：** 额度变为 token 计量，而非按消息数计。更强的模型、更复杂的任务消耗更多额度。
- **Instant 聊天：** 不占共享额度（官方原文）。
- **额度查看：** 在 Settings → Usage 中查看合并后的剩余额度与重置时间（官方原文）。
- **额度用完：** 可以等待重置、升级套餐，或购买积分继续使用符合条件的功能（官方原文）。
- **免费用户：** 官方共享额度的文章只提到 Plus、Pro、Business，未明确说免费用户情况；未核实。

## 对开发者的影响与迁移

- 官方帮助页面没有谈及 API 计费或 API 的迁移。API 余额与 ChatGPT 订阅额度是否分开，我没有在官方原文中找到依据，**未核实**。
- Codex 的定价页（developers.openai.com/codex/pricing）显示：Enterprise/Edu 的灵活定价用户没有固定速率上限；其他 Enterprise/Edu 版本的每席位上限与 Plus 大致相同。这一点与共享额度的关系未说明。
- 迁移方面没有新的强制操作：页面只提醒用户在 Settings → Usage 观察重置时间。

## 与其他编码产品的竞争意义（我的判断）

1. **对重度 Codex 用户，这是一次实际的涨价或限额变化的风险。** 以前 Codex 额度与普通 Chat 额度分开，用完 Codex 还能继续用 Thinking 模型聊天；合并后两者共用一个池子，这种「溢出」路径会消失。OpenAI 自己也承认少数重度用户会更快遇到上限。
2. **OpenAI 把 Chat、Work、Codex 统一到一个账单里，是为了与 Claude 等竞品的「一个订阅、多种场景」对齐。** TechCrunch 也提到 Anthropic 在 2026 年 9 月把 Claude 的 Chat 与 Cowork 合并到同一屏。这是我的推断，不是 OpenAI 的表态。
3. **真正的竞争焦点是额度透明度。** OpenAI 没有公布每个套餐的 token 额度，用户无法比较。在额度公开之前，任何「划算 / 不划算」的结论都只能是猜测。

## 已证实 / 传言 / 未证实

- **已证实（官方）：** 12 月起 Plus/Pro/Business 额度共享，按 token 计，Instant 不计入；Chat 与 Work 界面灰度合并；Codex 保持独立体验（TechCrunch 引用 OpenAI 邮件）。
- **已证实（多家媒体一致）：** Tibo 2026-11-24 的 X 公告内容。
- **传言 / 未证实：** 「12 月 1 日」的具体上线日；「ChatGPT 和 Codex 明天合并」这一说法（如果指的是产品合并，无依据；如果指额度共享或界面灰度，则已经在进行中，日期以 OpenAI 实际推送为准）。
- **未证实：** 地区与平台差异、Enterprise/Edu 适用范围、API 计费、各档额度大小。

## 来源

- OpenAI Help Center，「Understanding ChatGPT and Codex usage limits」，https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits（官方，页面本身未标注日期；原文写「Starting in December」）
- OpenAI Help Center，「Managing usage with GPT-6 Astra in Work and Codex」，https://help.openai.com/en/articles/20001516-chatgpt-work-and-codex-usage-limits（官方，Work/Codex 额度与 Settings → Usage 说明）
- OpenAI Developers，Codex 定价页，https://developers.openai.com/codex/pricing（官方）
- TechCrunch，「OpenAI is finally merging ChatGPT's Chat and Work tabs」，2026-11-02，https://techcrunch.com/2026/11/02/openai-is-finally-merging-chatgpts-chat-and-work-tabs
- Dataconomy，「OpenAI to merge ChatGPT and Codex limits for paid users in December」，2026-11-26，https://dataconomy.com/2026/11/26/openai-to-merge-chatgpt-and-codex-limits-for-paid-users-in/
- The Verge，「OpenAI is combining ChatGPT and Codex usage limits.」，2026-11-25，https://www.theverge.com/ai-artificial-intelligence/1042187/openai-is-combining-chatgpt-and-codex-usage-limits
- Geekblog，「ChatGPT Shared Usage Limits: Chat, Work and Codex Merge」，https://geekblog.net/ai-software/chatgpt-chat-work-codex-shared-usage-limit-december-tokens
- hi-tech.ua，「OpenAI Merges ChatGPT and Codex Usage Limits Starting December 1」，https://hi-tech.ua/en/openai-merges-chatgpt-and-codex-usage-limits-starting-december-1/（「12 月 1 日」来源之一，未在官方原文中找到）
- mezha.ua，「OpenAI will combine Codex and ChatGPT usage limits for paid subscribers starting in December」，https://mezha.ua/en/news/chatgpt-and-codex-to-share-limits-317604/（同上）

核验说明：官方帮助页原文在本次抓取中可读；Tibo 的 X 帖子本身未能直接打开，仅通过 Dataconomy 与 hi-tech.ua 等转述核对。

> 本页不构成投资建议，产品与额度政策可能随时调整，请以 OpenAI 官方页面为准。
