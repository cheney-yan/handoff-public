# Claude 「攻破 P-256 / RSA-2048」传闻核实

> 结论先行：截至 2026-12-01，没有可信证据表明 RSA-2048 被 Claude 或任何 AI 实验室实际破解。「Claude 攻破 P-256」也不成立：Anthropic 在 10 月的研究解释的是 NIST 曲线「种子（seed）」的来历，不是数学破解，也没有证明 P-256 本身有弱点。两条说法被混在了一起，而真实发生过的 RSA-896 分解又经常被当成 RSA-2048 的证据。

## 一句话结论

1. **P-256：没有被破解。** Anthropic（2026-10-16）称其内部研究模型追溯了 NIST 椭圆曲线的种子来源：它们是 1990 年代 C 库随机数生成器 lrand48 在 1997–1998 年某些时间戳下的输出，而不是「某句笑话的哈希」。这解释了一个存在二十多年的疑问，但官方明确表示这不是漏洞，也不证明后门。
2. **RSA-2048：没有被实际破解。** 真实发生过的是：2026-09-19，Anthropic 工程师 Stephen (Steve) Weis 借助 Claude 把 Claude 移植到 GPU 上的 CADO-NFS，用约 2048 块 GPU 空闲时段跑了约 10 天（约 30 GPU 年），分解了 **RSA-896** 挑战数。作者本人写明：这没有实质加速通用数域筛法（GNFS），「不影响已部署的 RSA-2048 密钥」，但说明 RSA-1024 对拥有数据中心级 GPU 集群的人已可达。
3. **传闻本身：未经证实。** 约 11 月 24 日起在社交媒体传播「某前沿 AI 实验室已破解 RSA-2048 并藏着」。11 月 29 日马斯克回复「I've heard this from a few people」，但没给出来源。Weis 随后澄清那只是转发一个独立审查组的链接，「不是 Anthropic 的组织」。
4. **量子风险是真的，但不是这条新闻。** Shor 算法在足够大的量子计算机上可以同时攻破 RSA 与椭圆曲线（P-256、X25519、Ed25519 都在内）。这是几年以后的事，估计值见下文「量子估算」，目前没有这样的机器。

## 证据强弱

| 说法 | 证据 | 强弱 | 备注 |
| --- | --- | --- | --- |
| NIST P-256 种子来自 1997 年 lrand48 时间戳 | Anthropic 公开了复现代码；媒体（AImagazine、CellCog）复跑后，九个种子与 FIPS 186-2 逐字一致 | 强（来源解释） | 不是数学破解；仍有个别细节未解释（如部分候选被跳过、B-163 种子、部分基点） |
| RSA-896 已分解（2026-09-19） | Weis 博客公开了两个因子，任何人可乘法验证 | 强（可验证） | 不是 RSA-2048；作者明确说不影响 RSA-2048 |
| RSA-260 已分解（Cognition，2026-09-09，用 Devin agent 群） | 仅作者的文章与成本表 | 弱（未独立核实） | 作者自己写 RSA-2048 「不受显著影响」 |
| 「Claude 破解 RSA-2048」 | 无目标数、无因子、无论文、无代码；Anthropic 官方无声明 | 无证据 | 多条来源转引的都是同一条传闻 |
| 德国 BSI 正在审查该说法 | 11 月 30 日（周一）BSI 表示专家在审查，暂不作评估 | 可信（审查 ≠ 确认） | 目前没有结论 |
| Scott Aaronson 的「理论密码分析突破即将公布，但不会对已部署系统构成迫在眉睫的危险」 | 博客、模拟电话稿；他本人在一条评论里补充「谣言就是谣言」 | 个人判断 | 不是实验证据；他也说自己没有可操作的具体信息 |
| Google Cogentic 论文的因式分解算法（README） | 只读到 README；摘要说是理论上的保证算法，复杂度不如现有算法 | 未核实 | 是否 RSA-2048 相关未见证据 |

## 关于 P-256 / X25519 / Ed25519：各自用途与迁移

