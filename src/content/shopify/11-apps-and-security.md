---
title: "11. 必备应用精简清单与店铺安全"
description: "克制安装 Shopify App 避免拖慢加载速度，做好两步验证、员工权限隔离与合作伙伴协作。"
group: "05. 运营与上线"
order: 11
updatedAt: 2026-12-21
---

## 安装 App 的核心原则：少即是多

很多新手独立站打开需要 6-8 秒，罪魁祸首往往是装了一堆弹窗、倒计时、假订单提示和花哨挂件。每多装一个前端脚本 App，都会拖慢移动端的首屏加载与转化率。

### 新店起步精简推荐清单

| 需求场景 | 推荐思路 |
| :--- | :--- |
| 评价展示（Reviews） | **Judge.me**（免费版功能就极强，支持带图评价与 SEO 星级结构化数据） |
| 物流追踪查询 | **17TRACK** 或 **ParcelPanel**（独立站自带查单页，减少客服询问） |
| 官方渠道集成 | **Google & YouTube**、**Facebook & Instagram**、**Shopify Translate & Adapt** |
| 表单与客服 | **Shopify Forms**（官方免费弹窗/订阅表单）、**Shopify Inbox**（官方免费在线聊天） |

> **卸载提醒**：如果决定弃用某个第三方 App，卸载前先在 App 设置中关闭 `App embeds`，再删除应用，并检查主题代码是否遗留冗余片段。

## 店铺安全与团队协作规范

1. **强制开启两步验证（2FA）**：在账号安全设置中绑定 Authenticator App（如 Google Authenticator / 1Password），保护店铺资产与收款账户不被篡改。
2. **不要共享店主账号密码**：需要给运营、美工或外包人员开通后台时，通过 `Settings -> Users and permissions` 按最小权限分配独立员工账号。
3. **开发者协作走 Collaborator（合作伙伴）**：请外部开发者协助改主题或修 Bug 时，在 `Settings -> Users and permissions -> Collaborators` 中提供 **Collaborator Request Code**，只勾选其所需的模块权限，完工后及时移除即可。
4. **定期备份主题**：每次修改 Liquid 代码或大改版装修前，先在 `Online Store -> Themes` 中点击 `Duplicate` 复制一份备份主题。
