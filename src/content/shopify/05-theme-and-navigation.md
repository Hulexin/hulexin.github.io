---
title: "05. 主题选型、首页装修与导航菜单"
description: "免费主题 Dawn 与付费主题的选择思路、首页高转化模块布局、导航菜单配置与常用 Custom CSS 微调。"
group: "03. 主题与装修"
order: 5
updatedAt: 2026-12-21
---

## 免费主题 vs 付费主题怎么选

进入 `Online Store -> Themes` 可以管理店铺主题。对绝大多数新手与测品期独立站来说，**首选官方免费主题 Dawn**：

- **为什么推荐 Dawn**：代码极轻、加载速度快、官方长期维护、完美适配 Shopify 最新 Blocks 区块功能。
- **什么时候考虑付费主题**：SKU 数量超过 50 个、需要更复杂的 Mega Menu（多级图文菜单）、侧边栏多维筛选或特定视觉风格（如 Prestige、Impulse、Symmetry）时再入手。
- **慎用盗版/来路不明主题**：可能夹带恶意代码、无法升级，甚至触发 Shopify 官方版权下架。

## 首页高转化模块精简结构

首页切忌堆砌过多弹窗和轮播图，建议保持 5-6 个清晰区块：

1. **Announcement Bar（顶部公告栏）**：展示核心利益点，如 `Free Shipping on Orders Over $59`。
2. **Hero Image Banner（首屏主视觉）**：1 句直击痛点的主标题 + 1 个明确行动按钮（如 `Shop Now`）。
3. **Featured Collection（主打产品系列）**：展示 4-8 个核心 SKU，让访客 3 秒内看懂你在卖什么。
4. **Image with Text（品牌与卖点拆解）**：讲清楚产品差异化、材质工艺或使用场景。
5. **Multicolumn（信任背书栏）**：用 3-4 个图标概括全球直邮、30 天无忧退换、安全支付等承诺。
6. **Newsletter（邮件订阅区）**：配合首单 10% 折扣码沉淀私域邮箱。

## 导航菜单（Navigation）配置

进入 `Content -> Menus`（旧版路径为 `Online Store -> Navigation`）：

- **Main menu（顶部主导航）**：控制在 4-6 个一级入口（例如 `Home`、`Shop All`、`Best Sellers`、`About`、`Track Order`），避免换行遮挡视觉。
- **Footer menu（底部页脚导航）**：清晰分为「Shop（分类）」「Support（物流/退换货/联系我们）」「Policies（隐私与服务条款）」三列。

## 常用 Custom CSS 细节微调

在主题编辑器左侧点击 `Theme settings -> Custom CSS`，可直接粘贴轻量样式覆盖，无需修改源码文件：

```css
/* 收紧移动端首屏 Banner 留白，让 CTA 按钮更容易露出 */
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
