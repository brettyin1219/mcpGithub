// 相对路径: Test_Bench/scaffold_structuring_service_v2.js
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-11 18:10:00
// 代码功能简要描述: V2脚手架脚本。根据“分而治之”的新架构，创建用于分割报告和聚合结果的新蓝图，并创建/更新相应的配方文件。

const fs = require('fs').promises;
const path = require('path');

const log = (message, type = 'INFO') => {
    const colors = { SUCCESS: '\x1b[32m', INFO: '\x1b[36m', WARN: '\x1b[33m', FAIL: '\x1b[31m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type.padEnd(7)}]\x1b[0m ${message}`);
};

const projectRoot = path.resolve(__dirname, '..');

const structure = [
    // 1. 新增的“分割”蓝图
    { type: 'dir', path: 'Blueprints/split_report_into_sections' },
    {
        type: 'file',
        path: 'Blueprints/split_report_into_sections/SOP.txt',
        content: `# SOP: 报告智能分块 (split_report_into_sections)
# 版本号: 1.0.0
# 功能: 将一份完整的、可能包含多页的OCR报告文本，智能地切割成多个独立的、有意义的逻辑板块。

--- BLOCK: SOLVER_GUIDANCE ---

## 1. 核心使命
你的角色是一名经验丰富的医疗档案管理员。你的**唯一任务**是通读整份【原始报告文本】，识别出其中不同的报告单（如“体格检查表”、“血细胞分析”、“CT诊断报告单”等），然后将文本**原封不动地**切割成块。

## 2. 内容生成总纲
*   **识别边界**: 你必须精准地识别每一份独立报告的起始和结束。报告类型、医院名称通常是明显的边界标志。
*   **板块命名**: 切割出的每一个板块，都需要一个简短且有意义的名称作为JSON的键（Key）。例如：\`体格检查\`, \`血细胞分析\`, \`尿液分析\`, \`生化分析\`, \`免疫检验\`, \`CT诊断报告\`, \`心电图报告\`, \`超声报告_消化泌尿\`, \`超声报告_甲状腺\`。
*   **内容保真**: 作为板块值的文本内容，必须是**从原文中100%完整复制**的，不得有任何删改、总结或格式化。
*   **禁止遗漏**: 整份【原始报告文本】的所有内容都必须被分配到某个板块中，不得有任何遗漏。

## 3. 输出JSON结构 (MANDATORY)
你的输出必须是一个单一的JSON对象，其中键是板块名称，值是对应的文本块。

\`\`\`json
{
  "体格检查": "（从“武平县医院体格检查表”开始到“其他 无”结束的完整文本）",
  "血细胞分析": "（从“武平县医院血细胞分析检验报告单”开始到所有备注结束的完整文本）",
  "CT诊断报告": "（...对应的CT报告完整文本...）"
}
\`\`\`

--- END_BLOCK ---

--- BLOCK: VERIFIER_CHECKLIST ---
## 4. 审核清单 (CHECKS)
1. **JSON结构审查**: 输出是否为键值对的JSON对象？
2. **完整性审查**: 对比【原始报告文本】，确认是否有任何文本片段被遗漏，没有被归入任何一个板块？
3. **内容保真审查**: 随机抽取一个板块，对比其内容是否与原文完全一致，没有被篡改或总结？
4. **命名合理性审查**: 板块的命名（Key）是否清晰、准确地反映了其内容？
--- END_BLOCK ---`
    },
    {
        type: 'file',
        path: 'Blueprints/split_report_into_sections/Solver.txt',
        content: `# Solver: 医疗档案分拣员
# 核心工作手册 (SOP)
{{SOP_SOLVER_GUIDANCE}}
# 核心输入信息
## 【原始报告文本】
{{report_text}}
---
# 【最终指令】
严格遵循SOP，将报告文本分割成JSON对象。立即以“{”开始你的回答。`
    },
    {
        type: 'file',
        path: 'Blueprints/split_report_into_sections/Verifier.txt',
        content: `# Verifier: 档案完整性校验器
# 核心校验规则 (SOP)
{{SOP_VERIFIER_CHECKLIST}}
# 待校验的提案
{{proposal}}
# 交叉验证数据
## 【原始报告文本】
{{report_text}}
---
# 【最终指令】
严格对照SOP审查提案。你的全部响应必须是且仅是SOP中指定的审核结论JSON对象。立即以“{”开始你的回答。`
    },

    // 2. 新增的“聚合”蓝图
    { type: 'dir', path: 'Blueprints/aggregate_structured_results' },
    {
        type: 'file',
        path: 'Blueprints/aggregate_structured_results/SOP.txt',
        content: `# SOP: 结构化结果聚合器 (aggregate_structured_results)
# 版本号: 1.0.0
# 功能: 将多个并行处理的、独立的结构化报告板块，合并成一份统一的、完整的最终报告。

--- BLOCK: SOLVER_GUIDANCE ---

## 1. 核心使命
你是一个严谨的数据合并处理器。你的任务是将【各板块处理结果】（一个数组，每个元素都是一份独立的结构化报告）合并成一个单一的、最终的JSON对象。

## 2. 内容生成总纲
*   **合并\`standardized_report\`**: 将所有板块的\`standardized_report\`对象合并成一个大的对象。
*   **合并\`knowledge_base_suggestions\`**: 将所有板块的\`knowledge_base_suggestions\`数组连接成一个大的数组，并进行去重。
*   **合并\`review_queue\`**: 将所有板块的\`review_queue\`数组连接成一个大的数组，并进行去重。
*   **提取元数据**: 从输入中找到并整合一份统一的\`report_metadata\`。

## 3. 输出JSON结构 (MANDATORY)
你的输出必须是单一的、遵循"finalize_structured_outputs"蓝图最终格式的JSON对象。

\`\`\`json
{
  "report_metadata": { ... },
  "standardized_report": {
    "routine.general.height": { ... },
    "lab.cbc.rbc.count": { ... },
    "imaging.ct.chest.maxDiameter": { ... }
  },
  "knowledge_base_suggestions": [ ... ],
  "review_queue": [ ... ]
}
\`\`\`
--- END_BLOCK ---

--- BLOCK: VERIFIER_CHECKLIST ---
## 4. 审核清单 (CHECKS)
1. **结构审查**: 输出是否为最终报告的单一JSON对象格式？
2. **数据完整性**: 最终报告中的项目总数，是否约等于所有输入板块的项目数之和？是否存在大量数据丢失？
--- END_BLOCK ---`
    },
    {
        type: 'file',
        path: 'Blueprints/aggregate_structured_results/Solver.txt',
        content: `# Solver: 最终报告合成器
# 核心工作手册 (SOP)
{{SOP_SOLVER_GUIDANCE}}
# 核心输入信息
## 【各板块处理结果】
{{section_results}}
---
# 【最终指令】
严格遵循SOP，将所有板块的结果合并成一份最终报告。立即以“{”开始你的回答。`
    },
    {
        type: 'file',
        path: 'Blueprints/aggregate_structured_results/Verifier.txt',
        content: `# Verifier: 报告完整性审计
# 核心校验规则 (SOP)
{{SOP_VERIFIER_CHECKLIST}}
# 待校验的提案
{{proposal}}
# 交叉验证数据
## 【各板块处理结果】
{{section_results}}
---
# 【最终指令】
严格对照SOP审查提案。你的全部响应必须是且仅是SOP中指定的审核结论JSON对象。立即以“{”开始你的回答。`
    },

    // 3. 修改主配方
    {
        type: 'file',
        path: 'Recipes/structure_medical_report.md',
        content: `---
name: 结构化体检报告配方
version: 3.0
owner: factory_service
description: "一个采用“分治-并行-聚合”架构的体检报告结构化配方，以提高处理复杂长报告的稳定性和效率。"
finalOutput:
  - final_aggregated_output
---

# 业务流程说明

## 第1步: SplitReport
- **使用蓝图**: \`split_report_into_sections\`
- **辩论强度**: \`1\`
- **输入**:
    - \`report_text\` 使用 \`customer.report_text\`
- **输出**: 保存为 \`split_sections_json\`

## 第2步: ProcessSectionsInParallel (由OrchestrationEngine特殊处理)
- **使用内部配方**: \`_process_report_section\`
- **输入**: \`split_sections_json\`
- **输出**: 保存为 \`section_processing_results\`

## 第3步: AggregateResults
- **使用蓝图**: \`aggregate_structured_results\`
- **辩论强度**: \`1\`
- **输入**:
    - \`section_results\` 使用 \`section_processing_results\`
- **输出**: 保存为 \`final_aggregated_output\`
`
    },

    // 4. 新增内部子配方
    {
        type: 'file',
        path: 'Recipes/_process_report_section.md',
        content: `---
name: (内部)处理单个报告板块
version: 1.0
owner: factory_service
description: "这是一个内部子流程，用于处理单个文本板块，并将其结构化和标准化。"
finalOutput:
  - final_structured_output # 注意：这是子流程的输出，将在聚合步骤中使用
---

# 子业务流程说明

## 第1步: ExtractAndClean
- **使用蓝图**: \`extract_structured_report\`
- **辩论强度**: \`2\`
- **输入**:
    - \`report_text\` 使用 \`section_text\`
- **输出**: 保存为 \`extracted_items_json\`

## 第2步: MapToKeys
- **使用蓝图**: \`map_report_items_to_keys\`
- **辩论强度**: \`1\`
- **输入**:
    - \`structured_items\` 使用 \`extracted_items_json\`
    - \`key_dictionary\` 使用 \`key_dictionary_slice\`
- **输出**: 保存为 \`mapped_items_json\`

## 第3P步: FinalizeOutputs
- **使用蓝图**: \`finalize_structured_outputs\`
- **辩论强度**: \`1\`
- **输入**:
    - \`mapped_items\` 使用 \`mapped_items_json\`
- **输出**: 保存为 \`final_structured_output\`
`
    },
];

// --- 主执行函数 ---
(async () => {
    log("启动 V2 脚手架: 创建“分而治之”架构文件...", "INFO");

    try {
        for (const item of structure) {
            const fullPath = path.join(projectRoot, item.path);
            if (item.type === 'dir') {
                await fs.mkdir(fullPath, { recursive: true });
                log(`创建目录: ${item.path}`, 'SUCCESS');
            } else if (item.type === 'file') {
                await fs.mkdir(path.dirname(fullPath), { recursive: true });
                await fs.writeFile(fullPath, item.content.trim(), 'utf8');
                log(`创建/更新文件: ${item.path}`, 'SUCCESS');
            }
        }
        log("\n🎉 V2 脚手架创建成功！新蓝图和配方已就位。", "SUCCESS");
        log("下一步，我们需要修改 Project_Worker 的核心逻辑以支持并行处理。", "WARN");

    } catch (error) {
        log(`创建过程中发生错误: ${error.message}`, 'FAIL');
        console.error(error);
        process.exit(1);
    }
})();