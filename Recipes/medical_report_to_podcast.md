---
name: 医疗报告转播客配方
version: 2.3.0
owner: public
description: "一个标准的三步流程，将体检报告OCR文本转化为摘要、结构化解读和口语化播客脚本。V2.2版本优化了上下文构建顺序，增强动态人设注入的稳定性。"
contextBuildOrder:
  - rules
  - sop
finalOutput:
  - summary_output
  - interpretation_output
  - podcast_output
---

# 业务流程说明

## 第1步: SummaryGeneration
- **使用蓝图**: `generate_report_summary`
- **辩论强度**: `2`
- **输入**:
    - `report_text` 使用 `report`
- **输出**: 保存为 `summary_output`

## 第2步: InterpretationGeneration
- **使用蓝图**: `generate_report_interpretation`
- **辩论强度**: `2`
- **输入**:
    - `summary_markdown` 使用 `summary_output`
    - `disclaimer_text` 使用 `disclaimer`
- **输出**: 保存为 `interpretation_output`

## 第3步: PodcastGeneration
- **使用蓝图**: `generate_podcast_script`
- **辩论强度**: `2`
- **输入**:
    - `summary_markdown` 使用 `summary_output`
    - `interpretation_json` 使用 `interpretation_output`
- **输出**: 保存为 `podcast_output`