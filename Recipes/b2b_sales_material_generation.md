---
name: B2B 销售物料生成配方
version: 2.0
owner: public
description: "一个通用的B2B销售流程，包含策略分析、营销物料生成和辅助销售工具生成三个阶段。"
contextBuildOrder:
  - rules
  - sop
finalOutput:
  - strategy_output
  - assets_output
  - tools_output
---

# 业务流程说明

## 第1步: StrategyAnalysis
- **使用蓝图**: analyze_customer_needs
- **辩论强度**: `2`
- **输入**:
    - `customer` 使用 `customer`
    - `agent` 使用 `agent`
    - `knowledge` 使用 `knowledge`
    - `rules` 使用 `rules`
    - `compliance` 使用 `compliance`
- **输出**: 保存为 `strategy_output`

## 第2步: AssetGeneration
- **使用蓝图**: generate_marketing_assets
- **辩论强度**: `2`
- **输入**:
    - `strategy_result` 使用 `strategy_output`
    - `customer` 使用 `customer`
    - `agent` 使用 `agent`
    - `rules` 使用 `rules`
    - `compliance` 使用 `compliance`
- **输出**: 保存为 `assets_output`

## 第3步: SalesToolGeneration
- **使用蓝图**: generate_sales_tools
- **辩论强度**: `2`
- **输入**:
    - `strategy_result` 使用 `strategy_output`
    - `customer` 使用 `customer`
    - `rules` 使用 `rules`
    - `compliance` 使用 `compliance`
- **输出**: 保存为 `tools_output`
