# Anthropic 与 OpenAI 密码学联合声明核验（2026-12-06）

> 不构成投资建议。本页是对公开来源的整理，不是安全审计。

## 一句话结论

联合声明是真实存在的（Anthropic 官网原文，2026-12-05 发布；多家媒体同时转载；美国政府 12 月 2 日的联合声明也提到了「美国 AI 公司披露的发现」）。但声明本身没有点名哪一种密码算法受影响，方法也没有公开，所以「哪些体系、弱到什么程度」目前无法被独立确认。

---

## 一、核验结果

| 说法 | 状态 | 依据 |
|---|---|---|
| Anthropic 与 OpenAI 联合发表声明 | 已核实（Anthropic 官网原文） | anthropic.com 页面，2026-12-05；The Verge、Simon Willison 转载原文 |
| 两家公司「分别」发现了某些密码体系的数学弱点 | 已核实为声明原文；独立证据有限 | 同上 |
| 弱点「存在于底层数学中，且一直存在」 | 声明原文，未独立证实 | 同上 |
| 不影响 NIST 后量子标准（FIPS 203/204/205） | 声明的说法，有争议，见第三节 | 声明原文；DTS 二手文章 |
| 不是对公众的即时威胁 | 声明原文；政府联合评估也持类似看法 | NSA/ONCD/CISA 联合声明（2026-12-02） |
| 没有公布方法和精确发现时间线 | 已核实（声明原文） | 同上 |
| 政府 12 月 2 日公告提到了这些发现 | 已核实 | nsa.gov 联合声明原文 |

**未能核实**：OpenAI 官网上的同一声明（我猜测的 URL 返回 404，没有找到 OpenAI 原页）。目前的依据是 Anthropic 官网原文和多家媒体对「两家联合发表」的报道。

---

## 二、哪些密码体系？

- **声明没有点名。** 原文只说「some of the cryptography that protects the internet」（保护互联网的部分密码学）。
- **政府公告也没有点名。** 联合声明说「disclosed discoveries that impact the security of some cryptography currently in use」，并明确写道「does not say which cryptographic systems are affected」（据 ThePaypers 转述）。
- **CSA（网络安全社区联合声明，2026-12-04）同样写明：「That assessment did not name an affected algorithm.」**
- 有媒体（TradingNotified）指出，声明「不提及具体算法，也不提及比特币」。

**我的判断**：目前公开信息只能说「部分密码体系」。把它解读成 TLS、证书、银行或加密资产的具体漏洞，都超出了现有证据。

---

## 三、理论突破与实际破解的差别

这一节最需要区分，因为两件事经常被混在一起：

1. **Anthropic 在 2026-11-30 发布的格密码论文**（公开仓库 `formal-math`，四篇理论论文 + Lean 4 形式化证明）。论文描述了一种在量子计算机上运行的算法，针对 Module-LWE / Module-SIS 问题，即 ML-KEM 与 ML-DSA 所依赖的数学。这是**理论结果**。
   - 据二手报道（DTS、MLQ.ai、TechMeasured，均未读到原论文），密码学家评估认为对标准参数的攻击规模是「galactic」（远不可实用）；即使 2^1000 次量子操作，也不足以攻破 ML-KEM-512 或 ML-DSA-44 最小参数集。
2. **联合声明中的「弱点」** 据声明称与上述格论论文「无关」。

**存在冲突**：DTS 等文章把两者关联起来，而声明明确说「unrelated」。这里我无法在公开资料中厘清，需要读原论文和两家公司的技术细节，所以标为**未核实**。

**结论**：「理论突破」（已有论文、有形式化证明）≠「实际破解」（目前没有任何公开的实际攻击，也没有可复现的破解演示）。

---

## 四、攻击条件与算力

- 公开资料中**没有**可用于实际攻击的算力或条件数据。
- 格论论文的评估只涉及理论上的量子算法与渐近复杂度，据二手报道离实际参数攻击「galactic」。
- 按声明，两家公司把发现限定在受限渠道内，不公开方法。因此外部无法复现，也无法给出算力估计。

**未知**：具体弱点是否对某些实现（例如特定参数或特定库）更易受攻击，公开资料中找不到答案。

---

## 五、对实际系统的影响

| 对象 | 公开资料能说明什么 | 我的判断（推测） |
|---|---|---|
| TLS / 网站证书 | 没有证据显示现有 TLS 已被攻破；政府说「不会立即广泛受威胁」 | 目前无需紧急更换，但 RSA / ECC 的长期迁移压力确实增加 |
| 银行 | 没有点名银行系统 | 长期保密数据（如档案、合同）的风险值得关注 |
| 加密资产（如比特币） | 声明未提及；TradingNotified 指出未提比特币 | 无公开证据支持任何「即时风险」说法；这一点应视为未知 |
| 企业共享组件 | CSA 指出：共用的加密库或 KMS 出问题，影响面可能很大 | 这是最值得关注的风险传导路径 |

