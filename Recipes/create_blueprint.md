---
name: create blueprint 配方
version: 1.2
owner: factory_service
description: "V1.2 - 增加辩论强度以确保复杂任务收敛"
contextBuildOrder:
  - rules
  - sop
finalOutput:
  - blueprint_package_json
---

# 业务流程说明

## 第1步: DesignNewBlueprint
- **使用蓝图**: `create_new_blueprint`
- **辩论强度**: `3`
- **输入**:
    - `blueprint_name` 使用 `customer.new_blueprint_spec.name`
    - `blueprint_mission` 使用 `customer.new_blueprint_spec.mission`
    - `blueprint_output_description` 使用 `customer.new_blueprint_spec.output_json_description`
    - `example_rules_schema_path` 使用 `customer.new_blueprint_spec.example_rules_schema_path`
- **输出**: 保存为 `blueprint_package_json`