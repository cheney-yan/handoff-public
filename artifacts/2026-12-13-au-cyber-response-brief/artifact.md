# 2026 年 12 月澳大利亚网络安全事件简报：私企、公共机构与政府的应对（截至 2026-12-13）

> 核验日期：2026-12-13（悉尼时间）。范围：私企、公共机构（如澳大利亚邮政）和政府部门，以 12 月以来为主。
> 只用公开来源，只写公开结论与防御层面的信息，不含攻击细节，不归因未经证实的团体、国家或 AI 参与。
> 「官方原文」指企业或政府自己发布的页面；打不开或找不到的会标明，不用媒体转述冒充。

## 结论（先看这里）

截至 12 月 13 日，已确认的是：一周之内，至少 8 家企业和 1 个政府部门报告了数据被访问或服务中断，影响最大的是 Woolworths（约 1,400 万条会员记录）和澳大利亚邮政（约 500 万客户、约 33.5 万员工记录）。**政府的响应主要是协调和通报：国家协调机制召开会议、ASD 向金融行业提供技术支持、ASIC 和 APRA 组织圆桌会议。目前没有找到公开的执法行动或隐私监管调查的公告，也没有公布谁在背后。**

## 我的判断（观点，非事实）

1. **这轮事件的性质不一样。** Woolworths、澳邮、Bunnings、David Jones、总检察长部是数据被拿走；Woolworths 之后还有服务中断，NAB 是流量攻击（DoS）且官方称没有数据被盗。把它们说成「一场攻击」不准确。
2. **政府的口径偏保守。** 总理称没有迹象显示是外国国家行为，内政部长 Burke 说 ASD 掌握「重要信息」但出于战略原因暂不公布，并确认不止一个攻击者。这意味着「是谁」在短期内大概率不会有公开答案。
3. **隐私监管是最容易被忽视的一环。** 澳邮和 Bunnings 都说已通知 OAIC（隐私专员），但没有看到 OAIC 对具体事件启动调查的公告。澳大利亚隐私法被不少专家批评过时，这会影响后续问责。
4. **对普通人最实际的风险是诈骗。** 被拿走的多是姓名、邮箱、电话、地址、出生日期，足以发起钓鱼。各机构都在提醒用官方渠道核实来电和短信。

## 一、事件清单（按是否官方原文确认分组）

**私企（已有官方通告）**

- **Woolworths**：12 月 4 日公告，约 1,400 万条会员与客户记录被访问，包括姓名、邮箱、电话、地址（ABC、Reuters 引述公司公告）。第二次事件 12 月 8 日起导致线上购物和 Everyday Rewards 在澳新停运；12 月 9 日公司表示尚无恢复时间表，12 月 12 日媒体仍报道有缺货。Woolworths 称无法核实暗网上出售的数据是否属于它。
- **Bunnings**：12 月 9 日发现，12 月 10 日官方公告。约 7 万名客户和供应商的姓名、邮箱、电话被访问；公司称没有密码、出生日期、信用卡或交易信息被访问。已通知 OAIC、ASD，并称已「engage Australian Office of Cyber Security」，也通知了新西兰隐私专员。官方称门店和网购没有中断。（官方原文：bunnings.com.au 媒体中心）
- **David Jones**（目前处于 voluntary administration，即自愿接管程序）：12 月 11 日公告。客户信息系统被未经授权访问，包括姓名、邮箱、地址、电话、出生日期和历史购买记录，信用卡不在该系统内。暂停电子版礼券的门店兑换，要求重设密码。（官方原文：davidjones.com 网络安全通知；Reuters 报道 12 月 11 日）
- **NAB**：12 月 9 日起约 5 小时网上和手机银行受到流量攻击（DoS），银行称没有客户数据被窃取，CEO 称「不是为了窃取数据的黑客攻击」。（媒体转述 NAB 声明；官方原文未核对）
- **Coles**：11 月事件仍在调查中（Sulat 汇总，未核对官方原文）。

**公共机构 / 国企**

- **澳大利亚邮政（Australia Post）**：12 月 4 日发现，12 月 8 日公告。官方原文称：客户与员工数据被未经授权访问；没有银行卡、TFN、护照或驾照信息。**「约 500 万客户、33.5 万员工」来自媒体（Nine、ABC），官方原文没有写这个数字**；另有媒体写 388,000 名员工，两者不一致，这里未统一。官方称已通知 OAIC，并于 12 月 11 日补发邮件通知。（官方原文：auspost.com.au 网络安全事件页）
- **St Vincent's Hospital Melbourne**：数据泄露，维多利亚州卫生部称有多家州内医疗机构受影响（Sulat 汇总）。
- **Monash IVF**：健康与治疗数据被复制，官方称胚胎不受影响（Sulat 汇总）。

**政府部门**

- **联邦总检察长部（Attorney-General's Department）**：12 月 11 日确认，其「家事纠纷调解（FDR）登记册」被入侵，涉及约 2,500 名执业调解员的姓名、地址、电话、邮箱和出生日期。部门称已遏制并修复漏洞，并就人身安全风险向调解员发出提醒。（ABC 12 月 11 日报道；官方声明页面未能打开核对）

## 二、政府实际采取了什么（逐项区分）

