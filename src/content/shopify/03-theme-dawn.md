---
title: "03. Dawn 主题装修与 Custom CSS 微调"
description: "基于官方 Dawn 主题精简首页模块，优化移动端首屏视觉与按钮间距。"
group: "阶段二：主题与页面"
order: 3
updatedAt: 2026-12-12
---

## 首页模块精简原则

独立站首屏决定跳出率，建议首页只保留 4-5 个核心区块：

- **Image Banner**：核心卖点 + 单一 CTA 按钮
- **Featured Collection**：4-8 个主打 SKU
- **Image with Text**：品牌故事或核心差异化
- **Multicolumn**：物流、退换货、质保信任背书

## 常用 Custom CSS 片段

在 `Online Store -> Themes -> Customize -> Theme settings -> Custom CSS` 中粘贴：

```css
@media screen and (max-width: 749px) {
  .banner__box {
    padding: 2rem 1.25rem;
  }
  .header {
    padding-top: 8px;
    padding-bottom: 8px;
  }
}
```
