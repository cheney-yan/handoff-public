# 澳洲零售与能源公司安全事件的公开核实：Woolworths、Bunnings、Origin / 1Bill（资料截至 2026-12-17）

**结论：** Woolworths、Bunnings、Origin 旗下 1Bill 三件事都有公司公告可查，但公开资料只能证明「未授权访问」，不能证明数据被读取、导出或外传的范围。Woolworths 的「1030 万条」只是卖家自称，公司表示未核实。Dan Murphy's 属 Endeavour Group，与 Woolworths 和 2022 年 MyDeal 不是同一件事。

## 一、核实到的事实（按主体）

1. **Woolworths Group**：2026-12-04 向 ASX 披露，客户数据库遭未授权访问，涉及约 1400 万澳洲会员与客户记录（ABC 报道，引公司披露）。公司称受影响人数仍在核实，信用卡、银行信息与密码未涉及。12-08 再披露疑似另一起事件，暂停线上购物与 Everyday Rewards。12-14 公告确认系统存在未授权访问，未说明入侵方式。
2. **Woolworths 数据被挂售**：2026-12-07 ABC 报道，暗网出现卖家「KrimCo」标价 10 万至 20 万美元，称有 1030 万条记录。公司称未核实。**这一数字目前只是卖家声称。**
3. **Bunnings**：2026-12-09 发现入侵，12-10 公告称约 7 万名客户与供应商的姓名、邮箱、电话被访问，不含密码、出生日期、信用卡与交易信息。之后公司又发现一批：电商平台、零售与 PowerPass 应用及部分供应商系统的姓名、地址、邮箱、电话与订单信息（7NEWS 报道，称 12-14 周一 ASX 公告）。
4. **Origin / 1Bill**：2026-12-14 向 ASX 披露，1Bill 客户系统有未授权访问，由 Origin 自身安全测试发现。1Bill 系统已离线，已通知 ACSC，并将联系 OAIC。**截至资料日，未公布受影响人数、入侵起止时间与数据类别。** Origin 7 月另一起约 90 万客户的事件与此无关，不能合并。
5. **Dan Murphy's**：2026-12-03 ABC 报道，属 Endeavour Group 的 My Dan's 会员平台。公司称不超过 0.5% 的会员可能受影响，涉及姓名、邮箱、电话、生日，不含支付信息与密码。Endeavour 与 Woolworths 已于 2021 年分拆，但部分技术服务仍由 Woolworths 提供；12-10 Endeavour 另行披露其系统受 Woolworths 事件影响。
6. **MyDeal**：2022 年 10 月的事件，当时是 Woolworths 子公司，约 220 万客户，原因是员工凭证被盗用。与 2026 年事件无关。

## 二、防御性取证：如何区分五个层级

「未授权访问」「读取」「导出」「外传」是四件事，日志要分层看：

1. **身份层**：认证日志，看登录成功、MFA 变更、新设备、异常时段与地区。它回答「是否有人用了合法身份进入」。
2. **应用层**：后台与 API 的调用记录，看查询频率、单次返回条数、翻页深度。它回答「是否读取了数据，读了多少」。
3. **导出层**：报表生成、CSV 或压缩包创建、批量下载事件。它回答「数据是否离开了数据库」。
4. **出口层**：网络出站流量、外部接收方、对象存储的外部访问。只有这一层能支持「外传」的结论。
5. **第三方层**：CRM、客服、营销、CDN、支付网关的日志。跨公司事件里，这一层最常先缺失。

## 三、日志缺失的限制

- **保留期短于停留时间**：攻击者可能在被发现前停留数天，超出保留期的日志无法回溯。
- **日志可能与被入侵主机同处一地**：可被篡改或删除，需要与独立留存的日志对照。
- **数据层审计常未开启**：只能看到登录，看不到具体导出了哪些字段。
- **时区与时钟不一致**：澳洲的 AEDT 与 AEST 混用，跨系统时间线容易错位。
- **公告只说「访问」**：在公司给出读取量、导出记录与出口证据之前，「已泄露」「已外传」都超出了公开证据。

## 四、不确定与待核实

- Woolworths 受影响人数：1400 万条是数据库规模，公司仍在核实；1030 万条是卖家声称。
- Woolworths 两次事件是否同源：公司未说明，未确认。
- Bunnings 与 Woolworths 是否同源：有媒体推测，无官方确认，不能写成事实。
- 1Bill 人数与数据类别：未公布。

**我的判断（观点）：** 公司公告的证据力最高，媒体标题里的数字（如 1030 万）应视为待证。在 Origin 与 Bunnings 给出数据范围之前，普通用户的正确做法是按钓鱼风险防范，而不是假定数据已被完整外传。

## 五、来源

- ABC，2026-12-04，《Woolworths database breached by cyber criminals》：https://abc.net.au/news/2026-12-04/woolworths-database-hacked-cyber-criminals/107463078
- ABC，2026-12-07，《Hackers advertise personal data of 10.3 million Woolworths customers on dark web》：https://abc.net.au/news/2026-12-07/woolworths-hack-customer-data-on-dark-web/107468870
- Wikipedia，《2026 Woolworths cyber attacks》（汇总了公司 ASX 公告，2026-12-04、12-08、12-14）：https://en.wikipedia.org/wiki/2026_Woolworths_cyber_attacks
- Bunnings，《Notice regarding Bunnings data breach》，2026-12-10：https://bunnings.com.au/media-centre/media-releases/2026/notice-regarding-bunnings-data-breach
- 7NEWS，《Bunnings discovers further data breach》：https://7news.com.au/business/bunnings/bunnings-discovers-further-data-breach-affecting-customer-information-in-cyberattack-c-23295742.amp
- Origin Energy，《1Bill investigating cyber security incident》，2026-12-14：https://originenergy.com.au/about/investors-media/1bill-investigating-cyber-security-incident
- DFIR Wire，《Origin discloses 1Bill customer-system access》：https://dfirwire.com/articles/origin-discloses-1bill-customer-system-access
- ABC，2026-12-03，《Dan Murphy's customer information accessed in breach of membership platform》：https://abc.net.au/news/2026-12-03/dan-murphys-my-dans-customer-information-data-breach/107459406
- Woolworths，《MyDeal data breach notification》，2022-10-14：https://woolworthsgroup.com.au/au/en/our-newsroom/latest-news/2022/mydeal-data-breach-notification.html

本页不含任何攻击路径或复现步骤。返回 [总索引](../../)。
