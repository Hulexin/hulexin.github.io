---
title: "02. 绑定自定义域名与 SSL 配置"
description: "将 Cloudflare / Namecheap 域名解析到 Shopify，并开启 HTTPS 安全证书。"
group: "阶段一：准备工作"
order: 2
updatedAt: 2026-12-11
---

## DNS 解析记录配置

进入域名服务商控制台，删除多余的 A 记录和 CNAME 记录，只保留以下两条：

| 类型 | 主机记录 (Name) | 记录值 (Value) |
| :--- | :--- | :--- |
| `A` | `@` | `23.227.38.65` |
| `CNAME` | `www` | `shops.myshopify.com` |

## 在 Shopify 后台验证

1. 打开 `Settings -> Domains -> Connect existing domain`。
2. 输入你的域名并点击 `Verify connection`。
3. 等待 10-30 分钟，SSL 证书状态变为 `SSL Pending -> Active` 即绑定成功。

> 如果使用 Cloudflare，记得将这两条记录的代理状态（小云朵）切换为 **DNS only（灰云）**，否则 SSL 证书可能无法自动签发。
