---
title: "04. 收款方式配置与费率避坑"
description: "对比 Shopify Payments、PayPal 与第三方信用卡网关的接入条件、手续费结构与风控注意事项。"
group: "02. 产品与收款"
order: 4
updatedAt: 2026-12-21
---

## 独立站常见收款组合

海外买家最主流的支付习惯是 **信用卡（Visa / Mastercard / Amex）+ 快捷钱包（PayPal / Apple Pay / Shop Pay）**。进入 `Settings -> Payments` 即可配置。

| 收款渠道 | 适用主体 | 特点与费率说明 |
| :--- | :--- | :--- |
| **Shopify Payments** | 美国 / 香港 / 英国等支持地区主体 | **免除 Shopify 额外第三方交易佣金**，原生支持 Apple Pay / Shop Pay，转化率最高 |
| **PayPal Express** | 企业账号（中国大陆/香港/海外均可） | 海外买家信任度极高，建议作为必配辅助通道，需注意妥善上传物流单号防争议 |
| **第三方信用卡通道** | 中国大陆公司主体（如 Oceanpayment、Airwallex、Stripe 等） | 无 Shopify Payments 资质时的主力信用卡收款方案，除通道费外 Shopify 会按套餐收取第三方交易费 |

## 收款配置的 4 个避坑要点

1. **PayPal 必须使用企业账号**：个人 PayPal 账号无法稳定承接独立站商业收款，极易触发冻结。
2. **先完善政策页再申请通道**：申请信用卡通道或 PayPal 审核前，确保网站已上线且底部完整挂出 `Shipping`、`Refund`、`Privacy`、`Terms` 及清晰的联系邮箱/地址。
3. **开启自动扣款（Automatic capture）**：在 `Settings -> Payments -> Payment capture method` 中，常规现货店铺建议选择自动捕获款项；高客单价定制品可选手动捕获，核对风控后再扣款。
4. **物流单号及时回传**：发货后务必在 Shopify 订单中准确填写追踪号并同步给 PayPal，可大幅降低资金押款周期与拒付率。
