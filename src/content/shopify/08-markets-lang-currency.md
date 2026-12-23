---
title: "08. 多语言与多币种（Shopify Markets）"
description: "通过 Shopify Markets 与官方 Translate & Adapt 插件，快速搭建面向欧美等多国家地区的本地化体验。"
group: "04. 物流与多市场"
order: 8
updatedAt: 2026-12-21
---

## 多语言店铺设置

如果你的流量来自美国以外的非英语市场（如德语、法语、日语、西班牙语），无需建多个店铺，直接在后台开启多语言即可：

1. 进入 `Settings -> Languages`，点击 `Add language` 添加目标语言。
2. 安装 Shopify 官方免费插件 **Shopify Translate & Adapt**。
3. 使用自动翻译完成整站基础内容后，重点人工校对**首页首屏文案、核心商品标题/卖点、导航菜单与结账页提示**。
4. 返回 `Settings -> Languages` 点击 `Publish`，并在 `Settings -> Markets` 中将该语言分配给对应国家市场。

> **URL 规范**：Shopify 会自动为多语言生成子目录 URL（如 `/de`、`/fr`、`/ja`）并自动写入 `hreflang` 标签，对多语种 SEO 非常友好。

## 多币种展示与结算

让海外买家看到自己熟悉的本地货币（如英国看 `GBP`、欧洲看 `EUR`、日本看 `JPY`）能明显减少结账顾虑：

- **前提条件**：开启 **Shopify Payments** 后，即可在 `Settings -> Markets` 中直接开启本地货币结算。
- **价格取整（Price rounding）**：强烈建议在市场货币设置中开启取整规则（例如自动将换算后的 `€29.43` 取整为 `€29.99` 或 `€30.00`），避免页面出现奇怪的小数价格。
- **国家/语言切换器**：在主题编辑器（Theme settings / Footer / Header）中开启 `Country/region selector` 和 `Language selector`，方便买家手动切换。
