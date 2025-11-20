---
name: B2C个性化海报生成配方
version: 2.1
owner: public
description: "一个通用的B2C海报生成流程，先分析客户需求，然后生成匹配的营销海报和话术。"
contextBuildOrder:
  - rules
  - sop
finalOutput:
  - 策略分析结果
  - 营销物料产出
---

# 业务流程说明

本配方通过两个核心步骤，为客户生成一套完整的个性化营销材料。

## 第一步：策略分析

- **使用蓝图**: analyze_customer_needs
- **辩论强度**: 2
- **输入**:
    - `customer` 使用 `customer`
    - `agent` 使用 `agent`
    - `knowledge` 使用 `knowledge`
    - `rules` 使用 `rules`
    - `compliance` 使用 `compliance`
- **输出**: 保存为 策略分析结果

## 第二步：营销物料生成

- **使用蓝图**: generate_marketing_assets
- **辩论强度**: 2
- **输入**:
    - `strategy_result` 使用 `策略分析结果`
    - `customer` 使用 `customer`
    - `agent` 使用 `agent`
    - `rules` 使用 `rules`
    - `compliance` 使用 `compliance`
- **输出**: 保存为 营销物料产出