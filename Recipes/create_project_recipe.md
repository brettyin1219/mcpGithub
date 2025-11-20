---
name: create project recipe 配方
version: 1.0
owner: factory_service
description: "接收业务目标，自动规划并生成一个新的租户结构和业务配方（Recipe）。"
contextBuildOrder:
  - rules
  - sop
finalOutput:
  - development_plan
---

# 业务流程说明

## 第1步: CreateDevelopmentPlan
- **使用蓝图**: `plan_development_roadmap`
- **辩论强度**: `2`
- **输入**:
    - `business_goal` 使用 `customer.business_goal`
    - `platform_manifest` 使用 `platform_manifest`
- **输出**: 保存为 `development_plan`