---

## 六、NIST 后量子标准是否不受影响？

- **声明说不受影响**，理由是「新标准依赖不同的数学原理」。
- 但格论论文针对的正是 ML-KEM / ML-DSA 所依赖的数学（见第三节）。声明说两者「无关」，我无法独立判断。
- 目前可以确认的是：**没有公开的实际破解证明标准被攻破**；但「完全不受影响」的说法，目前主要来自当事公司，未经独立验证。
- NIST 本身的官方回应，我没有读到原文，标为**未核实**。

---

## 七、限制披露的合理性与可验证性

**合理之处**（我的看法）：
- 发现先报告政府，并与政府「密切协商披露时间」，有负责任披露的特征。
- 政府联合声明（ONCD、NSA、CISA）确认了「发现确实存在，并影响部分在用的密码学」，这是对声明最有力的外部佐证。注意：该评估是「与这些科技公司协商」后作出的，并非完全独立于当事方。

**难以验证之处**：
- 声明没有提供任何技术细节，外部无法复现。
- 「不公开方法」意味着公众只能相信当事方和政府的说法。
- 「密码学的信任来自于经受住反复攻击」（声明援引 Shafi Goldwasser 的观点）是合理的原则，但也意味着：在方法未公开的情况下，独立同行评审无法进行。

---

## 八、普通人与企业现在该做什么

这些建议基于公开的政府与行业指引，不是针对某个具体漏洞：

1. **盘点加密依赖**：列出自己的服务用到的证书、密钥、协议和第三方库（CSA 建议：先选一个关键服务，30 天内开始）。
2. **确认供应商支持**：问云服务、VPN、HSM、浏览器等供应商，它们是否已支持后量子混合密钥交换（例如 TLS 1.3 + 混合 PQ 密钥交换）。
3. **保持软件更新**：加密库和操作系统的安全补丁是最直接的防护。
4. **为「可替换」做准备**：系统应能在不重写的情况下更换算法（crypto-agility）。
5. **普通用户**：目前没有证据要求立即改变个人使用习惯；保持系统和浏览器更新即可。

**未核实的指引**：CSA 提到澳大利亚信号局（ASD）2026-12-03 的指引，我没有读到原文。

---

## 九、我的判断（观点，非事实）

1. 「弱点存在」大概率是真的：两家公司、政府三方都确认，而且政府愿意公开背书。
2. 「离实际破解很远」是目前最合理的推断，但主要依据二手评估和当事方说法。
3. 真正的长期风险不在某个算法的一夜崩溃，而在于**迁移周期比以前预想的短**：CSA 和 NSA 都在强调「加密敏捷性」。
4. 我对「不公开方法」持保留态度：合理，但它让独立核实几乎不可能。

---

## 十、未核实 / 存疑

- OpenAI 官网原页（未找到）。
- 格论论文原文及其与声明「无关」说法的关系（未读原文）。
- NIST 的官方回应（未读原文）。
- 澳大利亚 ASD 12-03 指引（未读原文）。
- 「galactic」评估的原始来源（只见二手报道）。

---

## 来源

1. Anthropic，「Joint statement from Anthropic and OpenAI on recent advances in cryptography」，2026-12-05，https://www.anthropic.com/news/joint-statement-cryptography （原文已读取）
2. ONCD、NSA、CISA 联合声明，「Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities」，2026-12-02，https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/ （原文已读取）
3. 网络安全社区联合声明（Cloud Security Alliance），「Joint Statement from the Cybersecurity Community on the NSA Advisory for Immediate Transition to Post-Quantum Cryptography」，2026-12-04，https://cloudsecurityalliance.org/accelerating-pqc （原文已读取）
4. The Verge，「OpenAI and Anthropic found 'weaknesses' in internet cryptography」，2026-12-05，https://theverge.com/ai-artificial-intelligence/1050928/openai-anthropic-weaknesses-internet-cryptography （已读取）
5. Simon Willison，引用联合声明，2026-12-05，https://simonwillison.net/2026/Dec/5/joint-statement-from-openai-and-anthropic/ （已读取）
6. DTS Solution，「NSA Calls for Immediate Post-Quantum Migration」，2026-12-04（二手，厂商文章），https://www.dts-solution.com/nsa-calls-for-immediate-post-quantum-migration-what-it-means-and-how-to-start/ （已读取）
7. TechMeasured，关于格论论文的报道，https://techmeasured.com/ai/anthropic-claude-quantum-lattice-attack-module-lwe-ml-kem-galactic-what-it-means （仅搜索摘要，未读全文）
8. MLQ.ai，「Anthropic's quantum lattice attack is out, and it falls far short of ML-KEM」，https://mlq.ai/news/anthropics-quantum-lattice-attack-is-out-and-it-falls-far-short-of-ml-kem （仅搜索摘要，未读全文）

---

不构成投资建议。