- **P-256（secp256r1）**：NIST 标准椭圆曲线，用于 ECDSA 签名与 ECDH 密钥交换，是 TLS、证书、JWT（ES256）中最常见的曲线之一。
- **X25519**：Curve25519 上的 ECDH 密钥交换，主要用于 TLS 1.3 密钥协商、Signal、WireGuard 等，**不能用来签名**。
- **Ed25519**：Curve25519 上的 EdDSA 签名，用于 SSH 密钥、部分代码签名、JWT（EdDSA）。
- **换 X25519 能否解决「P-256 被攻破」的问题？** 不能。第一，P-256 没有被攻破，没有需要紧急替换的理由。第二，X25519 与 P-256 都是椭圆曲线，都会被量子计算机用 Shor 算法攻破，不能算「抗量子」。第三，X25519 是密钥交换，不能替代证书里的签名算法。真正的长期迁移方向是 NIST 的后量子算法（ML-KEM 用于密钥交换，ML-DSA 用于签名）以及混合方案（如 X25519+ML-KEM 的 TLS 混合组）。NIST IR 8547（2026 年 10 月）称 ECDSA 与 EdDSA 同样会被量子计算机攻破（转引自 Sublime Coding，未直接读原文）。

## 对 PKI / 证书自动化用户的实际意义

- **现在不需要因为这条新闻改证书算法。** 没有证据显示 P-256、RSA-2048 或 Ed25519 当前被破解。
- **现在可以做的事（与传闻无关，属于长期卫生）**：盘点所有证书与密钥用的算法（RSA-1024 应该淘汰，RSA-2048 仍是现行标准）；确认 ACME 客户端、内部 CA 支持的算法；关注公网 CA 与浏览器对 Ed25519/ML-DSA 证书的支持进度，以各 CA 文档为准。
- **不要照搬网上的「十条清单」**：其中有些建议（如 SSH 换 Ed25519、TLS 用 ECDSA）属于合理卫生，但「RSA 签名的更新、RS256 JWT 一律不可信」之类的说法没有依据。

## 量子估算（只是估计，不是已完成的攻击）

- Gidney（2025，arXiv:2505.15917）：用不到一百万个带噪声物理量子比特，约一周内分解 RSA-2048。
- Alice & Bob 与 Inria、CEA、爱丁堡大学的合作（IACR ePrint 2026/2665，2026-10-29）：约 22,593 个猫量子比特、约 3.14 天。作者称这比去年最好的公开估算少约 40 倍的量子比特。
- 这些都是资源估算，目前没有任何能运行这类计算的量子计算机。

## 未核实 / 存疑

- Anthropic 的种子研究原文：本文依赖的是 AImagazine、CellCog 的转述与复跑报告，没有直接读 Anthropic 原帖。
- Cognition 的 RSA-260 记录：只看到作者本人的文章和成本表，未找到独立核实页面。
- Google Cogentic 的论文：只读了 README，未读正文。
- 德国 BSI 的审查：只有媒体转述，未直接看到 BSI 公告。
- 「某实验室已破解」传闻的源头：多方追溯到的目标各不相同（椭圆曲线签名、格加密、因式分解），没有一个可核对的目标。

## 来源

- Steve Weis，「RSA-896」，2026-09-19：https://saweis.net/posts/rsa-896.html
- Steve Weis 澄清（转引自华尔街见闻）：https://wallstreetcn.com/articles/3786994
- Sublime Coding（Jared Smith），「The RSA-2048 Rumor: What's Real and What to Check」，2026-11-29：https://sublimecoding.com/blog/rsa-2048-ai-rumor-what-is-real
- ALFW，「The RSA-2048 Rumor Has No Public Proof」，2026-11：https://alfw.ai/article/rsa-2048-cracked-claim-no-factors-no-lab
- OnChainBeat，「German agency reviews claim that RSA-2048 was broken」，2026-11-30：https://onchainbeat.com/news/2026/11/german-agency-reviews-claim-that-rsa-2048-was-broken
- 中文报道（Yam 新闻，截至 11 月 30 日无公开证据）：https://n.yam.com/Article/20261130662661
- AImagazine，「Anthropic Says Claude Cracked the Decades-Old NIST P-256 Seed Mystery」，2026-10：https://aimagazine.blog/anthropic-says-claude-cracked-the-decades-old-nist-p-256-seed-mystery-in-under-30-minutes-it-was-a-1997-timestamp-not-a-backdoor
- CellCog，「Claude Solves the NIST Curve Seed Mystery: It Was Timestamps」：https://cellcog.ai/blog/claude-ecdsa-curve-seeds/
- Craig Gidney，「How to factor 2048 bit RSA integers with less than a million noisy qubits」，2025：https://arxiv.org/html/2505.15917
- The Quantum Insider，「Alice & Bob Estimates 22,593 Qubits to Break RSA-2048」，2026-10-29：https://thequantuminsider.com/2026/10/29/alice-bob-22593-qubits-break-rsa-2048

*本页为公开资料整理，不含私人信息。传闻随时可能有新进展，以原始来源为准。*
