---
title: "02. 绑定自定义域名与企业邮箱"
description: "将 Cloudflare / Namecheap 域名正确解析到 Shopify，开启 HTTPS 证书并配置专业品牌邮箱。"
group: "01. 入门与准备"
order: 2
updatedAt: 2026-12-21
---

## 为什么必须绑定独立域名

默认生成的 `xxx.myshopify.com` 二级域名缺乏品牌信任感，也无法用于企业邮箱与广告账户长期沉淀。建议在域名注册商（如 Cloudflare Registrar、Namecheap 或 Porkbun）购买主域名后接入 Shopify。

## DNS 解析记录配置

登录你的域名解析控制台，删除根域名 `@` 下旧的 `A` 记录以及多余的 `AAAA` 记录，只保留下面两条标准记录：

| 记录类型 | 主机记录 (Host / Name) | 记录值 (Value / Target) | 代理状态（Cloudflare） |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `23.227.38.65` | 必须设为 **DNS only（灰云）** |
| `CNAME` | `www` | `shops.myshopify.com` | 必须设为 **DNS only（灰云）** |

> **避坑提醒**：如果使用 Cloudflare 解析，开启橙色代理小云朵会导致 Shopify 无法自动签发 SSL 证书，务必切换为灰色 `DNS only`。

## 在 Shopify 后台验证并设为主域名

1. 进入 Shopify 后台 `Settings -> Domains`。
2. 点击 `Connect existing domain`，输入你的域名并点击 `Next`。
3. 点击 `Verify connection` 验证解析是否生效。
4. 等待 10-30 分钟，待 SSL 证书状态由 `SSL Pending` 变为 `Connected` 后，确认该域名已设为 **Primary domain（主域名）**。

## 配置品牌域名邮箱

客服邮箱使用 `support@你的域名.com` 比免费个人邮箱更能提升海外买家信任度：

- **轻量化免费方案**：使用 **Zoho Mail 免费版** 或 **Cloudflare Email Routing（邮件转发）**。
- **配置要点**：在域名 DNS 中按提示添加 `MX`、`TXT (SPF)` 与 `DKIM` 记录，确保订单确认信与客服回复不会进入买家垃圾箱。
- **绑定到店铺**：配置完成后，前往 Shopify `Settings -> Notifications` 验证发件人邮箱（Sender email）。
