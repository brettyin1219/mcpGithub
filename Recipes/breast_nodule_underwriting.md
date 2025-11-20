---
name: breast nodule underwriting 配方
version: 1.2
owner: public
description: "接收单份乳腺超声报告文本，并使用extract_breast_nodule_labels蓝图进行结构化标签提取。"
contextBuildOrder:
  - rules
  - sop
finalOutput:
  - labeled_output
---

# 业务流程说明

## 第1步: LabelExtraction
- **使用蓝图**: `extract_breast_nodule_labels`
- **辩论强度**: `2`
- **输入**:
    - `customer` 使用 `customer_report`
    - `rules` 使用 `labeling_rules`
- **输出**: 保存为 `labeled_output`