| 事项 | 已确认（有来源） | 一般职责 | 未找到 / 未确认 |
|---|---|---|---|
| 国家协调机制 | 12 月 9–10 日，国家协调机制（临时危机管理机构，由国家网络安全协调员 Michelle McGuinness 中将领导）召开会议，联邦内阁与安全机构、州政府参加（Guardian、ABC 直播）。媒体对具体日期说法不一，这里写 9–10 日 | 统筹多部门响应 | 会议结论未公布 |
| ASD 技术支援 | ASD 12 月 3 日发布 AI 增强攻击工具的公告（cyber.gov.au，经 Sulat、维基引用，未直接打开原文）；Burke 称 ASD 掌握有关肇事者的信息 | 技术分析与通报 | 未公布具体事件的技术处置细节 |
| 行业通报 | ASIC 与 APRA 于 12 月 10 日召集数百家金融机构圆桌会议，ASD 参与（ASIC 说法；Sulat 报道） | 金融行业监管 | 会议结论未公布 |
| 执法 | 未找到公开的执法（如 AFP）介入具体事件的声明 | 刑事调查 | **未确认** |
| 隐私监管 | 澳邮、Bunnings 称已通知 OAIC | 隐私法执行 | **未找到 OAIC 对具体事件的调查公告** |
| 归因 | Burke：ASD 有「重要信息」，暂不公布；确认不止一个攻击者；总理：没有迹象是外国国家 | — | 未公布归因 |

注：上表「一般职责」是我根据机构职能列出的，不代表该机构在本次事件中已经做了这些。

## 三、AI 的角色（有几个层次，要分开看）

- 政府层面：Burke 与 ASD 都说 AI 工具降低了攻击门槛。Burke 称从发现漏洞到被利用的时间从两年半缩短到 10 小时，现在约 31 分钟。这是**政府的公开判断**，不是对每一起事件的认定。
- 事件层面：没有找到任何机构说明某一起具体事件是 AI 驱动的。**因此「AI 参与」在本页只是背景，不是已证实的结论。**
- 「共同归因」也没有证据：各事件的方式、时间和受影响对象不同，政府自己说「不止一个攻击者」。

## 四、未核实 / 存疑

- ABC 12 月 11 日「What to know」汇总页打不开，相关内容只通过 ABC 其他报道和媒体转述核对。
- Woolworths 1,400 万条的数字来自公司公告经媒体转述，未打开公司原文核对。
- 澳邮员工数量：33.5 万（Nine）与 38.8 万（News24）两个说法并存，未统一。
- NAB 的 DoS 时长：媒体写约 5 小时，但起止时间不一致（Sulat 写从 16:45 起，当晚恢复）。
- 国家协调机制会议的具体日期（9 日或 10 日）。
- 「ASD 有关于肇事者的信息」只是 Burke 的说法，ASD 没有公开。

## 五、防御层面的建议（来自官方发布的内容）

- 收到自称来自企业或政府的短信、电话或邮件，改用官方网站或已知电话核实，不点链接。
- 使用唯一密码，在邮箱和银行账户上开启多因素认证。
- 数据泄露后，警惕「退款」「账户异常」之类的钓鱼信息。
- 机构提供的咨询热线：澳邮客户 1800 867 025；IDCARE 提供个人风险评估（官方页面列出）。

## 六、来源（标题 · 链接 · 日期）

- 澳大利亚邮政 · 网络安全事件 · https://auspost.com.au/disruptions-and-updates/domestic-service-updates/cyber-security-incident · 2026-12-08（更新 12-11）
- Bunnings · 数据泄露通知 · https://bunnings.com.au/media-centre/media-releases/2026/notice-regarding-bunnings-data-breach · 2026-12-10
- David Jones · 网络安全通知 · https://www.davidjones.com/information/privacy-and-security/cyber-security-notice · 2026-12-11（Reuters 报道日期）
- ABC · Burke 谈网络攻击已成常态 · https://abc.net.au/news/2026-12-10/tony-burke-ai-cyber-attacks/107482572 · 2026-12-10
- ABC · 总检察长部遭攻击 · https://abc.net.au/news/2026-12-11/australian-attorney-general-department-hit-by-cyber-attack/107489054 · 2026-12-11
- ABC · Woolworths 最糟的一个月 · https://abc.net.au/news/2026-12-09/woolworths-hack-worst-month-cyber-attacks/107478150 · 2026-12-09
- ABC · Woolworths 数据被黑 · https://newsapp.abc.net.au/news/2026-12-04/woolworths-database-hacked-cyber-criminals/107463078 · 2026-12-04
- Reuters · Woolworths 公告 14 百万条记录 · https://www.reuters.com/world/asia-pacific/woolworths-says-cyber-incident-exposed-database-14-million-member-records-2026-12-04/ · 2026-12-04
- Reuters · David Jones 报告网络事件 · https://www.reuters.com/legal/litigation/australias-david-jones-reports-cyber-incident-affecting-customer-information-2026-12-11/ · 2026-12-11
- Guardian · 一周内的网络攻击：超市、银行、政府部门 · https://theguardian.com/technology/2026/dec/12/supermarkets-banks-government-departments-australia-reels-from-a-week-of-relentless-cyber-attacks · 2026-12-12
- Sulat（ASD 与金融行业圆桌会议） · https://news.sulat.com/2026/12/10/asd-emergency-briefing · 2026-12-10
- Wikipedia · 2026 Australian cyberattacks · https://en.wikipedia.org/wiki/2026_Australian_cyberattacks · 2026-12-13 访问（汇总，逐条未核对）

---

不构成法律或安全建议。如果你是受影响的客户、员工或调解员，请直接联系对应机构。

