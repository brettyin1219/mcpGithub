---
name: (内部)处理单个报告板块
version: 1.0
owner: factory_service
description: "这是一个内部子流程，用于处理单个文本板块，并将其结构化和标准化。"
finalOutput:
  - final_structured_output # 注意：这是子流程的输出，将在聚合步骤中使用
---

# 子业务流程说明

## 第1步: ExtractAndClean
- **使用蓝图**: `extract_structured_report`
- **辩论强度**: `2`
- **输入**:
    - `report_text` 使用 `section_text`
- **输出**: 保存为 `extracted_items_json`

## 第2步: MapToKeys
- **使用蓝图**: `map_report_items_to_keys`
- **辩论强度**: `1`
- **输入**:
    - `structured_items` 使用 `extracted_items_json`
    - `key_dictionary` 使用 `key_dictionary_slice`
- **输出**: 保存为 `mapped_items_json`

## 第3P步: FinalizeOutputs
- **使用蓝图**: `finalize_structured_outputs`
- **辩论强度**: `1`
- **输入**:
    - `mapped_items` 使用 `mapped_items_json`
- **输出**: 保存为 `final_structured_output`