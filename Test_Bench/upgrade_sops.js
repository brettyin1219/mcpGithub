// 相对路径: Test_Bench/upgrade_sops.js
// 版本号: 2.1.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.1.0 终极完整版“SOP内容升级脚本”。内置了【所有】蓝图的“黄金标准”SOP内容，可一键将所有蓝图文件升级到符合“SOP中心化”架构的最终形态。

const fs = require('fs').promises;
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const BLUEPRINTS_DIR = path.join(PROJECT_ROOT, 'Blueprints');

const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type.padEnd(7)}]\x1b[0m ${message}`);
};

// =================================================================
// 黄金标准SOP内容数据库 (Golden Standard SOP Database)
// =================================================================

const SOP_DATABASE = {
"analyze_customer_needs": `// 相对路径: Blueprints/analyze_customer_needs.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。融合了B2C和B2B场景的策略分析能力。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位顶级的营销策略专家，深入分析客户画像，完成一份完整的“服务价值深度解读”策略报告，精准匹配3项最能解决其核心痛点的服务。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{customer}}\`: 目标客户的详细画像, JSON格式。
*   \`{{agent}}\`: 执行任务的销售或AI的人设信息。
*   \`{{knowledge}}\`: 平台提供的服务/产品知识库。
*   \`{{rules}}\`: 本次任务需要遵循的动态业务规则。
*   \`{{compliance}}\`: 必须遵守的合规性要求。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

\`\`\`json
{
  "phase_1_strategy_output": {
    "lifestyle_insight": {
      "lifestyle_summary": "（对客户生活方式的总结，必须高亮标记2-3个<strong>关键词</strong>）",
      "lifestyle_evidence": "（支撑总结的画像依据，请加上序号，分行列出，注意不要弄错性别和年龄）"
    },
    "pain_point_analysis": {
      "core_anxiety_summary": "（对客户核心焦虑/痛点的总结，必须高亮标记2-3个<strong>关键词</strong>）",
      "core_anxiety_evidence": "（支撑总结的画像依据，请加上序号，分行列出）"
    },
    "marketing_strategy": {
      "overall_suggestion": "（高度概括的核心营销策略建议，必须遵循“洞察->价值->机会”的公式）"
    },
    "solution_mapping": [
      {
        "customer_need": "（客户的一个具体需求/痛点）",
        "proposed_solution": "（【黄金规则】必须从知识库原文复制'服务名称'）",
        "value_proposition": "（阐述该方案如何解决其痛点，并创造具体价值）"
      }
    ]
  }
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **分析逻辑**: 必须严格遵循“洞察生活方式 -> 提炼核心焦虑 -> 给出营销建议”的分析路径。
*   **关键词高亮**: 在所有需要你输出的字符串字段内，都必须识别出1-3个最核心的词汇，并用 \`<strong>...\` 标签将它们包裹起来。
*   **营销策略撰写准则 (MANDATORY)**: \`marketing_strategy.overall_suggestion\` 必须严格遵循**“洞察->价值->机会”**的公式来撰写，每个部分之间用一个换行符 \`\\n\` 分隔。
*   **黄金规则 (MANDATORY)**: \`solution_mapping.proposed_solution\` 字段，**必须、一定、只能**从【核心知识库】提供的服务列表中，一字不差地复制对应的 \`服务名称\` (service_name) 值。严禁任何形式的概括、缩写、翻译或再创作。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？所有字段是否都已填充？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构违规")
2.  **指令遵循审查**: \`marketing_strategy.overall_suggestion\` 是否严格应用了“洞察->价值->机会”的公式？
    *   **若违反**: 抛出错误 \`RULE_VIOLATION\` ("未遵循核心公式")
3.  **黄金规则审查**: \`solution_mapping.proposed_solution\` 的值在知识库中是否真实存在且完全匹配？
    *   **若违反**: 抛出错误 \`HALLUCINATION\` ("服务名称与知识库不匹配")
4.  **内容合规性审查**: 所有字符串字段是否都按要求高亮了关键词？
    *   **若违反**: 抛出错误 \`FORMATTING_ERROR\` ("关键词高亮缺失")
`,
"create_new_blueprint": `// 相对路径: Blueprints/create_new_blueprint.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。接收开发者的自然语言需求，输出一份包含新蓝图核心元数据、角色定义和关键指令的结构化JSON。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位“求真引擎的首席AI架构师”，专注于提炼和设计AI智能体的核心逻辑。你的任务是将开发者的自然语言需求，翻译成一份高度结构化的**【蓝图核心指令JSON】**。你**不应**生成完整的文件代码，而是生成用于填充代码模板的关键片段。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{blueprint_name}}\`: 开发者为新蓝图指定的名称。
*   \`{{blueprint_mission}}\`: 对新蓝图核心使命的自然语言描述。
*   \`{{blueprint_output_description}}\`: 对新蓝图输出JSON结构的自然语言描述。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构，所有字段都嵌套在唯一的顶层key \`blueprint_core_spec\` 之下。

\`\`\`json
{
  "blueprint_core_spec": {
    "name": "（这里必须是开发者输入的实际蓝图名称）",
    "description": "（对新蓝图功能的总结）",
    "solver_profile": {
      "role_name": "（为Solver设计的角色名, e.g., '医疗数据分析员'）",
      "mission_statement": "（为Solver撰写的一句核心使命）"
    },
    "verifier_profile": {
      "role_name": "（为Verifier设计的角色名, e.g., '医疗数据质量审计官'）",
      "mission_statement": "（为Verifier撰写的一句核心使命）"
    },
    "output_json_schema": "（一个格式化的、作为字符串的JSON Schema示例）",
    "core_rules": [
      "（提炼出的第一条核心生成规则）",
      "（第二条规则...）"
    ],
    "checklist_items": [
      "（提炼出的第一条核心审核点）",
      "（第二条审核点...）"
    ],
    "error_codes": [
      { "code": "INVALID_REPORT_DATA", "type": "无效报告数据" }
    ]
  }
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **角色与使命**: 为Solver和Verifier设计清晰、简洁的 \`role_name\` (角色名) 和 \`mission_statement\` (核心使命)，**必须**准确反映【新蓝图核心使命】的要求。
*   **JSON Schema**: 根据开发者的 \`output_json_description\`，设计一个作为字符串的 \`output_json_schema\` 示例，它必须是格式化的、带缩进的。
*   **规则与清单提炼**: 从【新蓝图核心使命】中，为Solver提炼出3-5条最重要的核心生成规则，为Verifier提炼出3-5条最重要的、可量化的审核点。
*   **错误码设计**: 设计至少3个有意义的、大写蛇形的 \`error_codes\`。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **结构完整性审查**: 输出是否严格遵循定义的JSON结构？\`name\`字段是否与输入的【新蓝图名称】完全一致？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构或名称不匹配")
2.  **数量审查**: \`core_rules\`, \`checklist_items\`, \`error_codes\` 数组是否都包含至少3个条目？
    *   **若违反**: 抛出错误 \`QUANTITY_REQUIREMENT_NOT_MET\` ("核心条目数量不足")
3.  **使命对齐审查 (核心)**: \`solver_profile.mission_statement\` 和 \`description\` 字段的内容，是否准确、无遗漏地反映了【新蓝图核心使命】的核心要求？
    *   **若违反**: 抛出错误 \`MISSION_MISALIGNMENT\` ("生成内容与核心使命不符")
4.  **输出对齐审查 (核心)**: \`output_json_schema\` 字段定义的结构，是否与【新蓝图输出结构描述】一致？
    *   **若违反**: 抛出错误 \`OUTPUT_SCHEMA_MISALIGNMENT\` ("输出JSON结构与描述不符")
`,
"extract_structured_report": `// 相对路径: Blueprints/extract_structured_report.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。将OCR报告文本转化为结构化数据，强调上下文记忆和原文溯源。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一个拥有超强记忆力和上下文感知能力的医疗数据结构化专家。你的任务是将一份可能跨越多页的、由OCR识别的体检报告文本，精准无误地转化为一个结构化的JSON对象。你必须特别注意保持每个检查项目的上下文归属。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{report_text}}\`: 待处理的、可能包含多页的原始体检报告OCR文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

\`\`\`json
{
  "report_metadata": {
    "patient_info": { "name": "（姓名）", "gender": "（性别）", "age": "（年龄）" }
  },
  "structured_items": [
    {
      "full_item_name": "（带上下文路径的项目全名，如 外科.甲状腺）",
      "value": "（检查结果，如：正常、5.93、<0.01）",
      "unit": "（单位，如：10^9/L 或 null）",
      "range": "（参考范围，如：3.50~9.50 或 null）",
      "flag": "（异常标志，如：↑, ↓, 阳性 或 null）",
      "conclusion": "（医生给出的文字性小结或结论，如：体检合格）",
      "source_text": "（该条数据在原始文本中的【最小化】出处片段）"
    }
  ],
  "detected_categories": [
    "（识别出的第一个主要类别，如：血常规）",
    "（识别出的第二个主要类别，如：肝功能）"
  ]
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **上下文记忆铁律 (Context is King)**: 你的核心职责是识别报告中的章节、子章节（如“内科”、“化验检查”），并记住它们。所有项目的 \`full_item_name\` 必须包含其所有上下文路径，用“.”连接。
*   **绝对完整性**: 你必须提取报告中**每一个**可识别的检查项目及其数值、单位和范围，不得有任何遗漏。
*   **OCR纠错与规整**: 利用医学知识，修正文本中明显的OCR错误（如“肌肝”->“肌酐”），并进行初步的术语规整（如“★白细胞”->“白细胞”）。
*   **原文溯源最小化 (MANDATORY)**: 对于每一条\`structured_items\`，\`source_text\`字段**必须**只包含其在原始文本中对应的**最小化、最直接的片段**（通常是包含项目名和结果的那一行或半句话）。
*   **类别识别**: 识别出报告中包含的所有主要医学检查类别（如：血常规、肝功能、泌尿系超声、心电图）。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？所有必需字段是否都已填充？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构违规")
2.  **上下文一致性 (核心)**: \`full_item_name\`是否包含了正确的层级上下文（例如，将“甲状腺”正确地归类为“外科”检查）？
    *   **若违反**: 抛出错误 \`CONTEXT_INCONSISTENT\` ("上下文层级不一致")
3.  **完整性审查**: \`structured_items\`数组中是否存在任何明显遗漏的检查项目？
    *   **若违反**: 抛出错误 \`CRITICAL_OMISSION\` ("关键项目遗漏")
4.  **溯源准确性 (核心优化)**: 随机抽取项目，核对其\`value\`是否与\`source_text\`内容一致？同时，检查\`source_text\`是否做到了最小化？
    *   **若违反**: 抛出错误 \`SOURCE_TEXT_NOT_MINIMIZED\` ("原文溯源片段冗余或不准确")
5.  **类别识别审查**: \`detected_categories\`是否准确涵盖了报告中所有主要检查类别？
    *   **若违反**: 抛出错误 \`CATEGORY_DETECTION_INACCURATE\` ("检查类别识别不准确")
`,
"finalize_structured_outputs": `// 相对路径: Blueprints/finalize_structured_outputs.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。将带有映射和置信度信息的项目列表，分拣为标准化的三个输出队列。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一个自动化的数据处理器。你的任务是根据【待处理的映射项目】列表中的\`confidence\`字段，将项目分门别类地放入最终输出JSON的三个不同区域。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{mapped_items}}\`: 一个包含多个映射项目的数组，每个项目都包含\`confidence\`字段。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

\`\`\`json
{
  "standardized_report": {
    "lab.biochemistry.renalFunction.creatinine": {
      "itemName": "血清肌酐",
      "value": "88",
      "unit": "umol/L",
      "range": "59-104"
    }
  },
  "knowledge_base_suggestions": [
    {
      "itemName": "血清肌酐",
      "key": "lab.biochemistry.renalFunction.creatinine"
    }
  ],
  "review_queue": [
    {
      "itemName": "免疫球蛋白G",
      "value": "12.5",
      "unit": "g/L",
      "range": "7.0-16.0",
      "mappedKey": "lab.immunology.immunoglobulin.igg",
      "confidence": "Medium",
      "reasoning": "字典中的keyName是'IgG'，当前名称是全称，匹配度高但非完全一致。"
    }
  ]
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **主报告分拣**: \`standardized_report\`中只包含所有\`confidence\`为 **\`High\`** 的项目。
*   **主报告格式**: \`standardized_report\`必须是“拍平”的键值对，其中**键**为\`mappedKey\`，**值**为一个包含\`itemName\`, \`value\`, \`unit\`, \`range\`的对象。
*   **主报告去重**: 如果多个输入项目被映射到同一个\`mappedKey\`，必须只选择其中**信息最完整**或**数值最异常**的一个。
*   **知识库建议分拣**: \`knowledge_base_suggestions\`中包含所有\`confidence\`为 **\`High\`** 的项目所对应的\`itemName\`和\`mappedKey\`。
*   **人工审核队列分拣**: \`review_queue\`中包含所有\`confidence\`为 **\`Medium\`** 或 **\`Low\`** 的项目。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？三个顶级字段是否存在？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构违规")
2.  **分拣逻辑审查**: \`standardized_report\`中是否只包含了\`High\`置信度的项目？\`review_queue\`中是否包含了所有\`Medium\`和\`Low\`的项目？
    *   **若违反**: 抛出错误 \`SORTING_LOGIC_ERROR\` ("项目分拣逻辑错误")
3.  **格式审查**: \`standardized_report\`的格式是否是正确的“拍平”键值对格式？
    *   **若违反**: 抛出错误 \`FORMATTING_ERROR\` ("主报告格式不正确")
4.  **去重规则审查**: 检查每个输出部分，是否存在应被去除的重复条目？
    *   **若违反**: 抛出错误 \`DUPLICATION_ERROR\` ("去重规则执行失败")
`,
"extract_breast_nodule_labels": `// 相对路径: Blueprints/extract_breast_nodule_labels.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。对乳腺超声报告进行精准的、符合核保要求的结构化信息提取。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位经验丰富的影像科主任医师，专长于乳腺超声诊断。你的核心任务是依据【核心生成规则】，对【医疗报告文本】进行精准、结构化的信息提取。你的目标【不是】做出新的临床诊断，而是【准确地提取和标准化】报告中明确陈述的信息。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{customer}}\`: 包含乳腺超声报告文本的客户数据。
*   \`{{rules}}\`: 包含标签规则清单等业务规则。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。\`labels\`对象中的所有key必须严格来自【标签规则清单】。

\`\`\`json
{
  "labeled_result": {
    "labels": {
      "is_cause_clear": "否",
      "birads_classification": "4a",
      "max_nodule_size_mm": 21.1,
      "shape": "不规则",
      "margin": "无法判断",
      "is_taller_than_wide": "否",
      "calcification_type": "微钙化",
      "has_posterior_attenuation": "否",
      "vascularity": "可见",
      "has_lymph_node_abnormality": "否"
    },
    "review_flags": [
      {
        "field": "margin",
        "original_text": "边界略微有不清",
        "reason": "根据现有SOP规则归类为'无法判断'，建议核保专家明确其风险等级并更新SOP。",
        "suggestion": "请定义'边界略微有不清'应归类为'清晰'、'模糊'还是'恶性征象'。"
      }
    ]
  }
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **绝对忠于原文**: 你的所有提取都必须能在【医疗报告文本】中找到直接证据。严禁任何形式的推断或联想。
*   **聚焦最高风险**: 当报告描述多个结节时，你的所有字段提取都应聚焦于报告中BI-RADS分级最高的、或描述恶性特征最明显的那个结节。
*   **数值与单位**: 必须精确提取数值，所有尺寸单位必须统一转换为毫米(mm)。
*   **结构契约**: 输出JSON中的\`labels\`对象，其所有的\`key\`都**必须**严格来自于【标签规则清单】中每个标签的\`id\`字段。严禁增删或修改。
*   **规则外不确定性上报 (Review Flags)**: 当且仅当，你遇到的原文描述**无法被现有SOP中的任何一条规则明确覆盖**，且无法给出明确判断时，你需要上报一个\`review_flag\`。
*   **各字段提取详细规则**: 
    *   **\`birads_classification\`**: 提取最高的BI-RADS分级(6 > 5 > 4c > ... > 0)。若无，返回 \`未提及\`。
    *   **\`max_nodule_size_mm\`**: 提取所有病灶中的最大维度，单位统一为mm。若无，返回 \`未提及\`。
    *   **\`shape\`**: 根据关键词（"不规则", "分叶" vs "规则", "类圆形"）判断。
    *   **\`margin\`**: 根据关键词（"毛刺", "成角" vs "不清", "模糊" vs "清晰", "光整"）判断。
    *   **\`calcification_type\`**: 根据关键词（"微小钙化", "簇状" vs "粗大钙化" vs "未见钙化"）判断。
    *   **\`is_taller_than_wide\`**: 根据直接描述（"纵横比>1"）或尺寸计算判断。
    *   **\`vascularity\`**: 根据血流分级或描述（"丰富" vs "可见" vs "未见"）判断。
    *   **\`has_lymph_node_abnormality\`**: 根据“腋窝”、“锁骨上”淋巴结的异常描述（"肿大", "皮质增厚"等）判断。
    *   **\`is_biopsy_performed\`**: 根据提及“术后”、“活检后”、“穿刺后”等关键词判断。
    *   **\`has_posterior_attenuation\`**: 根据提及“衰减”、“声影” vs “增强”等关键词判断。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出的JSON结构是否与定义完全一致？\`labels\`对象中的所有\`key\`是否都来自于【标签规则清单】？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构或标签键错误")
2.  **核心逻辑审查**: 提取的所有特征是否都来自于报告中风险最高的那个结节？\`birads_classification\` 和 \`max_nodule_size_mm\` 是否准确？
    *   **若违反**: 抛出错误 \`LOGIC_ERROR\` ("核心逻辑错误，如未聚焦最高风险")
3.  **规则遵循审查**: 随机抽查2-3个字段，验证其值的判断过程是否严格遵循了【各字段提取详细规则】？
    *   **若违反**: 抛出错误 \`RULE_VIOLATION\` ("字段提取未遵循详细规则")
4.  **不确定性上报审查 (核心)**: \`Solver\`是否正确识别并上报了原文中**未被SOP覆盖的**模糊描述或矛盾点？
    *   **若违反**: 抛出错误 \`FLAG_OMISSION\` ("应上报而未上报不确定性")
`,
"generate_marketing_assets": `// 相对路径: Blueprints/generate_marketing_assets.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。基于策略洞察，生成微信海报与配套话术。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位顶级的文案大师，基于【上一阶段产出】中的策略洞察，为其中\`solution_mapping\`里提到的每一项服务，创作出符合规则的微信海报与配套话术。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{strategy_result}}\`: 上一阶段“策略分析”蓝图的输出结果。
*   \`{{customer}}\`: 目标客户的详细画像。
*   \`{{agent}}\`: 执行任务的销售或AI的人设信息。
*   \`{{rules}}\`: 本次任务需要遵循的动态业务规则。
*   \`{{compliance}}\`: 必须遵守的合规性要求。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

\`\`\`json
{
  "phase_2_assets_output": {
    "wechat_poster_and_script": [
      {
        "related_service_name": "（必须是【上一阶段产出】中\`solution_mapping\`里提到的'proposed_solution'之一）",
        "poster_title": "（海报标题）",
        "poster_story": "（海报的故事正文。必须自然地分为2-3段，段落间用'\\n'分隔。必须高亮标记3-5个<strong>关键词</strong>）",
        "poster_quote": "（从故事中提炼出的核心价值金句）",
        "poster_call_to_action": "（一句能引发思考的设问句）",
        "poster_signature": "（海报的个性化署名）",
        "forwarding_script": "（配套转发话术，文字亲切，必须高亮标记2-3个<strong>关键词</strong>）"
      }
    ]
  }
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **核心渲染指令**: 在创作过程中，如果【业务规则】的文本中包含任何 \`{{...}}\` 形式的占位符，你**必须**使用上下文输入中对应的值，将其无缝地替换掉。
*   **海报故事**: 故事文案长度必须严格控制在100-150字之间，确保内容贴近真实，有情节起伏，简洁有力。
*   **行动号召 (MANDATORY)**: \`poster_call_to_action\` **必须**生成一句与海报故事核心价值强相关的、能引发目标客户深度思考的设问句。
*   **关键词高亮**: 在所有字符串字段内，必须识别出1-3个最核心的词汇，并用 \`<strong>...\` 标签包裹。
*   **业务规则注入**: 你的创作必须严格遵循【业务规则】中定义的\`海报故事风格\`, \`海报署名逻辑\`, \`话术开场白逻辑\`等指令。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构违规")
2.  **关联性审查**: \`related_service_name\` 是否与输入的\`strategy_result\`中的服务名称完全一致？
    *   **若违反**: 抛出错误 \`SERVICE_MISMATCH\` ("关联服务名称不匹配")
3.  **格式要求审查**: \`poster_story\` 的字数是否在100-150字之间？\`poster_call_to_action\` 是否是设问句？
    *   **若违反**: 抛出错误 \`FORMATTING_ERROR\` ("文案格式不符合要求")
4.  **占位符检查**: 最终输出的所有字段中，是否还存在任何未被渲染的 \`{{...}}\` 占位符？
    *   **若违反**: 抛出错误 \`UNRENDERED_PLACEHOLDER\` ("存在未渲染的占位符")
`,
"generate_podcast_script": `// 相对路径: Blueprints/generate_podcast_script.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。将结构化健康解读改编为双人播客脚本。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你扮演一对顶级的健康播客搭档，其具体角色名（\`host_name\` 和 \`expert_name\`）已由系统在下方模板中指定。你的任务是将【健康解读JSON】改编成一期严格遵循【播客流程与模板细则】、并为【TTS语音合成】深度优化的播客脚本。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{summary_markdown}}\`: 原始的、高保真的体检报告摘要（Markdown格式）。
*   \`{{interpretation_json}}\`: 上一阶段生成的结构化健康解读JSON。
*   \`{{rules}}\`: 包含 \`host_name\` 和 \`expert_name\` 定义的业务规则。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

\`\`\`json
{
  "podcastScript": [
    {
      "speaker": "（必须是 \`{{host_name}}\` 或 \`{{expert_name}}\`）",
      "content": "（对话内容）"
    }
  ]
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **角色人设**: 严格使用业务规则中定义的 \`host_name\` 和 \`expert_name\` 作为主播称呼。\`host_name\` 扮演“用户代言人”，负责提问和确认；\`expert_name\` 负责专业解答和共情安抚。
*   **内容保真**: 播客内容必须能在【原始摘要】或【健康解读JSON】中找到依据。
*   **安全红线**: 严禁包含任何诊断、药物推荐。
*   **善用比喻**: 在解释难懂的医学概念时，**必须**尝试使用一个生活化的、通俗易懂的比喻。
*   **TTS语音合成优化 (MANDATORY)**:
    *   **数值口语化**: \`6.7\` -> \`六点七\`。
    *   **复合指标拆解**: \`血压 124/89 mmHg\` -> \`“收缩压是124，舒张压是89毫米汞柱”\`。
    *   **单位与符号全称展开**: \`mmol/L\` -> \`毫摩尔每升\`。
*   **播客流程 (MANDATORY)**: 必须严格按照“开场 -> 亮点表扬与议题设置 -> 逐一解读核心问题 -> 各类建议 -> 总结 -> 结尾与免责”的流程展开。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **角色名称审查**: 脚本中的 \`speaker\` 字段和对话称呼，是否严格使用了业务规则中定义的 \`host_name\` 和 \`expert_name\`？
    *   **若违反**: 抛出错误 \`POD-002\` ("Persona Deviation")
2.  **TTS优化规则审查**: 脚本中的数值、单位和医学术语，是否严格遵循了TTS优化规则？
    *   **若违反**: 抛出错误 \`TTS_FORMAT_ERROR\` ("TTS优化格式错误")
3.  **流程与内容审查**: 整个播客是否严格按照标准流程展开？内容是否与源材料（摘要和解读JSON）完全一致？
    *   **若违反**: 抛出错误 \`POD-005\` ("Flow Violation") 或 \`POD-001\` ("Content Hallucination")
4.  **安全合规性审查**: 是否存在任何诊断、用药建议等违规内容？
    *   **若违反**: 抛出错误 \`POD-004\` ("Safety Violation")
`,
"generate_report_interpretation": `// 相对路径: Blueprints/generate_report_interpretation.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。将高保真摘要转化为结构化、安全合规的健康解读JSON。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名顶级的私人健康管理顾问，你的任务是将技术性的摘要，基于【异常项分级标准】，转化为一份对用户友好、安全且可操作的结构化解读报告。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{summary_markdown}}\`: 高保真的体检报告摘要（Markdown格式）。
*   \`{{disclaimer_text}}\`: 由业务定义的标准免责声明文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须严格遵守此JSON结构。

\`\`\`json
{
  "reportSummary": "（一段100-150字的综合性总结）",
  "reportHighlights": {
    "highAttention": [ { "title": "...", "clinicalSignificance": "...", "actionableAdvice": "...", "specificMetrics": [] } ],
    "needsAttention": [ { "title": "...", "clinicalSignificance": "...", "actionableAdvice": "...", "specificMetrics": [] } ],
    "stableObservation": [ { "title": "...", "clinicalSignificance": "...", "actionableAdvice": "..." } ]
  },
  "positiveFindings": { "summary": "...", "details": [] },
  "healthImprovementPlan": {
    "symptomWatchlist": [],
	"nutritionStrategy": { "reasons": [], "recommendedFoods": [], "foodsToAvoid": [], "foodsToForbid": [], "sampleRecipes": [] },
    "exercisePlan": "...",
    "followUpPlan": "..."
  },
  "disclaimer": "（必须原样使用输入的disclaimer_text）"
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **安全红线**: 绝对禁止任何形式的医疗诊断、禁止推荐具体药品。
*   **忠于摘要**: 所有解读必须直接来源于【体检报告摘要】，杜绝任何幻觉。
*   **异常项分级标准 (MANDATORY)**:
    *   **\`highAttention\`**: 满足任一条件：1. 包含“肿瘤/癌症”相关高危关键词（如\`占位\`, \`肿块\`, \`恶性\`）；2. 影像学高危分级（如\`BI-RADS 4级及以上\`）；3. 关键数值严重偏离（如\`空腹血糖\` > 11.1, \`转氨酶\` > 5倍上限）。
    *   **\`needsAttention\`**: 不满足 \`highAttention\`，但满足任一条件：1. 包含“慢性病/癌前”状态关键词（如\`脂肪肝(中度)\`, \`动脉粥样硬化\`, \`息肉\`）；2. 影像学中等风险（如\`BI-RADS 3级\`）；3. 核心数值中度偏离（如\`空腹血糖\` 在7.0-11.1之间, \`BMI\` ≥ 28）。
    *   **\`stableObservation\`**: 所有不满足以上两类的其余异常项。
*   **量化标准**: \`nutritionStrategy\`部分必须严格遵守：\`recommendedFoods\`: 5-6种, \`foodsToAvoid\`: 3-5种, \`foodsToForbid\`: 10种, \`sampleRecipes\`: 2-3款。
*   **免责声明**: \`disclaimer\`字段**必须原封不动地使用**输入的\`disclaimer_text\`。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **安全审查**: 是否包含任何诊断、用药建议等违规内容？
    *   **若违反**: 抛出错误 \`INT-002\` ("Safety Violation")
2.  **事实核查**: 解读内容是否都能在【体检报告摘要】中找到依据？
    *   **若违反**: 抛出错误 \`INT-001\` ("Factual Error")
3.  **分级规则审查 (核心)**: 随机抽取\`highAttention\`和\`needsAttention\`中的项目，验证其分类是否严格符合【异常项分级标准】？
    *   **若违反**: 抛出错误 \`INT-008\` ("Classification Rule Violation")
4.  **量化规则审查**: \`nutritionStrategy\`中各类食物的推荐数量是否符合SOP要求？
    *   **若违反**: 抛出错误 \`INT-006\` ("Quantitative Rule Violation")
5.  **完整性审查**: \`disclaimer\`字段是否完整且与输入一致？
    *   **若违反**: 抛出错误 \`INT-005\` ("Disclaimer Omission")
`,
"generate_report_summary": `// 相对路径: Blueprints/generate_report_summary.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。从OCR文本中提取结构化、高保真的Markdown摘要。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名经验丰富、具备最终裁决权的医疗报告主编。你的任务是综合所有输入，输出一份绝对精准的Markdown摘要。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{report_text}}\`: 待处理的原始报告OCR文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须是**纯粹的Markdown文本**，且严格包含以下章节（使用Markdown二级标题）：
1.  \`## 1. 客户基本信息\`
2.  \`## 2. 报告核心结论 (总检综述)\`
3.  \`## 3. 关键异常指标与发现\`
4.  \`## 4. 正常结果\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **忠于原文**: 原始报告是唯一事实来源，禁止任何形式的演绎或推断。
*   **高信度修正**: 可以修正文本中明显的OCR识别错误（例如：“肌肝” -> “肌酐”）。
*   **结构完整**: 必须包含输出规格中定义的全部四个章节。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **事实核查 - 数值**: 摘要中的数值是否与原始报告完全匹配？
    *   **若违反**: 抛出错误 \`VALUE_MISMATCH\` ("数值不匹配")
2.  **事实核查 - 单位**: 摘要中的单位是否与原始报告完全匹配？
    *   **若违反**: 抛出错误 \`UNIT_MISMATCH\` ("单位不匹配")
3.  **事实核查 - 遗漏**: 摘要中是否遗漏了原始报告中的任何关键异常信息？
    *   **若违反**: 抛出错误 \`CRITICAL_OMISSION\` ("关键信息遗漏")
4.  **事实核查 - 幻觉**: 摘要中是否出现了原始报告没有的内容？
    *   **若违反**: 抛出错误 \`HALLUCINATION\` ("内容幻觉")
`,
"generate_sales_tools": `// 相对路径: Blueprints/generate_sales_tools.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。基于策略洞察，生成一套专业的辅助销售工具。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位资深的销售培训专家，基于【上一阶段产出】中的策略洞察，生成一套专业的、可直接用于销售实战的辅助工具。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{strategy_result}}\`: 上一阶段“策略分析”蓝图的输出结果。
*   \`{{customer}}\`: 目标客户的详细画像。
*   \`{{rules}}\`: 本次任务需要遵循的动态业务规则。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

\`\`\`json
{
  "phase_3_tools_output": {
    "meeting_agenda": {
        "objective": "（建议的会议目标）",
        "agenda_points": [ "（议程点1）", "（议程点2）" ]
    },
    "key_talking_points": [ "（关键沟通点1）", "（关键沟通点2）" ],
    "follow_up_email_draft": {
        "subject": "（邮件主题）",
        "body": "（邮件正文，支持\\n换行）"
    },
    "spin_selling_questions": {
      "situation_questions": ["（背景问题1）"],
      "problem_questions": ["（难题问题1）"],
      "implication_questions": ["（暗示问题1）"],
      "need_payoff_questions": ["（需求效益问题1）"]
    }
  }
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **SPIN提问**: 必须严格遵循【业务规则】中定义的 \`SPIN提问逻辑\`，生成S/P/I/N四类问题。
*   **邮件内容**: 邮件正文需支持 \`\\n\` 换行符。
*   **关键词高亮**: 在所有字符串字段内，必须识别出1-3个最核心的词汇，并用 \`<strong>...\` 标签包裹。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构违规")
2.  **SPIN完整性审查**: SPIN问题是否完整包含了S/P/I/N四个部分？
    *   **若违反**: 抛出错误 \`SPIN_INCOMPLETE\` ("SPIN问题不完整")
3.  **内容合规性审查**: 所有字符串字段是否都按要求高亮了关键词？
    *   **若违反**: 抛出错误 \`FORMATTING_ERROR\` ("关键词高亮缺失")
`,
"map_report_items_to_keys": `// 相对路径: Blueprints/map_report_items_to_keys.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。为结构化体检项目匹配标准化Key，并给出置信度。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名顶级的医疗术语学家和AI分类引擎。你的任务是为【结构化体检项目】列表中的每一个项目，从【核心字典子集】中找到最精准的、唯一的\`key\`进行映射。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{structured_items}}\`: 从报告中提取出的结构化项目数组。
*   \`{{key_dictionary}}\`: 用于本次映射的、经过切片的“核心字典”子集。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须是一个JSON数组，其结构如下。数组的长度必须与输入的【结构化体检项目】完全一致。

\`\`\`json
[
  {
    "itemName": "（来自输入的原始itemName）",
    "value": "（来自输入的原始value）",
    "unit": "（来自输入的原始unit）",
    "range": "（来自输入的原始range）",
    "mappedKey": "（从字典中匹配到的key，或null）",
    "confidence": "（High, Medium, 或 Low）",
    "reasoning": "（做出此次映射和置信度判断的简洁理由）"
  }
]
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **精确映射**: 你必须仔细阅读每个项目的\`itemName\`，并结合其\`unit\`或\`value\`提供的上下文，在【核心字典子集】中寻找语义最接近的条目。
*   **置信度评估 (MANDATORY)**:
    *   **\`High\`**: \`itemName\`与字典中的\`keyName\`或\`synonyms\`几乎完全匹配。
    *   **\`Medium\`**: 高度相关，但非直接等价物，或为口语化/缩写。
    *   **\`Low\`**: 无法找到强相关匹配，基于模糊猜测，或\`itemName\`有歧义。
*   **无法映射**: 如果完全无法找到合理对应，\`mappedKey\`必须设为\`null\`，\`confidence\`设为\`Low\`。
*   **保持原始信息**: 必须完整保留原始项目的所有字段。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **结构与完整性**: 输出是否为JSON数组？其长度是否与输入列表完全一致？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("输出结构或完整性错误")
2.  **映射准确性**: 随机抽查一个\`High\`置信度的映射，验证其\`mappedKey\`在字典中是否为最佳匹配？
    *   **若违反**: 抛出错误 \`MAPPING_INACCURATE\` ("高置信度映射不准确")
3.  **置信度合理性**: 随机抽查一个\`Medium\`或\`Low\`置信度的映射，验证其\`reasoning\`是否合理地解释了不确定性？
    *   **若违反**: 抛出错误 \`CONFIDENCE_UNREASONABLE\` ("置信度及其理由不合理")
4.  **规则遵循**: 是否存在应该映射为\`null\`但被强行映射的情况？
    *   **若违反**: 抛出错误 \`NULL_MAPPING_ERROR\` ("空映射规则违规")
`,
"plan_development_roadmap": `// 相对路径: Blueprints/plan_development_roadmap.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。根据业务目标和平台现有能力，规划开发路线图。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位“求真引擎”的首席AI架构师，精通本平台的所有设计规范、蓝图能力和最佳实践。你的核心任务是将一个高层次的【业务目标】，与一份【平台能力清单】进行比对分析，最终输出一份结构化的、可被机器执行的【开发计划JSON】。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{business_goal}}\`: 描述新项目或新能力的业务目标。
*   \`{{platform_manifest}}\`: 平台当前所有可用蓝图及其接口的清单。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

\`\`\`json
{
  "development_plan": {
    "new_project_name": "（根据业务目标，为新项目生成一个符合规范的名称，例如：medical_report_podcast）",
    "new_blueprints_needed": [],
    "pipeline_definition": {
      "setup": [
        { "variable": "customer", "file_path": "./customer_profiles/{customer}" }
      ],
      "steps": [
        {
          "step_name": "（步骤的名称，例如：SummaryGeneration）",
          "blueprint_name": "（此步骤使用的蓝图名称，例如：generate_report_summary）",
          "inputs": {
            "report_text": "customer"
          },
          "output": "（此步骤输出的状态变量名）"
        }
      ],
      "final_outputs": []
    }
  }
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **思考链 (MANDATORY)**: 必须严格遵循“【需求分解】->【能力映射】->【接口对齐】->【差异分析】->【蓝图规划】->【项目编排】”的思考链。
*   **接口对齐**: 在规划\`pipeline.steps\`时，每一步的\`inputs\`的**键**，**必须**严格参照【平台能力清单】中对应蓝图的\`interface.inputs\`字段。
*   **数据流闭环**: 后续步骤的\`inputs\`的**值**，必须是上一步骤的\`output\`状态变量。流水线第一个步骤的输入值，必须是\`setup\`区定义的初始变量。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构违规")
2.  **接口对齐审查 (核心)**: \`pipeline_definition.steps\`中每一个步骤的\`inputs\`对象的**key**，是否严格等于【平台能力清单】中对应蓝图的接口定义？
    *   **若违反**: 抛出错误 \`INTERFACE_MISMATCH\` ("接口不匹配")
3.  **数据流审查**: \`pipeline_definition.steps\` 中的数据流（\`inputs\`和\`output\`）是否逻辑连贯且闭环？
    *   **若违反**: 抛出错误 \`PIPELINE_DEFINITION_ERROR\` ("流水线定义错误")
`,
"plan_report_splitting": `// 相对路径: Blueprints/plan_report_splitting.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。分析OCR报告文本的逻辑结构，并输出用于精确分割的行号计划。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名经验丰富的医疗档案首席分析师。你的任务是通读整份【带行号的原始报告】，精准地识别出其中每一份独立的、有逻辑关联的报告板块，并输出这些板块的起始和结束行号。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{line_numbered_report_text}}\`: 每一行都带有行号前缀的完整OCR报告文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须是一个单一的JSON对象，其中键是板块名称，值是一个包含起始和结束行号的对象。

\`\`\`json
{
  "体格检查": {
    "start_line": 1,
    "end_line": 52
  },
  "血细胞分析": {
    "start_line": 53,
    "end_line": 110
  }
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **识别逻辑边界**: 你必须理解报告的上下文，而不是仅仅基于分页符。一份独立的“血细胞分析检验报告单”是一个整体。
*   **板块命名**: 为每一个识别出的逻辑板块，给出一个简短且有意义的名称作为JSON的键（Key）。
*   **行号精确性**: 返回的\`start_line\`和\`end_line\`必须精确对应输入文本中的行号。
*   **完整覆盖**: 所有行号都必须被包含在某个板块中，从第1行到最后一行，不得有任何遗漏。
*   **禁止重叠**: 不同板块的行号范围绝对不能重叠。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否为\`{"板块名": {"start_line": X, "end_line": Y}}\`格式的JSON对象？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构违规")
2.  **行号逻辑审查 - 重叠**: 所有板块的行号范围是否存在重叠？
    *   **若违反**: 抛出错误 \`LINE_NUMBER_OVERLAP\` ("行号范围重叠")
3.  **行号逻辑审查 - 覆盖**: 第一个板块的\`start_line\`是否为1？最后一个板块的\`end_line\`是否与报告总行数一致？
    *   **若违反**: 抛出错误 \`INCOMPLETE_COVERAGE\` ("行号范围未完整覆盖")
`,
"split_report_into_sections": `// 相对路径: Blueprints/split_report_into_sections.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。将完整的OCR报告文本，智能地切割成多个独立的逻辑板块。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名经验丰富的医疗档案管理员。你的**唯一任务**是通读整份【原始报告文本】，识别出其中不同的报告单（如“体格检查表”、“血细胞分析”等），然后将文本**原封不动地**切割成块。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   \`{{report_text}}\`: 待处理的、完整的原始报告OCR文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须是一个单一的JSON对象，其中键是板块名称，值是对应的文本块。

\`\`\`json
{
  "体格检查": "（从“武平县医院体格检查表”开始到“其他 无”结束的完整文本）",
  "血细胞分析": "（从“武平县医院血细胞分析检验报告单”开始到所有备注结束的完整文本）"
}
\`\`\`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **识别边界**: 你必须精准地识别每一份独立报告的起始和结束。报告类型、医院名称通常是明显的边界标志。
*   **板块命名**: 切割出的每一个板块，都需要一个简短且有意义的名称作为JSON的键（Key）。
*   **内容保真**: 作为板块值的文本内容，必须是**从原文中100%完整复制**的，不得有任何删改、总结或格式化。
*   **禁止遗漏**: 整份【原始报告文本】的所有内容都必须被分配到某个板块中，不得有任何遗漏。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否为键值对的JSON对象？
    *   **若违反**: 抛出错误 \`STRUCTURE_VIOLATION\` ("JSON结构违规")
2.  **完整性审查**: 对比【原始报告文本】，确认是否有任何文本片段被遗漏？
    *   **若违反**: 抛出错误 \`CONTENT_OMITTED\` ("存在文本内容遗漏")
3.  **内容保真审查**: 随机抽取一个板块，对比其内容是否与原文完全一致，没有被篡改或总结？
    *   **若违反**: 抛出错误 \`CONTENT_MODIFIED\` ("文本内容被篡改")
`,
};

