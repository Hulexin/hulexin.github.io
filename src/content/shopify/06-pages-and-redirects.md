---
title: "06. 必备政策页、404 与重定向"
description: "快速生成合规的四大政策页面、编写提升信任感的 About/Contact 页，以及配置 URL 重定向防止 404 死链。"
group: "03. 主题与装修"
order: 6
updatedAt: 2026-12-21
---

## 必须配置的 4 个法律与政策页

无论是 Google Merchant Center（GMC）审核、Meta 广告开户还是信用卡收款通道申请，都会严格检查网站底部是否有以下页面。

进入 `Settings -> Policies` 可以直接基于官方模板生成英文版本，再按自己店铺实际情况微调：

1. **Refund Policy（退换货政策）**：写明退货期限（如 30 天）、退货条件、运费谁承担以及退款到账周期。
2. **Shipping Policy（物流政策）**：明确写出**备货处理时间（Processing Time，如 1-3 个工作日）** + **运输时效（Shipping Time，如 7-12 个工作日）**，避免与买家产生预期落差。
3. **Privacy Policy（隐私政策）**：说明网站如何收集与保护买家数据（面向欧盟/加州访客尤为重要）。
4. **Terms of Service（服务条款）**：明确网站使用与交易基础条款。

> **别忘了挂载到页脚**：在 `Settings -> Policies` 保存后，需前往 `Content -> Menus -> Footer menu` 将这 4 个页面添加到页脚链接中。

## 提升转化率的两张基础页面

前往 `Online Store -> Pages` 创建以下页面：

- **About Us（关于我们）**：用真实、克制的语言介绍品牌理念、为什么做这款产品，配合实拍工作/产品图，比套话更能建立信任。
- **Contact Us（联系我们）**：选择 `contact` 模板自带留言表单，并在正文写明客服邮箱、工作时间及预计回复时长（如 24 小时内）。

## 404 页面与 URL 重定向（Redirects）

当某个产品下架、改了 URL 或你从其他平台迁移到 Shopify 时，旧链接会变成 404 死链，不仅流失访客，还会损耗 SEO 权重。

1. 进入 `Content -> Menus -> URL redirects`（或 `Online Store -> Navigation -> View URL redirects`）。
2. 点击 `Create URL redirect`：
   - **Redirect from**：填写失效的旧路径（如 `/products/old-item`）
   - **Redirect to**：填写新的承接页面（如 `/collections/best-sellers` 或替代新品路径）
3. 定期在 Google Search Console 中排查 404 报错并补全 301 重定向。
