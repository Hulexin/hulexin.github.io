---
title: "09. 订单状态解析与折扣码配置"
description: "读懂 Shopify 订单的付款与履约状态流转，灵活配置百分比折扣、满减、买 X 得 Y 与叠加规则。"
group: "05. 运营与上线"
order: 9
updatedAt: 2026-12-21
---

## 读懂 Shopify 订单核心状态

进入 `Orders` 列表，每笔订单由「付款状态」与「履约状态」两个维度共同描述：

| 维度 | 常见状态 | 含义与下一步操作 |
| :--- | :--- | :--- |
| **付款状态** | `Paid` / `Authorized` / `Pending` / `Refunded` | `Paid` 表示资金已收齐可安排发货；`Authorized` 需人工点击 `Capture payment` 扣款 |
| **履约状态** | `Unfulfilled` / `Partially fulfilled` / `Fulfilled` | 打包发货后点击 `Fulfill items` 录入物流单号与承运商，系统会自动给买家发发货通知邮件 |
| **风控标记** | `Low` / `Medium` / `High` | 遇到 **High Risk（高风险）** 订单切勿直接发货，建议先发邮件核实或直接取消退款防拒付 |

## 常用折扣（Discounts）配置指南

进入 `Discounts -> Create discount`，Shopify 原生支持 4 种核心促销类型：

1. **Amount off products（指定商品减免）**：给特定商品或系列打折（如新品 85 折）。
2. **Amount off order（整单减免）**：例如首单输入 `WELCOME10` 享 9 折，或满 `$100` 减 `$15`。
3. **Buy X get Y（买 X 得 Y）**：适合清库存、买二送一或满额赠小样（注意：买家通常需要将赠品也加入购物车，或配合购物车提示文案引导）。
4. **Free shipping（免运费折扣）**：针对特定活动或 VIP 客户发放免邮码。

## 折扣码 vs 自动折扣与叠加规则

- **Discount code（手动折扣码）**：适合红人带货追踪（给每个博主分配专属码）与邮件订阅首单转化。
- **Automatic discount（自动折扣）**：加购到门槛自动生效，无需买家记代码，大促期间转化率更高。
- **Combinations（叠加规则）**：创建折扣时务必检查勾选框，避免出现「整单 8 折 + 满减 + 买赠」被意外叠加导致亏损。