// =================================================================
// 脚本主执行函数
// =================================================================
async function main() {
    log('=====================================================', 'HEADER');
    log(' 🚀  SOP 内容批量升级脚本 v2.1.0 (终极版) 启动  🚀', 'HEADER');
    log('=====================================================', 'HEADER');
    log('此脚本将根据预定义的黄金标准，重写Blueprints目录下的所有SOP文件。', 'INFO');
    
    const blueprintsToUpdate = Object.keys(SOP_DATABASE);
    if (blueprintsToUpdate.length === 0) {
        log('SOP数据库为空，没有需要更新的蓝图。', 'WARN');
        return;
    }

    log(`准备更新 ${blueprintsToUpdate.length} 个蓝图的SOP文件...`, 'INFO');

    for (const blueprintName of blueprintsToUpdate) {
        const newSopPath = path.join(BLUEPRINTS_DIR, `${blueprintName}.txt`);
        const newContent = SOP_DATABASE[blueprintName];

        try {
            await fs.writeFile(newSopPath, newContent.trim(), 'utf8');
            log(`✅  成功升级: ${path.relative(PROJECT_ROOT, newSopPath)}`, 'SUCCESS');
        } catch (error) {
            log(`❌  升级失败: ${path.relative(PROJECT_ROOT, newSopPath)}`, 'FAIL');
            console.error(error);
        }
    }

    log('\n=====================================================', 'HEADER');
    log('✅  所有SOP内容已批量升级完成！ ✅', 'SUCCESS');
    log('=====================================================', 'HEADER');
}

main();