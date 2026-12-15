---
title: "04. 收款配置与上线前自检清单"
description: "PayPal / 信用卡网关对接要点，以及正式去掉密码页前的全流程测试。"
group: "阶段三：上线发布"
order: 4
updatedAt: 2026-12-14
---

## 上线前必须完成的 5 项测试

1. **模拟下单测试**：开启 `Bogus Gateway` 走完从加购、填地址到支付成功的完整流程。
2. **运费规则核对**：确认不同国家/地区、满额包邮规则计算准确。
3. **政策页面挂载**：Footer 必须包含 `Privacy Policy`、`Refund Policy`、`Shipping Policy`、`Terms of Service`。
4. **追踪代码验证**：使用 Meta Pixel Helper 与 GA4 DebugView 验证 `ViewContent`、`AddToCart`、`Purchase` 事件。
5. **关闭密码页**：确认无误后进入 `Online Store -> Preferences`，取消勾选 `Restrict access to visitors`。
