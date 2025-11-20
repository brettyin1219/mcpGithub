---
name: 结构化体检报告配方
version: 3.5
owner: factory_service
description: "V3.5 - 架构优化版。采用“分治-并行-原生聚合”架构，移除了不必要的AI聚合步骤，由引擎直接聚合结果，提升了处理复杂长报告的稳定性、效率和成本效益。简化了并行步骤的输入定义。"
finalOutput:
  - final_aggregated_output
---

# 业务流程说明

## 第1步: PlanSplitting
- **使用蓝图**: `plan_report_splitting`
- **辩论强度**: `1`
- **输入**:
    - `report_text` 使用 `customer.report_text`
- **输出**: 保存为 `splitting_plan_json`

## 第2步: ProcessSectionsInParallel (由OrchestrationEngine特殊处理)
- **使用内部配方**: `_process_report_section`
- **输出**: 保存为 `final_aggregated_output`