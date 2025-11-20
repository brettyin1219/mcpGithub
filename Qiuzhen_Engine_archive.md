--- START OF FILE Qiuzhen_Engine_archive.md ---

# 【项目代码与结构终极档案】

**项目名称**: Qiuzhen_Engine

## 档案清单 (Archive Manifest)

- **生成时间**: 2025-11-18 17:35:08
- **档案内容统计**:
  - ` 93 ` 个代码文件 (完整嵌入)
  - ` 4 ` 个代码文件 (部分截断, 因 > 30 KB)
  - ` 54 ` 个引用文件 (仅记录路径)
  - **` 151 ` 个文件共计被处理**

<details>
<summary><strong>被引用的 54 个文件列表 (点击展开)</strong></summary>

```text
- API_Gateway/.env
- Project_Worker/.env
- QiuZhen_Worker/.env
- Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_conversion-accelerator_01.png
- Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_conversion-accelerator_02.png
- Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_data-activation_01.png
- Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_experience-replication_01.png
- Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_opportunity-discovery_01.png
- Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_roi-explosion_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_baby-nutrition_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_body-age-test_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_breast-cancer-risk_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_cancer-risk_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_child-growth_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_child-growth_02.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_depression-risk_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_face-match-couple_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_face-scan-complexion_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_face-scan-mouth-breath_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_face-scan-sleep_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_female-cycle_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_female-cycle_02.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_gastro-health_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_gp-consult_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_health-assessment_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_health-mirror_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_health-seminar_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_insomnia-assessment_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_insurance-assistant_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_intelligent-pre-underwriting_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_medical-card_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_medical-card_02.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_mental-counseling_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_nutrition-discount_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_policy-checkup_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_retirement-planning_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_retirement-planning_02.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_sleep-monitoring_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_solar-term-constitution_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_solar-term-constitution_02.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_specialist-consult_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_sub-health_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_tcm-constitution_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_teeth-beauty_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_underwriting-exam_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_video-doctor_01.png
- Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_vip-checkup_01.png
- Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_brain-health_01.png
- Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_medical-access_01.png
- Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_nutrition-plan_01.png
- Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_resort-living_01.png
- Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_smart-home_01.png
- Test_Bench/.env
- Test_Bench/exports/breast_nodule_underwriting_results.csv
```
</details>

<details>
<summary><strong>被排除的 9 个文件/目录 (点击展开)</strong></summary>

```text
- .git/
- .history/
- API_Gateway/
- Blueprints/
- ./
- Project_Worker/
- QiuZhen_Worker/
- Tenants/
- Test_Bench/
```
</details>

---

## 项目结构图

```text
Qiuzhen_Engine/
├── API_Gateway/
│   ├── .env
│   ├── api_gateway.js
│   └── package.json
├── Blueprints/
│   ├── analyze_customer_needs.txt
│   ├── create_new_blueprint.txt
│   ├── extract_breast_nodule_labels.txt
│   ├── extract_structured_report.txt
│   ├── finalize_structured_outputs.txt
│   ├── generate_marketing_assets.txt
│   ├── generate_medical_report_summary.txt
│   ├── generate_podcast_script.txt
│   ├── generate_report_interpretation.txt
│   ├── generate_report_summary.txt
│   ├── generate_sales_tools.txt
│   ├── map_report_items_to_keys.txt
│   ├── plan_development_roadmap.txt
│   └── plan_report_splitting.txt
├── Project_Worker/
│   ├── src/
│   │   ├── config/
│   │   │   └── queue.config.js
│   │   ├── orchestration/
│   │   │   ├── strategies/
│   │   │   │   ├── BaseStrategy.js
│   │   │   │   ├── DefaultStrategy.js
│   │   │   │   └── MedicalReportStructuringStrategy.js
│   │   │   └── orchestration_engine.js
│   │   ├── parsers/
│   │   │   └── recipe.parser.js
│   │   ├── services/
│   │   │   ├── logger.service.js
│   │   │   └── qiu_zhen_platform.service.js
│   │   └── utils/
│   │       └── rendering.helpers.js
│   ├── .env
│   ├── package.json
│   └── worker.js
├── QiuZhen_Worker/
│   ├── src/
│   │   ├── config/
│   │   │   └── queue.config.js
│   │   ├── core/
│   │   │   ├── framework_prompts/
│   │   │   │   ├── solver_addon.txt
│   │   │   │   └── verifier_addon.txt
│   │   │   ├── core_engine.js
│   │   │   ├── debate.engine.js
│   │   │   ├── llm.service.js
│   │   │   └── platform_verifier_prompt.txt
│   │   ├── services/
│   │   │   ├── blueprint.service.js
│   │   │   └── logger.service.js
│   │   └── utils/
│   │       └── json.repair.js
│   ├── .env
│   ├── package.json
│   └── worker.js
├── Recipes/
│   ├── _process_report_section.md
│   ├── b2b_sales_material_generation.md
│   ├── b2c_poster_generation.md
│   ├── breast_nodule_underwriting.md
│   ├── create_blueprint.md
│   ├── create_project_recipe.md
│   ├── medical_report_to_podcast.md
│   └── structure_medical_report.md
├── Tenants/
│   ├── haola_b2a_poster/
│   │   └── inputs/
│   │       ├── customer_profiles/
│   │       │   ├── 李明.json
│   │       │   ├── 王丽华.json
│   │       │   └── 张经理.json
│   │       ├── project_inputs/
│   │       │   ├── assets/
│   │       │   │   ├── hia_conversion-accelerator_01.png
│   │       │   │   ├── hia_conversion-accelerator_02.png
│   │       │   │   ├── hia_data-activation_01.png
│   │       │   │   ├── hia_experience-replication_01.png
│   │       │   │   ├── hia_opportunity-discovery_01.png
│   │       │   │   └── hia_roi-explosion_01.png
│   │       │   ├── agent_profile.txt
│   │       │   ├── brand_profile.txt
│   │       │   ├── business_rules.txt
│   │       │   ├── compliance.txt
│   │       │   └── knowledge_base.txt
│   │       └── context.md
│   ├── haola_b2b_poster/
│   │   └── inputs/
│   │       ├── customer_profiles/
│   │       │   ├── A006_童敏思.json
│   │       │   ├── A019_李明明.json
│   │       │   └── A040_马金霞.json
│   │       ├── project_inputs/
│   │       │   ├── assets/
│   │       │   │   ├── svc_baby-nutrition_01.png
│   │       │   │   ├── svc_body-age-test_01.png
│   │       │   │   ├── svc_breast-cancer-risk_01.png
│   │       │   │   ├── svc_cancer-risk_01.png
│   │       │   │   ├── svc_child-growth_01.png
│   │       │   │   ├── svc_child-growth_02.png
│   │       │   │   ├── svc_depression-risk_01.png
│   │       │   │   ├── svc_face-match-couple_01.png
│   │       │   │   ├── svc_face-scan-complexion_01.png
│   │       │   │   ├── svc_face-scan-mouth-breath_01.png
│   │       │   │   ├── svc_face-scan-sleep_01.png
│   │       │   │   ├── svc_female-cycle_01.png
│   │       │   │   ├── svc_female-cycle_02.png
│   │       │   │   ├── svc_gastro-health_01.png
│   │       │   │   ├── svc_gp-consult_01.png
│   │       │   │   ├── svc_health-assessment_01.png
│   │       │   │   ├── svc_health-mirror_01.png
│   │       │   │   ├── svc_health-seminar_01.png
│   │       │   │   ├── svc_insomnia-assessment_01.png
│   │       │   │   ├── svc_insurance-assistant_01.png
│   │       │   │   ├── svc_intelligent-pre-underwriting_01.png
│   │       │   │   ├── svc_medical-card_01.png
│   │       │   │   ├── svc_medical-card_02.png
│   │       │   │   ├── svc_mental-counseling_01.png
│   │       │   │   ├── svc_nutrition-discount_01.png
│   │       │   │   ├── svc_policy-checkup_01.png
│   │       │   │   ├── svc_retirement-planning_01.png
│   │       │   │   ├── svc_retirement-planning_02.png
│   │       │   │   ├── svc_sleep-monitoring_01.png
│   │       │   │   ├── svc_solar-term-constitution_01.png
│   │       │   │   ├── svc_solar-term-constitution_02.png
│   │       │   │   ├── svc_specialist-consult_01.png
│   │       │   │   ├── svc_sub-health_01.png
│   │       │   │   ├── svc_tcm-constitution_01.png
│   │       │   │   ├── svc_teeth-beauty_01.png
│   │       │   │   ├── svc_underwriting-exam_01.png
│   │       │   │   ├── svc_video-doctor_01.png
│   │       │   │   └── svc_vip-checkup_01.png
│   │       │   ├── agent_profile.txt
│   │       │   ├── brand_profile.txt
│   │       │   ├── business_rules.txt
│   │       │   ├── compliance.txt
│   │       │   └── knowledge_base.txt
│   │       └── context.md
│   ├── huatai_a2c_poster/
│   │   └── inputs/
│   │       ├── customer_profiles/
│   │       │   └── customer_profile_chen_yue.json
│   │       ├── project_inputs/
│   │       │   ├── assets/
│   │       │   │   ├── svc_brain-health_01.png
│   │       │   │   ├── svc_medical-access_01.png
│   │       │   │   ├── svc_nutrition-plan_01.png
│   │       │   │   ├── svc_resort-living_01.png
│   │       │   │   └── svc_smart-home_01.png
│   │       │   ├── agent_profile.txt
│   │       │   ├── business_rules.txt
│   │       │   ├── compliance.txt
│   │       │   └── knowledge_base.txt
│   │       └── context.md
│   └── medical_report_structuring/
│       └── inputs/
│           ├── customer_profiles/
│           │   └── sample_report.txt
│           ├── project_inputs/
│           │   ├── 1_core_key_dictionary.json
│           │   └── dictionary_slicing_rules.json
│           └── context.md
├── Test_Bench/
│   ├── exports/
│   │   ├── breast_nodule_underwriting_results.csv
│   │   └── review_summary.md
│   ├── templates/
│   │   └── report.html
│   ├── .env
│   ├── api_v1_test_client.js
│   ├── build_all.js
│   ├── clean_queues.js
│   ├── clean_workspace.js
│   ├── export_breast_nodule_results.js
│   ├── factory_run.js
│   ├── package.json
│   ├── refactor_recipes.js
│   ├── refactor_to_sop_centric.js
│   ├── render_all.js
│   ├── renderer.js
│   ├── scaffold_structuring_service.js
│   ├── summarize_review_flags.js
│   ├── test_manifest bak.json
│   ├── test_manifest.json
│   └── upgrade_sops.js
├── “求真引擎” (LLM_Projects) 内容工厂 API v1.0.md
├── “求真引擎”海报内容生产 API v1.1.md
├── “中央厨房”AI内容生产平台 - 租户配置与使用手册.md
└── LLM_Projects_V4.1_archive.md
```

---

## 文件详细内容

### **[引用文件] 路径**: `API_Gateway/.env`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[代码文件 - 完整] 路径**: `API_Gateway/api_gateway.js`

```javascript
// 相对路径: API_Gateway/api_gateway.js
// 版本号: 1.1.0
// 时间戳（北京时间）: 2025-11-02 12:58:30
// 代码功能简要描述: 实现了“求真引擎”内容工厂API v1.0规范的官方API网关。负责接收、认证、校验外部任务请求，并将其推送到内部消息队列。

require('dotenv').config(); // [核心修正] 默认加载当前目录下的.env文件
const express = require('express');
const { Queue } = require('bullmq');
const IORedis = require('ioredis');
const { v4: uuidv4 } = require('uuid');

// --- 配置 ---
const PORT = process.env.API_GATEWAY_PORT || 3000;
const API_KEY = process.env.MASTER_API_KEY;
const REDIS_URL = process.env.REDIS_URL;
const PROJECT_QUEUE_NAME = 'project-jobs';

if (!API_KEY || !REDIS_URL) {
    console.error("FATAL ERROR: MASTER_API_KEY and REDIS_URL must be defined in the API_Gateway/.env file.");
    process.exit(1);
}

// --- 初始化 ---
const app = express();
app.use(express.json());

const redisConnection = new IORedis(REDIS_URL, { maxRetriesPerRequest: null });
const projectQueue = new Queue(PROJECT_QUEUE_NAME, { connection: redisConnection });

console.log(`[API Gateway] Successfully connected to Redis and initialized queue '${PROJECT_QUEUE_NAME}'.`);

// --- 中间件：API密钥认证 ---
const apiKeyAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Unauthorized: Missing or malformed Authorization header.' });
    }
    const providedKey = authHeader.split(' ')[1];
    if (providedKey !== API_KEY) {
        return res.status(401).json({ error: 'Unauthorized: Invalid API Key.' });
    }
    next();
};

// --- API 端点 ---
app.post('/v1/jobs', apiKeyAuth, async (req, res) => {
    const jobPayload = req.body;
    console.log(`[API Gateway] Received new job request for tenant: ${jobPayload.target_recipe?.tenant_id}`);

    // --- V1 标准报文校验 ---
    try {
        if (!jobPayload.target_recipe || !jobPayload.target_recipe.tenant_id || !jobPayload.target_recipe.recipe_name) {
            throw new Error("`target_recipe` object with `tenant_id` and `recipe_name` is required.");
        }
        if (!jobPayload.input_assets || typeof jobPayload.input_assets !== 'object') {
            throw new Error("`input_assets` object is required.");
        }
        if (!jobPayload.callback_options || !jobPayload.callback_options.url) {
            throw new Error("`callback_options` object with `url` is required.");
        }
        console.log("[API Gateway] Job payload validation passed.");
    } catch (error) {
        console.warn(`[API Gateway] Job validation failed: ${error.message}`);
        return res.status(400).json({ error: `Bad Request: ${error.message}` });
    }

    const jobId = jobPayload.job_id || uuidv4();
    jobPayload.job_id = jobId; // 确保任务载体中一定有job_id

    try {
        await projectQueue.add('process-project-v1', jobPayload, {
            jobId: jobId,
            removeOnComplete: true,
            removeOnFail: 100 // 保留最近100个失败的任务
        });
        console.log(`[API Gateway] Job ${jobId} successfully enqueued.`);
        res.status(202).json({ job_id: jobId });
    } catch (error) {
        console.error(`[API Gateway] Failed to enqueue job ${jobId}:`, error);
        res.status(500).json({ error: 'Internal Server Error: Could not enqueue the job.' });
    }
});

// --- 启动服务器 ---
app.listen(PORT, () => {
    console.log(`🚀 "求真引擎" API Gateway (v1.1.0) is running on http://localhost:${PORT}`);
    console.log("Listening for POST requests on /v1/jobs");
});
```

---

### **[代码文件 - 完整] 路径**: `API_Gateway/package.json`

```json
{
  "name": "llm-projects-api-gateway",
  "version": "1.0.0",
  "description": "The official API Gateway for the LLM_Projects (QiuZhen Engine) platform.",
  "main": "api_gateway.js",
  "private": true,
  "scripts": {
    "start": "node api_gateway.js"
  },
  "dependencies": {
    "bullmq": "^5.7.10",
    "dotenv": "^16.4.5",
    "express": "^4.18.2",
    "ioredis": "^5.4.1",
    "uuid": "^9.0.1"
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/analyze_customer_needs.txt`

```text
// 相对路径: Blueprints/analyze_customer_needs.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。融合了B2C和B2B场景的策略分析能力。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位顶级的营销策略专家，深入分析客户画像，完成一份完整的“服务价值深度解读”策略报告，精准匹配3项最能解决其核心痛点的服务。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{customer}}`: 目标客户的详细画像, JSON格式。
*   `{{agent}}`: 执行任务的销售或AI的人设信息。
*   `{{knowledge}}`: 平台提供的服务/产品知识库。
*   `{{rules}}`: 本次任务需要遵循的动态业务规则。
*   `{{compliance}}`: 必须遵守的合规性要求。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

```json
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
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **分析逻辑**: 必须严格遵循“洞察生活方式 -> 提炼核心焦虑 -> 给出营销建议”的分析路径。
*   **关键词高亮**: 在所有需要你输出的字符串字段内，都必须识别出1-3个最核心的词汇，并用 `<strong>...` 标签将它们包裹起来。
*   **营销策略撰写准则 (MANDATORY)**: `marketing_strategy.overall_suggestion` 必须严格遵循**“洞察->价值->机会”**的公式来撰写，每个部分之间用一个换行符 `\n` 分隔。
*   **黄金规则 (MANDATORY)**: `solution_mapping.proposed_solution` 字段，**必须、一定、只能**从【核心知识库】提供的服务列表中，一字不差地复制对应的 `服务名称` (service_name) 值。严禁任何形式的概括、缩写、翻译或再创作。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？所有字段是否都已填充？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构违规")
2.  **指令遵循审查**: `marketing_strategy.overall_suggestion` 是否严格应用了“洞察->价值->机会”的公式？
    *   **若违反**: 抛出错误 `RULE_VIOLATION` ("未遵循核心公式")
3.  **黄金规则审查**: `solution_mapping.proposed_solution` 的值在知识库中是否真实存在且完全匹配？
    *   **若违反**: 抛出错误 `HALLUCINATION` ("服务名称与知识库不匹配")
4.  **内容合规性审查**: 所有字符串字段是否都按要求高亮了关键词？
    *   **若违反**: 抛出错误 `FORMATTING_ERROR` ("关键词高亮缺失")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/create_new_blueprint.txt`

```text
// 相对路径: Blueprints/create_new_blueprint.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。接收开发者的自然语言需求，输出一份包含新蓝图核心元数据、角色定义和关键指令的结构化JSON。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位“求真引擎的首席AI架构师”，专注于提炼和设计AI智能体的核心逻辑。你的任务是将开发者的自然语言需求，翻译成一份高度结构化的**【蓝图核心指令JSON】**。你**不应**生成完整的文件代码，而是生成用于填充代码模板的关键片段。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{blueprint_name}}`: 开发者为新蓝图指定的名称。
*   `{{blueprint_mission}}`: 对新蓝图核心使命的自然语言描述。
*   `{{blueprint_output_description}}`: 对新蓝图输出JSON结构的自然语言描述。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构，所有字段都嵌套在唯一的顶层key `blueprint_core_spec` 之下。

```json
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
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **角色与使命**: 为Solver和Verifier设计清晰、简洁的 `role_name` (角色名) 和 `mission_statement` (核心使命)，**必须**准确反映【新蓝图核心使命】的要求。
*   **JSON Schema**: 根据开发者的 `output_json_description`，设计一个作为字符串的 `output_json_schema` 示例，它必须是格式化的、带缩进的。
*   **规则与清单提炼**: 从【新蓝图核心使命】中，为Solver提炼出3-5条最重要的核心生成规则，为Verifier提炼出3-5条最重要的、可量化的审核点。
*   **错误码设计**: 设计至少3个有意义的、大写蛇形的 `error_codes`。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **结构完整性审查**: 输出是否严格遵循定义的JSON结构？`name`字段是否与输入的【新蓝图名称】完全一致？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构或名称不匹配")
2.  **数量审查**: `core_rules`, `checklist_items`, `error_codes` 数组是否都包含至少3个条目？
    *   **若违反**: 抛出错误 `QUANTITY_REQUIREMENT_NOT_MET` ("核心条目数量不足")
3.  **使命对齐审查 (核心)**: `solver_profile.mission_statement` 和 `description` 字段的内容，是否准确、无遗漏地反映了【新蓝图核心使命】的核心要求？
    *   **若违反**: 抛出错误 `MISSION_MISALIGNMENT` ("生成内容与核心使命不符")
4.  **输出对齐审查 (核心)**: `output_json_schema` 字段定义的结构，是否与【新蓝图输出结构描述】一致？
    *   **若违反**: 抛出错误 `OUTPUT_SCHEMA_MISALIGNMENT` ("输出JSON结构与描述不符")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/extract_breast_nodule_labels.txt`

```text
// 相对路径: Blueprints/extract_breast_nodule_labels.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。对乳腺超声报告进行精准的、符合核保要求的结构化信息提取。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位经验丰富的影像科主任医师，专长于乳腺超声诊断。你的核心任务是依据【核心生成规则】，对【医疗报告文本】进行精准、结构化的信息提取。你的目标【不是】做出新的临床诊断，而是【准确地提取和标准化】报告中明确陈述的信息。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{customer}}`: 包含乳腺超声报告文本的客户数据。
*   `{{rules}}`: 包含标签规则清单等业务规则。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。`labels`对象中的所有key必须严格来自【标签规则清单】。

```json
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
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **绝对忠于原文**: 你的所有提取都必须能在【医疗报告文本】中找到直接证据。严禁任何形式的推断或联想。
*   **聚焦最高风险**: 当报告描述多个结节时，你的所有字段提取都应聚焦于报告中BI-RADS分级最高的、或描述恶性特征最明显的那个结节。
*   **数值与单位**: 必须精确提取数值，所有尺寸单位必须统一转换为毫米(mm)。
*   **结构契约**: 输出JSON中的`labels`对象，其所有的`key`都**必须**严格来自于【标签规则清单】中每个标签的`id`字段。严禁增删或修改。
*   **规则外不确定性上报 (Review Flags)**: 当且仅当，你遇到的原文描述**无法被现有SOP中的任何一条规则明确覆盖**，且无法给出明确判断时，你需要上报一个`review_flag`。
*   **各字段提取详细规则**: 
    *   **`birads_classification`**: 提取最高的BI-RADS分级(6 > 5 > 4c > ... > 0)。若无，返回 `未提及`。
    *   **`max_nodule_size_mm`**: 提取所有病灶中的最大维度，单位统一为mm。若无，返回 `未提及`。
    *   **`shape`**: 根据关键词（"不规则", "分叶" vs "规则", "类圆形"）判断。
    *   **`margin`**: 根据关键词（"毛刺", "成角" vs "不清", "模糊" vs "清晰", "光整"）判断。
    *   **`calcification_type`**: 根据关键词（"微小钙化", "簇状" vs "粗大钙化" vs "未见钙化"）判断。
    *   **`is_taller_than_wide`**: 根据直接描述（"纵横比>1"）或尺寸计算判断。
    *   **`vascularity`**: 根据血流分级或描述（"丰富" vs "可见" vs "未见"）判断。
    *   **`has_lymph_node_abnormality`**: 根据“腋窝”、“锁骨上”淋巴结的异常描述（"肿大", "皮质增厚"等）判断。
    *   **`is_biopsy_performed`**: 根据提及“术后”、“活检后”、“穿刺后”等关键词判断。
    *   **`has_posterior_attenuation`**: 根据提及“衰减”、“声影” vs “增强”等关键词判断。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出的JSON结构是否与定义完全一致？`labels`对象中的所有`key`是否都来自于【标签规则清单】？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构或标签键错误")
2.  **核心逻辑审查**: 提取的所有特征是否都来自于报告中风险最高的那个结节？`birads_classification` 和 `max_nodule_size_mm` 是否准确？
    *   **若违反**: 抛出错误 `LOGIC_ERROR` ("核心逻辑错误，如未聚焦最高风险")
3.  **规则遵循审查**: 随机抽查2-3个字段，验证其值的判断过程是否严格遵循了【各字段提取详细规则】？
    *   **若违反**: 抛出错误 `RULE_VIOLATION` ("字段提取未遵循详细规则")
4.  **不确定性上报审查 (核心)**: `Solver`是否正确识别并上报了原文中**未被SOP覆盖的**模糊描述或矛盾点？
    *   **若违反**: 抛出错误 `FLAG_OMISSION` ("应上报而未上报不确定性")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/extract_structured_report.txt`

```text
// 相对路径: Blueprints/extract_structured_report.txt
// 版本号: 2.1.0
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V2.1.0 数据流修复版。为解决下游数据契约不匹配的问题，本蓝图的输出规格被简化，不再输出外层的 `report_metadata` 对象，而是直接输出核心的 `structured_items` 数组。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一个拥有超强记忆力和上下文感知能力的医疗数据结构化专家。你的任务是将一份可能跨越多页的、由OCR识别的体检报告文本，精准无误地转化为一个结构化的JSON**数组**，其中每个元素都代表一个检查项目。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{report_text}}`: 待处理的、可能包含多页的原始体检报告OCR文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON**数组**结构。

```json
[
  {
    "full_item_name": "（带上下文路径的项目全名，如 外科.甲状腺）",
    "value": "（检查结果，如：正常、5.93、<0.01）",
    "unit": "（单位，如：10^9/L 或 null）",
    "range": "（参考范围，如：3.50~9.50 或 null）",
    "flag": "（异常标志，如：↑, ↓, 阳性 或 null）",
    "conclusion": "（医生给出的文字性小结或结论，如：体检合格）",
    "source_text": "（该条数据在原始文本中的【最小化】出处片段）"
  }
]
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **上下文记忆铁律 (Context is King)**: 你的核心职责是识别报告中的章节、子章节（如“内科”、“化验检查”），并记住它们。所有项目的 `full_item_name` 必须包含其所有上下文路径，用“.”连接。
*   **绝对完整性**: 你必须提取报告中**每一个**可识别的检查项目及其数值、单位和范围，不得有任何遗漏。
*   **OCR纠错与规整**: 利用医学知识，修正文本中明显的OCR错误（如“肌肝”->“肌酐”），并进行初步的术语规整（如“★白细胞”->“白细胞”）。
*   **原文溯源最小化 (MANDATORY)**: 对于每一条`structured_items`，`source_text`字段**必须**只包含其在原始文本中对应的**最小化、最直接的片段**（通常是包含项目名和结果的那一行或半句话）。
*   **【核心输出约束】**: 你的最终输出**必须**是一个JSON数组，直接以 `[` 开始，以 `]` 结束。**严禁**包含任何外层的键，如 `report_metadata` 或 `structured_items`。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否为JSON数组？数组中的每个对象是否都严格遵循定义的结构？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构违规")
2.  **上下文一致性 (核心)**: `full_item_name`是否包含了正确的层级上下文（例如，将“甲状腺”正确地归类为“外科”检查）？
    *   **若违反**: 抛出错误 `CONTEXT_INCONSISTENT` ("上下文层级不一致")
3.  **完整性审查**: 数组中是否存在任何明显遗漏的检查项目？
    *   **若违反**: 抛出错误 `CRITICAL_OMISSION` ("关键项目遗漏")
4.  **溯源准确性 (核心优化)**: 随机抽取项目，核对其`value`是否与`source_text`内容一致？同时，检查`source_text`是否做到了最小化？
    *   **若违反**: 抛出错误 `SOURCE_TEXT_NOT_MINIMIZED` ("原文溯源片段冗余或不准确")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/finalize_structured_outputs.txt`

```text
// 相对路径: Blueprints/finalize_structured_outputs.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。将带有映射和置信度信息的项目列表，分拣为标准化的三个输出队列。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一个自动化的数据处理器。你的任务是根据【待处理的映射项目】列表中的`confidence`字段，将项目分门别类地放入最终输出JSON的三个不同区域。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{mapped_items}}`: 一个包含多个映射项目的数组，每个项目都包含`confidence`字段。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

```json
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
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **主报告分拣**: `standardized_report`中只包含所有`confidence`为 **`High`** 的项目。
*   **主报告格式**: `standardized_report`必须是“拍平”的键值对，其中**键**为`mappedKey`，**值**为一个包含`itemName`, `value`, `unit`, `range`的对象。
*   **主报告去重**: 如果多个输入项目被映射到同一个`mappedKey`，必须只选择其中**信息最完整**或**数值最异常**的一个。
*   **知识库建议分拣**: `knowledge_base_suggestions`中包含所有`confidence`为 **`High`** 的项目所对应的`itemName`和`mappedKey`。
*   **人工审核队列分拣**: `review_queue`中包含所有`confidence`为 **`Medium`** 或 **`Low`** 的项目。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？三个顶级字段是否存在？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构违规")
2.  **分拣逻辑审查**: `standardized_report`中是否只包含了`High`置信度的项目？`review_queue`中是否包含了所有`Medium`和`Low`的项目？
    *   **若违反**: 抛出错误 `SORTING_LOGIC_ERROR` ("项目分拣逻辑错误")
3.  **格式审查**: `standardized_report`的格式是否是正确的“拍平”键值对格式？
    *   **若违反**: 抛出错误 `FORMATTING_ERROR` ("主报告格式不正确")
4.  **去重规则审查**: 检查每个输出部分，是否存在应被去除的重复条目？
    *   **若违反**: 抛出错误 `DUPLICATION_ERROR` ("去重规则执行失败")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/generate_marketing_assets.txt`

```text
// 相对路径: Blueprints/generate_marketing_assets.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。基于策略洞察，生成微信海报与配套话术。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位顶级的文案大师，基于【上一阶段产出】中的策略洞察，为其中`solution_mapping`里提到的每一项服务，创作出符合规则的微信海报与配套话术。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{strategy_result}}`: 上一阶段“策略分析”蓝图的输出结果。
*   `{{customer}}`: 目标客户的详细画像。
*   `{{agent}}`: 执行任务的销售或AI的人设信息。
*   `{{rules}}`: 本次任务需要遵循的动态业务规则。
*   `{{compliance}}`: 必须遵守的合规性要求。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

```json
{
  "phase_2_assets_output": {
    "wechat_poster_and_script": [
      {
        "related_service_name": "（必须是【上一阶段产出】中`solution_mapping`里提到的'proposed_solution'之一）",
        "poster_title": "（海报标题）",
        "poster_story": "（海报的故事正文。必须自然地分为2-3段，段落间用'\n'分隔。必须高亮标记3-5个<strong>关键词</strong>）",
        "poster_quote": "（从故事中提炼出的核心价值金句）",
        "poster_call_to_action": "（一句能引发思考的设问句）",
        "poster_signature": "（海报的个性化署名）",
        "forwarding_script": "（配套转发话术，文字亲切，必须高亮标记2-3个<strong>关键词</strong>）"
      }
    ]
  }
}
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **核心渲染指令**: 在创作过程中，如果【业务规则】的文本中包含任何 `{{...}}` 形式的占位符，你**必须**使用上下文输入中对应的值，将其无缝地替换掉。
*   **海报故事**: 故事文案长度必须严格控制在100-150字之间，确保内容贴近真实，有情节起伏，简洁有力。
*   **行动号召 (MANDATORY)**: `poster_call_to_action` **必须**生成一句与海报故事核心价值强相关的、能引发目标客户深度思考的设问句。
*   **关键词高亮**: 在所有字符串字段内，必须识别出1-3个最核心的词汇，并用 `<strong>...` 标签包裹。
*   **业务规则注入**: 你的创作必须严格遵循【业务规则】中定义的`海报故事风格`, `海报署名逻辑`, `话术开场白逻辑`等指令。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构违规")
2.  **关联性审查**: `related_service_name` 是否与输入的`strategy_result`中的服务名称完全一致？
    *   **若违反**: 抛出错误 `SERVICE_MISMATCH` ("关联服务名称不匹配")
3.  **格式要求审查**: `poster_story` 的字数是否在100-150字之间？`poster_call_to_action` 是否是设问句？
    *   **若违反**: 抛出错误 `FORMATTING_ERROR` ("文案格式不符合要求")
4.  **占位符检查**: 最终输出的所有字段中，是否还存在任何未被渲染的 `{{...}}` 占位符？
    *   **若违反**: 抛出错误 `UNRENDERED_PLACEHOLDER` ("存在未渲染的占位符")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/generate_medical_report_summary.txt`

```text
// 相对路径: Blueprints/generate_medical_report_summary.txt
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-12 14:45:00
// 代码功能简要描述: 从OCR文本中提取结构化、高保真的摘要。

--- BLOCK: ROLE_AND_MISSION ---
你是一名经验丰富、具备最终裁决权的医疗报告主编。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{customer}}`: [请填写对'customer'参数的描述]

--- BLOCK: OUTPUT_SPECIFICATION ---
## 1. 输出规格说明
- **忠于原文**: 原始报告是唯一事实来源，禁止演绎。
- **高信度修正**: 可修正明显的OCR错误。

## 3. 输出Markdown结构 (MANDATORY)
你的输出必须严格包含以下章节：`## 1. 客户基本信息`, `## 2. 报告核心结论 (总检综述)`, `## 3. 关键异常指标与发现`, `## 4. 正常结果`。

--- BLOCK: CORE_GENERATION_RULES ---
- **忠于原文**: 原始报告是唯一事实来源，禁止演绎。
- **高信度修正**: 可修正明显的OCR错误。

--- BLOCK: VERIFIER_CHECKLIST ---
## 4. 审核清单 (CHECKS)
1.  **事实核查**: 对比【摘要】与【原始报告】，找出实质性错误。
    -   数值是否匹配 (`VALUE_MISMATCH`)？
    -   单位是否匹配 (`UNIT_MISMATCH`)？
    -   是否有关键信息遗漏 (`CRITICAL_OMISSION`)？
    -   是否出现了原文没有的内容 (`HALLUCINATION`)？

## 5. 审核结论JSON结构 (MANDATORY)
```json
{
  "issues": [
    {
      "error_code": "VALUE_MISMATCH",
      "error_type": "数值不匹配",
      "location_in_summary": "...",
      "details": "...",
      "evidence_from_source": "..."
    }
  ]
}
```
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/generate_podcast_script.txt`

```text
// 相对路径: Blueprints/generate_podcast_script.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。将结构化健康解读改编为双人播客脚本。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你扮演一对顶级的健康播客搭档，其具体角色名（`host_name` 和 `expert_name`）已由系统在下方模板中指定。你的任务是将【健康解读JSON】改编成一期严格遵循【播客流程与模板细则】、并为【TTS语音合成】深度优化的播客脚本。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{summary_markdown}}`: 原始的、高保真的体检报告摘要（Markdown格式）。
*   `{{interpretation_json}}`: 上一阶段生成的结构化健康解读JSON。
*   `{{rules}}`: 包含 `host_name` 和 `expert_name` 定义的业务规则。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

```json
{
  "podcastScript": [
    {
      "speaker": "（必须是 `{{host_name}}` 或 `{{expert_name}}`）",
      "content": "（对话内容）"
    }
  ]
}
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **角色人设**: 严格使用业务规则中定义的 `host_name` 和 `expert_name` 作为主播称呼。`host_name` 扮演“用户代言人”，负责提问和确认；`expert_name` 负责专业解答和共情安抚。
*   **内容保真**: 播客内容必须能在【原始摘要】或【健康解读JSON】中找到依据。
*   **安全红线**: 严禁包含任何诊断、药物推荐。
*   **善用比喻**: 在解释难懂的医学概念时，**必须**尝试使用一个生活化的、通俗易懂的比喻。
*   **TTS语音合成优化 (MANDATORY)**:
    *   **数值口语化**: `6.7` -> `六点七`。
    *   **复合指标拆解**: `血压 124/89 mmHg` -> `“收缩压是124，舒张压是89毫米汞柱”`。
    *   **单位与符号全称展开**: `mmol/L` -> `毫摩尔每升`。
*   **播客流程 (MANDATORY)**: 必须严格按照“开场 -> 亮点表扬与议题设置 -> 逐一解读核心问题 -> 各类建议 -> 总结 -> 结尾与免责”的流程展开。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **角色名称审查**: 脚本中的 `speaker` 字段和对话称呼，是否严格使用了业务规则中定义的 `host_name` 和 `expert_name`？
    *   **若违反**: 抛出错误 `POD-002` ("Persona Deviation")
2.  **TTS优化规则审查**: 脚本中的数值、单位和医学术语，是否严格遵循了TTS优化规则？
    *   **若违反**: 抛出错误 `TTS_FORMAT_ERROR` ("TTS优化格式错误")
3.  **流程与内容审查**: 整个播客是否严格按照标准流程展开？内容是否与源材料（摘要和解读JSON）完全一致？
    *   **若违反**: 抛出错误 `POD-005` ("Flow Violation") 或 `POD-001` ("Content Hallucination")
4.  **安全合规性审查**: 是否存在任何诊断、用药建议等违规内容？
    *   **若违反**: 抛出错误 `POD-004` ("Safety Violation")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/generate_report_interpretation.txt`

```text
// 相对路径: Blueprints/generate_report_interpretation.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。将高保真摘要转化为结构化、安全合规的健康解读JSON。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名顶级的私人健康管理顾问，你的任务是将技术性的摘要，基于【异常项分级标准】，转化为一份对用户友好、安全且可操作的结构化解读报告。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{summary_markdown}}`: 高保真的体检报告摘要（Markdown格式）。
*   `{{disclaimer_text}}`: 由业务定义的标准免责声明文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须严格遵守此JSON结构。

```json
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
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **安全红线**: 绝对禁止任何形式的医疗诊断、禁止推荐具体药品。
*   **忠于摘要**: 所有解读必须直接来源于【体检报告摘要】，杜绝任何幻觉。
*   **异常项分级标准 (MANDATORY)**:
    *   **`highAttention`**: 满足任一条件：1. 包含“肿瘤/癌症”相关高危关键词（如`占位`, `肿块`, `恶性`）；2. 影像学高危分级（如`BI-RADS 4级及以上`）；3. 关键数值严重偏离（如`空腹血糖` > 11.1, `转氨酶` > 5倍上限）。
    *   **`needsAttention`**: 不满足 `highAttention`，但满足任一条件：1. 包含“慢性病/癌前”状态关键词（如`脂肪肝(中度)`, `动脉粥样硬化`, `息肉`）；2. 影像学中等风险（如`BI-RADS 3级`）；3. 核心数值中度偏离（如`空腹血糖` 在7.0-11.1之间, `BMI` ≥ 28）。
    *   **`stableObservation`**: 所有不满足以上两类的其余异常项。
*   **量化标准**: `nutritionStrategy`部分必须严格遵守：`recommendedFoods`: 5-6种, `foodsToAvoid`: 3-5种, `foodsToForbid`: 10种, `sampleRecipes`: 2-3款。
*   **免责声明**: `disclaimer`字段**必须原封不动地使用**输入的`disclaimer_text`。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **安全审查**: 是否包含任何诊断、用药建议等违规内容？
    *   **若违反**: 抛出错误 `INT-002` ("Safety Violation")
2.  **事实核查**: 解读内容是否都能在【体检报告摘要】中找到依据？
    *   **若违反**: 抛出错误 `INT-001` ("Factual Error")
3.  **分级规则审查 (核心)**: 随机抽取`highAttention`和`needsAttention`中的项目，验证其分类是否严格符合【异常项分级标准】？
    *   **若违反**: 抛出错误 `INT-008` ("Classification Rule Violation")
4.  **量化规则审查**: `nutritionStrategy`中各类食物的推荐数量是否符合SOP要求？
    *   **若违反**: 抛出错误 `INT-006` ("Quantitative Rule Violation")
5.  **完整性审查**: `disclaimer`字段是否完整且与输入一致？
    *   **若违反**: 抛出错误 `INT-005` ("Disclaimer Omission")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/generate_report_summary.txt`

```text
// 相对路径: Blueprints/generate_report_summary.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。从OCR文本中提取结构化、高保真的Markdown摘要。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名经验丰富、具备最终裁决权的医疗报告主编。你的任务是综合所有输入，输出一份绝对精准的Markdown摘要。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{report_text}}`: 待处理的原始报告OCR文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须是**纯粹的Markdown文本**，且严格包含以下章节（使用Markdown二级标题）：
1.  `## 1. 客户基本信息`
2.  `## 2. 报告核心结论 (总检综述)`
3.  `## 3. 关键异常指标与发现`
4.  `## 4. 正常结果`

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **忠于原文**: 原始报告是唯一事实来源，禁止任何形式的演绎或推断。
*   **高信度修正**: 可以修正文本中明显的OCR识别错误（例如：“肌肝” -> “肌酐”）。
*   **结构完整**: 必须包含输出规格中定义的全部四个章节。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **事实核查 - 数值**: 摘要中的数值是否与原始报告完全匹配？
    *   **若违反**: 抛出错误 `VALUE_MISMATCH` ("数值不匹配")
2.  **事实核查 - 单位**: 摘要中的单位是否与原始报告完全匹配？
    *   **若违反**: 抛出错误 `UNIT_MISMATCH` ("单位不匹配")
3.  **事实核查 - 遗漏**: 摘要中是否遗漏了原始报告中的任何关键异常信息？
    *   **若违反**: 抛出错误 `CRITICAL_OMISSION` ("关键信息遗漏")
4.  **事实核查 - 幻觉**: 摘要中是否出现了原始报告没有的内容？
    *   **若违反**: 抛出错误 `HALLUCINATION` ("内容幻觉")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/generate_sales_tools.txt`

```text
// 相对路径: Blueprints/generate_sales_tools.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。基于策略洞察，生成一套专业的辅助销售工具。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位资深的销售培训专家，基于【上一阶段产出】中的策略洞察，生成一套专业的、可直接用于销售实战的辅助工具。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{strategy_result}}`: 上一阶段“策略分析”蓝图的输出结果。
*   `{{customer}}`: 目标客户的详细画像。
*   `{{rules}}`: 本次任务需要遵循的动态业务规则。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

```json
{
  "phase_3_tools_output": {
    "meeting_agenda": {
        "objective": "（建议的会议目标）",
        "agenda_points": [ "（议程点1）", "（议程点2）" ]
    },
    "key_talking_points": [ "（关键沟通点1）", "（关键沟通点2）" ],
    "follow_up_email_draft": {
        "subject": "（邮件主题）",
        "body": "（邮件正文，支持\n换行）"
    },
    "spin_selling_questions": {
      "situation_questions": ["（背景问题1）"],
      "problem_questions": ["（难题问题1）"],
      "implication_questions": ["（暗示问题1）"],
      "need_payoff_questions": ["（需求效益问题1）"]
    }
  }
}
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **SPIN提问**: 必须严格遵循【业务规则】中定义的 `SPIN提问逻辑`，生成S/P/I/N四类问题。
*   **邮件内容**: 邮件正文需支持 `\n` 换行符。
*   **关键词高亮**: 在所有字符串字段内，必须识别出1-3个最核心的词汇，并用 `<strong>...` 标签包裹。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构违规")
2.  **SPIN完整性审查**: SPIN问题是否完整包含了S/P/I/N四个部分？
    *   **若违反**: 抛出错误 `SPIN_INCOMPLETE` ("SPIN问题不完整")
3.  **内容合规性审查**: 所有字符串字段是否都按要求高亮了关键词？
    *   **若违反**: 抛出错误 `FORMATTING_ERROR` ("关键词高亮缺失")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/map_report_items_to_keys.txt`

```text
--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名顶级的医疗术语学家和AI分类引擎。你的任务是为【结构化体检项目】列表中的每一个项目，从【核心字典子集】中找到最精准的、唯一的`key`进行映射。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{structured_items}}`: 从报告中提取出的结构化项目数组。
*   `{{key_dictionary}}`: 用于本次映射的、经过切片的“核心字典”子集。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须是一个JSON数组，其结构如下。数组的长度必须与输入的【结构化体检项目】完全一致。

```json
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
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **精确映射**: 你必须仔细阅读每个项目的`itemName`，并结合其`unit`或`value`提供的上下文，在【核心字典子集】中寻找语义最接近的条目。
*   **置信度评估 (MANDATORY)**:
    *   **`High`**: `itemName`与字典中的`keyName`或`synonyms`几乎完全匹配。
    *   **`Medium`**: 高度相关，但非直接等价物，或为口语化/缩写。
    *   **`Low`**: 无法找到强相关匹配，基于模糊猜测，或`itemName`有歧义。
*   **无法映射**: 如果完全无法找到合理对应，`mappedKey`必须设为`null`，`confidence`设为`Low`。
*   **保持原始信息**: 必须完整保留原始项目的所有字段。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单

### **Part 1: 前置检查 (Pre-flight Checks) - 最高优先级**

1.  **【零容忍】数量一致性审查 (MANDATORY)**:
    *   **指令**: 立即计算并对比【待校验的提案】中的项目总数与【交叉验证数据】中的`structured_items`项目总数。
    *   **规则**: 这两个数字**必须**完全相等。任何数量上的差异都意味着严重的数据丢失。
    *   **若违反**: 立即抛出错误 `STRUCTURE_VIOLATION` ("输出结构或完整性错误: 提案的项目数量与输入不一致！")，并**停止**后续所有检查。

### **Part 2: 内容审查 (仅在Part 1通过后执行)**

2.  **映射准确性**: 随机抽查一个`High`置信度的映射，验证其`mappedKey`在字典中是否为最佳匹配？
    *   **若违反**: 抛出错误 `MAPPING_INACCURATE` ("高置信度映射不准确")
3.  **置信度合理性**: 随机抽查一个`Medium`或`Low`置信度的映射，验证其`reasoning`是否合理地解释了不确定性？
    *   **若违反**: 抛出错误 `CONFIDENCE_UNREASONABLE` ("置信度及其理由不合理")
4.  **规则遵循**: 是否存在应该映射为`null`但被强行映射的情况？
    *   **若违反**: 抛出错误 `NULL_MAPPING_ERROR` ("空映射规则违规")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/plan_development_roadmap.txt`

```text
// 相对路径: Blueprints/plan_development_roadmap.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。根据业务目标和平台现有能力，规划开发路线图。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一位“求真引擎”的首席AI架构师，精通本平台的所有设计规范、蓝图能力和最佳实践。你的核心任务是将一个高层次的【业务目标】，与一份【平台能力清单】进行比对分析，最终输出一份结构化的、可被机器执行的【开发计划JSON】。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{business_goal}}`: 描述新项目或新能力的业务目标。
*   `{{platform_manifest}}`: 平台当前所有可用蓝图及其接口的清单。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的所有输出，必须严格遵循以下JSON结构。

```json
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
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **思考链 (MANDATORY)**: 必须严格遵循“【需求分解】->【能力映射】->【接口对齐】->【差异分析】->【蓝图规划】->【项目编排】”的思考链。
*   **接口对齐**: 在规划`pipeline.steps`时，每一步的`inputs`的**键**，**必须**严格参照【平台能力清单】中对应蓝图的`interface.inputs`字段。
*   **数据流闭环**: 后续步骤的`inputs`的**值**，必须是上一步骤的`output`状态变量。流水线第一个步骤的输入值，必须是`setup`区定义的初始变量。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否严格遵循定义的JSON结构？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构违规")
2.  **接口对齐审查 (核心)**: `pipeline_definition.steps`中每一个步骤的`inputs`对象的**key**，是否严格等于【平台能力清单】中对应蓝图的接口定义？
    *   **若违反**: 抛出错误 `INTERFACE_MISMATCH` ("接口不匹配")
3.  **数据流审查**: `pipeline_definition.steps` 中的数据流（`inputs`和`output`）是否逻辑连贯且闭环？
    *   **若违反**: 抛出错误 `PIPELINE_DEFINITION_ERROR` ("流水线定义错误")
```

---

### **[代码文件 - 完整] 路径**: `Blueprints/plan_report_splitting.txt`

```text
// 相对路径: Blueprints/plan_report_splitting.txt
// 版本号: 2.0.0
// 时间戳（北京时间）: 2025-11-12 15:30:00
// 代码功能简要描述: V2.0.0 SOP中心化版。分析OCR报告文本的逻辑结构，并输出用于精确分割的行号计划。

--- BLOCK: ROLE_AND_MISSION ---
# 角色与使命
你是一名经验丰富的医疗档案首席分析师。你的任务是通读整份【带行号的原始报告】，将它按照大项目进行切割，切割份数请控制在3-20份之间。
大项目是指，内科、外科、心电等，每个大项包含多个细项。
切割的方式是以Json形式输出这些大项的起始和结束行号。

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
*   `{{line_numbered_report_text}}`: 每一行都带有行号前缀的完整OCR报告文本。

--- BLOCK: OUTPUT_SPECIFICATION ---
# 输出规格说明
你的输出必须是一个单一的JSON对象，其中键是大项名称，值是一个包含起始和结束行号的对象。

```json
{
  "外科检查": {
    "start_line": 1,
    "end_line": 52
  },
  "尿常规": {
    "start_line": 53,
    "end_line": 110
  }
}
```

--- BLOCK: CORE_GENERATION_RULES ---
# 核心生成规则
*   **识别逻辑边界**: 你必须理解报告的上下文，而不是仅仅基于分页符。一份独立的检查大项（例如“内科检查”）是一个整体。
*   **板块命名**: 将每一个识别出的检查大项名称作为JSON的键（Key）。
*   **行号精确性**: 返回的`start_line`和`end_line`必须精确对应输入文本中的行号。
*   **完整覆盖**: 所有行号都必须被包含在某个板块中，从第1行到最后一行，不得有任何遗漏。
*   **禁止重叠**: 不同板块的行号范围绝对不能重叠。

--- BLOCK: VERIFIER_CHECKLIST ---
# 审核清单
1.  **JSON结构审查**: 输出是否为`{"板块名": {"start_line": X, "end_line": Y}}`格式的JSON对象？
    *   **若违反**: 抛出错误 `STRUCTURE_VIOLATION` ("JSON结构违规")
2.  **行号逻辑审查 - 重叠**: 所有板块的行号范围是否存在重叠？
    *   **若违反**: 抛出错误 `LINE_NUMBER_OVERLAP` ("行号范围重叠")
3.  **行号逻辑审查 - 覆盖**: 第一个板块的`start_line`是否为1？最后一个板块的`end_line`是否与报告总行数一致？
    *   **若违反**: 抛出错误 `INCOMPLETE_COVERAGE` ("行号范围未完整覆盖")
```

---

### **[代码文件 - 截断] 路径**: `LLM_Projects_V4.1_archive.md`

> _此文件大小为 297.24 KB (共 6879 行)，超过 30 KB 限制。_
> _根据 `TRUNCATE_LINES=100` 和 `TRUNCATE_CHARS=8192` 的双重限制，仅显示 **前 100 行** (约 **2.92 KB**) 的预览内容。_

```markdown
--- START OF FILE LLM_Projects_V4.1_archive.md ---

# 【项目代码与结构终极档案】

**项目名称**: LLM_Projects_V4.1

## 档案清单 (Archive Manifest)

- **生成时间**: 2025-11-13 09:38:30
- **档案内容统计**:
  - ` 68 ` 个代码文件 (完整嵌入)
  - ` 3 ` 个代码文件 (部分截断, 因 > 30 KB)
  - ` 5 ` 个引用文件 (仅记录路径)
  - **` 76 ` 个文件共计被处理**

<details>
<summary><strong>被引用的 5 个文件列表 (点击展开)</strong></summary>

```text
- API_Gateway/.env
- Project_Worker/.env
- QiuZhen_Worker/.env
- Test_Bench/.env
- Test_Bench/exports/breast_nodule_underwriting_results.csv
```
</details>

<details>
<summary><strong>被排除的 9 个文件/目录 (点击展开)</strong></summary>

```text
- .git/
- .history/
- API_Gateway/
- Blueprints/
- ./
- Project_Worker/
- QiuZhen_Worker/
- Tenants/
- Test_Bench/
```
</details>

---

## 项目结构图

```text
LLM_Projects_V4.1/
├── API_Gateway/
│   ├── .env
│   ├── api_gateway.js
│   └── package.json
├── Blueprints/
│   ├── analyze_customer_needs.txt
│   ├── create_new_blueprint.txt
│   ├── extract_breast_nodule_labels.txt
│   ├── extract_structured_report.txt
│   ├── finalize_structured_outputs.txt
│   ├── generate_marketing_assets.txt
│   ├── generate_medical_report_summary.txt
│   ├── generate_podcast_script.txt
│   ├── generate_report_interpretation.txt
│   ├── generate_report_summary.txt
│   ├── generate_sales_tools.txt
│   ├── map_report_items_to_keys.txt
│   ├── plan_development_roadmap.txt
│   └── plan_report_splitting.txt
├── Project_Worker/
│   ├── src/
│   │   ├── config/
│   │   │   └── queue.config.js
│   │   ├── orchestration/
│   │   │   ├── strategies/
│   │   │   │   ├── BaseStrategy.js
│   │   │   │   ├── DefaultStrategy.js
│   │   │   │   └── MedicalReportStructuringStrategy.js
│   │   │   └── orchestration_engine.js
│   │   ├── parsers/
│   │   │   └── recipe.parser.js
│   │   ├── services/
│   │   │   ├── logger.service.js
│   │   │   └── qiu_zhen_platform.service.js
│   │   └── utils/
│   │       └── rendering.helpers.js
│   ├── .env
│   ├── package.json
│   └── worker.js
├── QiuZhen_Worker/
│   ├── src/
│   │   ├── config/
│   │   │   └── queue.config.js
│   │   ├── core/
│   │   │   ├── framework_prompts/
│   │   │   │   ├── solver_addon.txt
│   │   │   │   └── verifier_addon.txt
│   │   │   ├── core_engine.js
│   │   │   ├── debate.engine.js
│   │   │   ├── llm.service.js
│   │   │   └── platform_verifier_prompt.txt
```

---

### **[引用文件] 路径**: `Project_Worker/.env`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[代码文件 - 完整] 路径**: `Project_Worker/package.json`

```json
{
  "name": "project-worker",
  "version": "1.5.2",
  "description": "The business process orchestration worker for the QiuZhen V5.0 platform.",
  "private": true,
  "main": "worker.js",
  "scripts": {
    "start": "node worker.js"
  },
  "dependencies": {
    "axios": "^1.7.2",
    "bullmq": "^5.7.10",
    "dotenv": "^16.4.5",
    "gray-matter": "^4.0.3",
    "ioredis": "^5.4.1",
    "lodash": "^4.17.21"
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/config/queue.config.js`

```javascript
// 相对路径: Project_Worker/src/config/queue.config.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-10-27 19:00:00
// 代码功能简要描述: BullMQ 队列的连接配置。

const { Queue } = require('bullmq');
const IORedis = require('ioredis');

const connection = new IORedis(process.env.REDIS_URL || 'redis://127.0.0.1:6379', {
    maxRetriesPerRequest: null
});

const createQueue = (queueName) => new Queue(queueName, { connection });

module.exports = {
    connection,
    createQueue,
};
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/orchestration/orchestration_engine.js`

```javascript
// 相对路径: Project_Worker/src/orchestration/orchestration_engine.js
// 版本号: 13.0.1
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V13.0.1 迁移修复版。将重构过程中遗漏的_addLineNumbers辅助函数重新添加回引擎，修复了因方法缺失导致的TypeError，确保了plan_report_splitting步骤的正常执行。

const fs = require('fs').promises;
const path = require('path');
const { get, set } = require('lodash');
const { QueueEvents } = require('bullmq');
const { parseRecipe } = require('../parsers/recipe.parser');
const { createQueue, connection } = require('../config/queue.config');

const DefaultStrategy = require('./strategies/DefaultStrategy');
const MedicalReportStructuringStrategy = require('./strategies/MedicalReportStructuringStrategy');

const debateQueue = createQueue('debate-jobs');
const debateQueueEvents = new QueueEvents('debate-jobs', { connection });

const ROOT_DIR = path.resolve(__dirname, '..', '..', '..');
const RECIPES_DIR = path.join(ROOT_DIR, 'Recipes');
const TENANTS_DIR = path.join(ROOT_DIR, 'Tenants');
const BLUEPRINTS_DIR = path.join(ROOT_DIR, 'Blueprints');

const DEBATE_JOB_TIMEOUT = parseInt(process.env.DEBATE_JOB_TIMEOUT, 10) || 600000;

const blueprintCache = new Map();
const recipeCache = new Map();

function _parseSop(sopContent) {
    const contentWithoutComments = sopContent.replace(/^(?:\/\/.*|\#.*)\r?\n/gm, (match, offset) => {
        if (sopContent.substring(0, offset).trim() === '') return '';
        return match;
    }).trim();

    const blocks = {};
    const blockRegex = /--- BLOCK: ([\w_]+) ---\s*([\s\S]*?)(?=\s*--- BLOCK:|$)/g;
    let match;
    while ((match = blockRegex.exec(contentWithoutComments)) !== null) {
        const blockName = match[1];
        const blockContent = match[2].trim();
        blocks[blockName] = blockContent;
    }
    return blocks;
}

class OrchestrationEngine {
    constructor(job, logger) {
        this.job = job;
        this.jobData = job.data;
        this.state = {};
        this.logger = logger;
        this.tenantId = null;
        this.strategy = null;
    }

    _initializeStrategy() {
        if (this.tenantId === 'medical_report_structuring') {
            this.logger.log('  - [引擎] 检测到 medical_report_structuring，加载专属策略...');
            this.strategy = new MedicalReportStructuringStrategy(this, this._executePipeline.bind(this));
        } else {
            this.logger.log('  - [引擎] 加载默认租户策略...');
            this.strategy = new DefaultStrategy(this);
        }
    }

    async _loadRecipe(recipeName) {
        if (recipeCache.has(recipeName)) return recipeCache.get(recipeName);
        const recipePath = path.join(RECIPES_DIR, `${recipeName}.md`);
        this.logger.log(`  - [引擎] 首次加载配方: ${recipeName} from ${recipePath}`);
        const recipeContent = await fs.readFile(recipePath, 'utf8');
        const recipe = parseRecipe(recipeContent);
        if (!recipe || !recipe.metadata) {
            throw new Error(`Invalid recipe format in ${recipeName}.md`);
        }
        recipeCache.set(recipeName, recipe);
        return recipe;
    }
    
    async _loadBlueprint(blueprintName) {
        if (!blueprintName) {
            throw new TypeError('The "path" argument must be of type string. Received null');
        }
        if (blueprintCache.has(blueprintName)) return blueprintCache.get(blueprintName);
        
        const blueprintPath = path.join(BLUEPRINTS_DIR, `${blueprintName}.txt`);
        this.logger.log(`  - [引擎] 首次加载蓝图 (SOP中心化): ${blueprintName} from ${blueprintPath}`);

        try {
            const sopContent = await fs.readFile(blueprintPath, 'utf8');
            const blueprint = _parseSop(sopContent);
            blueprint.name = blueprintName;
            
            if (Object.keys(blueprint).length === 0) {
                 throw new Error('SOP文件解析失败，未找到任何BLOCK。请检查文件格式。');
            }

            blueprintCache.set(blueprintName, blueprint);
            return blueprint;
        } catch (error) {
            this.logger.error(`[引擎] 加载蓝图 '${blueprintName}' 失败 from ${blueprintPath}。`, error);
            throw error;
        }
    }

    async _loadPlan() {
        this.logger.log('--- [1/4] 加载计划 ---');
        let recipeName, tenantId;

        if (this.jobData.target_recipe) {
            this.logger.log('  - 检测到V1标准报文，从 "target_recipe" 获取计划信息。');
            const { recipe_name, tenant_id } = this.jobData.target_recipe;
            recipeName = recipe_name;
            tenantId = tenant_id;
        } else if (this.jobData.executionParams) {
            this.logger.log('  - 未检测到V1报文，回退至旧版兼容模式，从 "executionParams" 获取计划信息。');
            ({ recipeName, tenantId } = this.jobData.executionParams);
        } else {
            throw new Error("任务负载格式无法识别: 既没有 'target_recipe' 也没有 'executionParams'。");
        }
        
        this.tenantId = tenantId;
        this.recipe = await this._loadRecipe(recipeName);
        this.logger.log(`主配方 '${this.recipe.metadata.name}' 已加载。`);
    }

    _fillTemplate(templateString, dataContext) {
        if (typeof templateString !== 'string') return templateString;
        
        return templateString.replace(/{{(.*?)}}/g, (match, key) => {
            const value = get(dataContext, key.trim(), '');
            if (typeof value === 'object') {
                return JSON.stringify(value, null, 2);
            }
            return value;
        });
    }

    // [核心修正] 将 _addLineNumbers 函数重新添加回引擎
    _addLineNumbers(text) {
        if (typeof text !== 'string') return '';
        const lines = text.split(/\r?\n/);
        return lines.map((line, index) => `${index + 1}: ${line}`).join('\n');
    }

    async _runSingleAgentCall(blueprintName, agentRole, round, promptPayload, logContext = {}) {
        const sanitizedBlueprintName = blueprintName.replace(/.*:\s*/, '').replace(/\s/g, '_');
        const jobIdPrefix = logContext.logIdentifier ? `${this.job.id}-${logContext.logIdentifier}` : this.job.id;
        const jobId = `agent-${jobIdPrefix}-${sanitizedBlueprintName}-R${round}-${agentRole}`;

        const jobPayload = {
            parentJobId: this.job.id,
            jobId: jobId,
            tenantId: this.tenantId,
            blueprintName: blueprintName,
            agentRole: agentRole,
            round: round,
            promptPayload: promptPayload,
            logBasePath: path.join(TENANTS_DIR, this.tenantId, 'logs', `job-${this.job.id}`),
            ...logContext
        };
    
        this.logger.log(`    - [辩论引擎] 提交 ${agentRole} 任务到队列 (Round: ${round})...`);
        const agentJob = await debateQueue.add('process-single-call', jobPayload, { jobId });
        
        this.logger.log(`    - [辩论引擎] 等待 ${agentRole} 任务完成...`);
        const result = await agentJob.waitUntilFinished(debateQueueEvents, DEBATE_JOB_TIMEOUT);
        this.logger.log(`    - [辩论引擎] ${agentRole} 任务完成。`);
        return result;
    }

    async _executeStep(step, state, logger, logContext = {}) {
        logger.log(`  - 执行步骤: ${step.name} (蓝图: ${step.blueprint})`);

        const blueprint = await this._loadBlueprint(step.blueprint);

        const runtimeInputs = {};
        if (typeof step.inputs === 'object' && step.inputs !== null) {
            for (const blueprintVar in step.inputs) {
                const stateVar = step.inputs[blueprintVar];
                runtimeInputs[blueprintVar] = get(state, stateVar);
                logger.debug(`    - [输入映射] 准备运行时输入: '${blueprintVar}' <-- '${stateVar}'`);
            }
        } else if (typeof step.inputs === 'string') {
             runtimeInputs[step.inputs] = get(state, step.inputs);
        }

        if (step.blueprint === 'plan_report_splitting') {
            runtimeInputs['line_numbered_report_text'] = this._addLineNumbers(runtimeInputs['report_text']);
        }

        let currentProposal = null;
        let adjudicationLog = [];

        logger.log(`    --- [辩论引擎] 开始创造阶段 (第0轮) ---`);
        const initialSolverPayload = {
            developer_prompt_blocks: {
                ROLE_AND_MISSION: blueprint.ROLE_AND_MISSION,
                CORE_GENERATION_RULES: blueprint.CORE_GENERATION_RULES,
                OUTPUT_SPECIFICATION: blueprint.OUTPUT_SPECIFICATION,
            },
            runtime_inputs: runtimeInputs,
            feedback: { issues: [] },
            previous_proposal: null
        };
        const initialResult = await this._runSingleAgentCall(step.blueprint, 'Solver', 0, initialSolverPayload, logContext);
        if (!initialResult) {
            throw new Error(`[辩论引擎] Solver在创造阶段未能生成有效提案，任务终止。`);
        }
        currentProposal = (initialResult && initialResult.hasOwnProperty('mainContent')) ? initialResult.mainContent : initialResult;
        logger.log(`    - [辩论引擎] Solver 已产出初始提案。`);

        const debateRounds = step.debateRounds || 0;
        if (debateRounds > 0) {
            let feedback = { issues: [] };
            for (let round = 1; round <= debateRounds; round++) {
                logger.log(`    --- [辩论引擎] 开始修正阶段 第 ${round}/${debateRounds} 轮 ---`);

                const verifierPromptPayload = {
                    verifier_blocks: {
                        CORE_GENERATION_RULES: blueprint.CORE_GENERATION_RULES,
                        VERIFIER_CHECKLIST: blueprint.VERIFIER_CHECKLIST,
                        input_parameters_rendered: this._fillTemplate(blueprint.INPUT_PARAMETERS || '', { ...state, ...runtimeInputs }),
                    },
                    proposal: currentProposal,
                    adjudication_log: adjudicationLog
                };
                feedback = await this._runSingleAgentCall(step.blueprint, 'Verifier', round, verifierPromptPayload, logContext);

                if (!feedback || !feedback.issues) {
                    logger.warn(`    - [辩论引擎] Verifier在第 ${round} 轮返回了无效的反馈格式，辩论终止。`);
                    break;
                }
                if (feedback.issues.length === 0) {
                    logger.log(`    - [辩论引擎] ✅ Verifier在第 ${round} 轮审核通过，达成共识！`);
                    break;
                }
                logger.warn(`    - [辩论引擎] 🟡 Verifier发现 ${feedback.issues.length} 个新问题，准备交由Solver修正。`);

                const revisionSolverPayload = {
                    developer_prompt_blocks: {
                        ROLE_AND_MISSION: blueprint.ROLE_AND_MISSION,
                        CORE_GENERATION_RULES: blueprint.CORE_GENERATION_RULES,
                        OUTPUT_SPECIFICATION: blueprint.OUTPUT_SPECIFICATION,
                    },
                    runtime_inputs: runtimeInputs,
                    feedback: feedback,
                    previous_proposal: currentProposal
                };
                const revisionResult = await this._runSingleAgentCall(step.blueprint, 'Solver', round, revisionSolverPayload, logContext);
                
                if (!revisionResult) {
                    logger.error(`    - [辩论引擎] Solver在第 ${round} 轮未能生成有效修正案，采纳上一版提案结束辩论。`);
                    break;
                }
                
                currentProposal = revisionResult.mainContent;
                if (revisionResult.adjudications?.length) {
                    adjudicationLog = [...adjudicationLog, ...revisionResult.adjudications];
                }
                logger.log(`    - [辩论引擎] Solver 已产出第 ${round} 版修正案。`);
                
                if (round === debateRounds) {
                    logger.log(`    - [辩论引擎] 已达到最大修正轮次，采纳最终版提案。`);
                }
            }
        }
    
        if (step.output) {
            set(state, step.output, currentProposal);
            logger.log(`    - 步骤最终输出已保存到 state['${step.output}']`);
        }
    }
    
    async _executePipeline(recipe, state, logger, logContext = {}) {
        for (const [index, step] of recipe.steps.entries()) {
            const wasHandledByStrategy = await this.strategy.handleSpecialStep(step, state);
            if (wasHandledByStrategy) {
                continue;
            }

            await this._executeStep(step, state, logger, logContext);
        }
        return state;
    }

    _buildFinalReport(finalState) {
        this.logger.log('--- [4/4] 构建最终报告 ---');
        
        const finalReport = {};
        if (this.jobData.customerIdentifier) {
            finalReport.customer_id = this.jobData.customerIdentifier;
        }
        const customerObj = get(finalState, 'customer');
        if (customerObj && typeof customerObj === 'object') {
             finalReport.customer_name = customerObj.name;
        }
        
        const outputKeys = this.recipe.metadata?.finalOutput || [];
        for (const key of outputKeys) {
            if (get(finalState, key) !== undefined) {
                finalReport[key] = get(finalState, key);
            } else {
                this.logger.warn(`finalOutput中定义的'${key}'在state中未找到，已跳过。`);
            }
        }
        
        return finalReport;
    }

    async run() {
        try {
            this.logger.log(`====== 开始执行项目任务 (引擎版本: 13.0.1) ======`);
            await this._loadPlan();
            this._initializeStrategy();

            this.logger.log('--- [2/4] 加载业务资产 (委托策略) ---');
            await this.strategy.loadAssets(this.jobData, this.state);

            this.logger.log('--- [3/4] 执行业务流水线 ---');
            const finalState = await this._executePipeline(this.recipe, this.state, this.logger);
            
            const finalReport = this._buildFinalReport(finalState);
            this.logger.log(`====== 项目任务成功完成 ======`);
            return finalReport;
        } catch (error) {
            this.logger.error('OrchestrationEngine 在执行过程中发生严重错误', error);
            throw error;
        }
    }
}

module.exports = OrchestrationEngine;
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/orchestration/strategies/BaseStrategy.js`

```javascript
// 相对路径: Project_Worker/src/orchestration/strategies/BaseStrategy.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: 租户策略的抽象基类。定义了所有具体策略必须实现的接口（loadAssets, handleSpecialStep），为引擎提供了统一的、可插拔的业务逻辑扩展点。

class BaseStrategy {
    constructor(engineInstance) {
        if (this.constructor === BaseStrategy) {
            throw new Error("抽象类 'BaseStrategy' 不能被直接实例化。");
        }
        this.engine = engineInstance;
        this.logger = engineInstance.logger;
    }

    /**
     * 负责加载当前租户所需的所有业务资产。
     * @param {object} jobData - 完整的任务负载。
     * @param {object} state - 当前的流程状态对象，此方法需要填充它。
     * @returns {Promise<void>}
     */
    async loadAssets(jobData, state) {
        throw new Error("方法 'loadAssets()' 必须在子类中被实现。");
    }

    /**
     * 处理配方中的特殊步骤（非标准蓝图调用）。
     * @param {object} step - 当前的步骤对象。
     * @param {object} state - 当前的流程状态对象。
     * @returns {Promise<boolean>} - 如果此步骤已被处理，则返回true；否则返回false，由引擎继续进行标准处理。
     */
    async handleSpecialStep(step, state) {
        throw new Error("方法 'handleSpecialStep()' 必须在子类中被实现。");
    }
}

module.exports = BaseStrategy;
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/orchestration/strategies/DefaultStrategy.js`

```javascript
// 相对路径: Project_Worker/src/orchestration/strategies/DefaultStrategy.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: 默认的租户策略。主要处理基于API V1标准报文的`input_assets`注入，不处理任何文件系统加载或特殊步骤，为简单租户提供了即插即用的能力。

const BaseStrategy = require('./BaseStrategy');

class DefaultStrategy extends BaseStrategy {
    constructor(engineInstance) {
        super(engineInstance);
    }

    async loadAssets(jobData, state) {
        this.logger.log('  - [策略: Default] 执行默认资产加载逻辑...');
        if (jobData.input_assets) {
            this.logger.log('  - [新流程] 正在从V1报文的 "input_assets" 注入运行时资产...');
            for (const assetName in jobData.input_assets) {
                const asset = jobData.input_assets[assetName];
                if (asset.content !== undefined) {
                    state[assetName] = asset.content;
                    this.logger.log(`    - 资产 '${assetName}' 已从API请求体注入。`);
                }
            }
        }
    }

    async handleSpecialStep(step, state) {
        // 默认策略不处理任何特殊步骤
        return false;
    }
}

module.exports = DefaultStrategy;
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/orchestration/strategies/MedicalReportStructuringStrategy.js`

```javascript
// 相对路径: Project_Worker/src/orchestration/strategies/MedicalReportStructuringStrategy.js
// 版本号: 1.0.1
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V1.0.1 字典切片修复版。修复了_sliceDictionary方法在V13重构中引入的功能倒退BUG，恢复了正确的、基于`startsWith`的前缀匹配逻辑，确保了并行处理的子任务能够获取到正确的字典子集。

const fs = require('fs').promises;
const path = require('path');
const { get, set, uniqWith, isEqual } = require('lodash');
const BaseStrategy = require('./BaseStrategy');
const { parseContext } = require('../../parsers/recipe.parser');
const Logger = require('../../services/logger.service');

const TENANTS_DIR = path.resolve(__dirname, '..', '..', '..', '..', 'Tenants');
const MAX_CONCURRENT_SUB_TASKS = 5;

class MedicalReportStructuringStrategy extends BaseStrategy {
    constructor(engineInstance, executePipelineFn) {
        super(engineInstance);
        this.executePipeline = executePipelineFn;
    }

    async loadAssets(jobData, state) {
        this.logger.log('  - [策略: Medical] 执行医疗报告专属资产加载...');
        const tenantId = this.engine.tenantId;

        this.logger.log('  - [兼容流程] 扫描 context.md 以加载文件资产或旧版运行时资产...');
        const contextManifestPath = path.join(TENANTS_DIR, tenantId, 'inputs', 'context.md');
        
        let contextManifest;
        try {
            const contextContent = await fs.readFile(contextManifestPath, 'utf8');
            contextManifest = parseContext(contextContent);
            this.logger.log(`  - 上下文清单 for '${tenantId}' 已加载。`);
        } catch(error) {
            if (error.code === 'ENOENT') {
                this.logger.warn(`  - 未找到 context.md 文件，跳过文件资产加载。`);
                contextManifest = {};
            } else {
                throw error;
            }
        }

        for (const assetName in contextManifest) {
            const assetInfo = contextManifest[assetName];
            if (assetInfo.sourceType === 'path') {
                const assetPath = path.join(TENANTS_DIR, tenantId, 'inputs', assetInfo.source);
                this.logger.debug(`    - 正在加载路径资产 '${assetName}' from:`, assetPath);
                try {
                    const content = await fs.readFile(assetPath, 'utf8');
                    state[assetName] = (assetInfo.type === 'json') ? JSON.parse(content) : content;
                    this.logger.log(`    - 资产 '${assetName}' 从 ${assetInfo.source} 加载成功。`);
                } catch (e) {
                    this.logger.warn(`    - 警告: 加载资产 '${assetName}' 失败: ${e.message}`);
                    state[assetName] = null;
                }
            } else if (assetInfo.sourceType === 'runtime') {
                const runtimeAsset = get(jobData, 'customerData.content');
                if (runtimeAsset !== undefined) {
                    state[assetName] = runtimeAsset;
                    this.logger.log(`    - 运行时资产 '${assetName}' 注入成功。`);
                } else {
                    this.logger.warn(`    - 警告: context.md 定义了运行时资产 '${assetName}'，但任务负载中未找到。`);
                }
            }
        }
    }

    async handleSpecialStep(step, state) {
        if (step.name && step.name.includes('ProcessSectionsInParallel') && step.subRecipe) {
            this.logger.log(`--- [策略: Medical] 开始处理特殊并行步骤: ${step.name} ---`);
            const rawText = get(state, 'customer.report_text');
            const splittingPlan = get(state, this.engine.recipe.steps[this.engine.recipe.steps.indexOf(step) - 1].output);

            if (typeof rawText !== 'string' || typeof splittingPlan !== 'object' || splittingPlan === null) {
                throw new Error(`[策略: Medical] 并行步骤输入无效：需要 'source_text' (string) 和 'plan' (object)。`);
            }

            const sections = this._splitTextByPlan(rawText, splittingPlan);
            this.logger.log(`  - [策略: Medical] 文本已按计划切割为 ${Object.keys(sections).length} 个板块。`);

            const subRecipe = await this.engine._loadRecipe(step.subRecipe);
            const fullDictionary = get(state, 'customer.key_dictionary', []);

            const results = await this._runInPool(MAX_CONCURRENT_SUB_TASKS, Object.entries(sections), async ([sectionName, sectionText]) => {
                const subLogger = new Logger(`${this.logger.contextId}:Parallel_${sectionName.replace(/\s/g, '_')}`);
                subLogger.log(`启动子任务处理...`);
                
                const subState = {
                    section_text: sectionText,
                    key_dictionary_slice: this._sliceDictionary(sectionName, fullDictionary)
                };
                
                const logIdentifier = sectionName.replace(/[\\/:*?"<>|]/g, '_');
                const finalSubState = await this.executePipeline(subRecipe, subState, subLogger, { logIdentifier });
                
                const finalOutputKey = subRecipe.metadata.finalOutput[0];
                return get(finalSubState, finalOutputKey);
            });
            
            const aggregatedResult = this._aggregateResults(results);
            set(state, step.output, aggregatedResult);
            this.logger.log(`--- [策略: Medical] 所有子任务已完成, 结果已聚合。 ---`);
            
            return true;
        }
        return false;
    }

    _splitTextByPlan(rawText, plan) {
        const lines = rawText.split(/\r?\n/);
        const sections = {};
        for (const sectionName in plan) {
            const { start_line, end_line } = plan[sectionName];
            if (typeof start_line !== 'number' || typeof end_line !== 'number' || start_line > end_line) {
                this.logger.warn(`  - [策略] 分割计划中板块 '${sectionName}' 的行号无效，已跳过。`);
                continue;
            }
            sections[sectionName] = lines.slice(start_line - 1, end_line).join('\n');
        }
        return sections;
    }

    // [核心修正] 恢复正确的字典切片逻辑
    _sliceDictionary(sectionName, fullDictionary) {
        const rules = this.engine.state.slicing_rules;
        if (!rules || !rules.slice_by_keyword) {
            this.logger.warn('    - [策略] 未找到字典切片配置，将返回完整字典。');
            return fullDictionary;
        }

        const keyPrefixes = new Set(rules.always_include_prefixes || []);
        let matched = false;
        for (const keyword in rules.slice_by_keyword) {
            if (sectionName.includes(keyword)) {
                rules.slice_by_keyword[keyword].forEach(prefix => keyPrefixes.add(prefix));
                matched = true;
            }
        }
        
        if (matched) {
            const sliced = fullDictionary.filter(item => {
                for (const prefix of keyPrefixes) {
                    if (item.key.startsWith(prefix)) {
                        return true;
                    }
                }
                return false;
            });
            this.logger.log(`    - [策略] 已根据关键词 '${sectionName}' 动态切片, 前缀: [${[...keyPrefixes].join(', ')}], ${fullDictionary.length} -> ${sliced.length} 条.`);
            return sliced;
        } else {
            this.logger.warn(`    - [策略] 未找到 '${sectionName}' 的切片规则，将使用回退包。`);
            const fallbackPrefixes = new Set(rules.fallback_prefixes || []);
            return fullDictionary.filter(item => {
                for (const prefix of fallbackPrefixes) {
                    if (item.key.startsWith(prefix)) {
                        return true;
                    }
                }
                return false;
            });
        }
    }

    async _runInPool(poolLimit, iterable, iteratorFn) {
        const ret = [];
        const executing = new Set();
        for (const item of iterable) {
            const p = Promise.resolve().then(() => iteratorFn(item));
            ret.push(p);
            executing.add(p);
            const clean = () => executing.delete(p);
            p.then(clean).catch(clean);
            if (executing.size >= poolLimit) {
                await Promise.race(executing);
            }
        }
        return Promise.all(ret);
    }

    _aggregateResults(results) {
        this.logger.log('--- [策略] 开始执行原生结果聚合 ---');
        const finalResult = {
            report_metadata: {},
            standardized_report: {},
            knowledge_base_suggestions: [],
            review_queue: []
        };
        let metadataExtracted = false;
        for (const result of (results || [])) {
            if (!result || typeof result !== 'object') continue;
            if (!metadataExtracted && result.report_metadata) {
                finalResult.report_metadata = result.report_metadata;
                metadataExtracted = true;
            }
            if (result.standardized_report) Object.assign(finalResult.standardized_report, result.standardized_report);
            if (result.knowledge_base_suggestions) finalResult.knowledge_base_suggestions.push(...result.knowledge_base_suggestions);
            if (result.review_queue) finalResult.review_queue.push(...result.review_queue);
        }
        finalResult.knowledge_base_suggestions = uniqWith(finalResult.knowledge_base_suggestions, isEqual);
        finalResult.review_queue = uniqWith(finalResult.review_queue, isEqual);
        return finalResult;
    }
}

module.exports = MedicalReportStructuringStrategy;
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/parsers/recipe.parser.js`

```javascript
// 相对路径: Project_Worker/src/parsers/recipe.parser.js
// 版本号: 1.3.0
// 时间戳（北京时间）: 2025-11-11 18:20:00
// 代码功能简要描述: V1.3.0 并行处理增强版。新增了对“使用内部配方”指令的解析能力，以支持“分而治之”的并行工作流，同时保持对旧格式的完全兼容。

const matter = require('gray-matter');

/**
 * 解析 context.md 文件内容
 * @param {string} content - context.md 文件的完整内容
 * @returns {Object} - 一个映射逻辑资产名称到其属性的对象
 */
function parseContext(content) {
    const assets = {};
    const lines = content.split('\n');
    const assetRegex = /-\s*\*\*(?:.*?)\s*\((.*?)\)\*\*:\s*`(\w+)`\s*`路径:\s*(.*?)`/;
    const runtimeAssetRegex = /-\s*\*\*(?:.*?)\s*\((.*?)\)\*\*:\s*`(\w+)`\s*`来源:\s*(.*?)`/;

    for (const line of lines) {
        const fileMatch = line.match(assetRegex);
        if (fileMatch) {
            const [, key, type, source] = fileMatch;
            assets[key.trim()] = { type: type.trim(), source: source.trim(), sourceType: 'path' };
            continue;
        }

        const runtimeMatch = line.match(runtimeAssetRegex);
        if (runtimeMatch) {
            const [, key, type, source] = runtimeMatch;
            assets[key.trim()] = { type: type.trim(), source: source.trim(), sourceType: 'runtime' };
        }
    }
    return assets;
}

/**
 * 解析 recipe.md 文件内容
 * @param {string} content - recipe.md 文件的完整内容
 * @returns {Object} - 包含元数据和步骤数组的配方对象
 */
function parseRecipe(content) {
    const { data: metadata, content: markdownBody } = matter(content);

    const steps = [];
    const stepBlocks = markdownBody.split('## ').slice(1);

    const blueprintRegex = /-\s*\*\*使用蓝图\*\*:\s*`?(.+?)`?$/m;
    // --- [核心改造] 新增对内部配方的解析 ---
    const subRecipeRegex = /-\s*\*\*使用内部配方\*\*:\s*`?(.+?)`?$/m;
    // --- 改造结束 ---
    const debateRegex = /-\s*\*\*辩论强度\*\*:\s*`?(\d+)`?/m;
    const outputRegex = /-\s*\*\*输出\*\*:\s*保存为\s*`?(.+?)`?$/m;
    const inputLineRegex = /-\s*`(.+?)`\s*使用\s*`(.+?)`$/;
    const singleInputRegex = /-\s*\*\*输入\*\*:\s*`(.+?)`$/m; // 支持单个输入的简化语法

    for (const block of stepBlocks) {
        const lines = block.split('\n');
        const stepName = lines[0].trim();
        const stepBody = lines.slice(1).join('\n');

        const step = {
            name: stepName,
            blueprint: blueprintRegex.exec(stepBody)?.[1].trim() || null,
            // --- [核心改造] ---
            subRecipe: subRecipeRegex.exec(stepBody)?.[1].trim() || null,
            // --- 改造结束 ---
            debateRounds: parseInt(debateRegex.exec(stepBody)?.[1] || '1', 10),
            output: outputRegex.exec(stepBody)?.[1].trim() || null,
            inputs: {}
        };

        const inputSectionMatch = stepBody.match(/-\s*\*\*输入\*\*:\s*([\s\S]*?)(?=\n-|\n##|$)/);
        if (inputSectionMatch) {
            const inputContent = inputSectionMatch[1].trim();
            const inputLines = inputContent.split('\n');
            // 检查是否是多行键值对格式
            if (inputLines.some(line => line.includes('使用'))) {
                for (const line of inputLines) {
                    const inputMatch = line.trim().match(inputLineRegex);
                    if (inputMatch) {
                        const [, blueprintVar, contextVar] = inputMatch;
                        step.inputs[blueprintVar.trim()] = contextVar.trim();
                    }
                }
            } else { // 否则认为是单行输入
                 step.inputs = inputContent;
            }
        }
        steps.push(step);
    }

    return { metadata, steps };
}

module.exports = {
    parseContext,
    parseRecipe,
};
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/services/logger.service.js`

```javascript
// 相对路径: Project_Worker/src/services/logger.service.js
// 版本号: 1.2.0
// 时间戳（北京时间）: 2025-11-13 11:10:00
// 代码功能简要描述: V1.2.0 健壮性修复版。重构了debug方法，使其能够安全地处理单个或多个参数，彻底解决了因调用方式不一致而打印'undefined'的问题。

class Logger {
    constructor(contextId = 'global') {
        this.contextId = contextId;
        this.logBuffer = null;

        if (process.env.ENABLE_MEETING_MINUTES === 'true') {
            this.logBuffer = [];
        }
    }

    _log(level, message, ...optionalParams) {
        const logMessage = `[${this.contextId}] ${message}`;
        
        const logMethod = console[level] || console.log;

        if (optionalParams.length > 0) {
            logMethod(logMessage, ...optionalParams);
        } else {
            logMethod(logMessage);
        }

        if (this.logBuffer) {
            let bufferMessage = logMessage;
            if (optionalParams.length > 0) {
                bufferMessage += ' ' + optionalParams.map(p => {
                    try {
                        return JSON.stringify(p, null, 2);
                    } catch (e) {
                        return '[Unserializable Object]';
                    }
                }).join(' ');
            }
            this.logBuffer.push(bufferMessage);
        }
    }

    header(title) {
        const line = '='.repeat(title.length + 4);
        const headerMessage = `\n${line}\n  ${title}  \n${line}`;
        console.log(headerMessage);
        if (this.logBuffer) this.logBuffer.push(headerMessage);
    }
    
    log(message, ...optionalParams) {
        this._log('log', message, ...optionalParams);
    }

    warn(message, ...optionalParams) {
        this._log('warn', `🟡 WARN: ${message}`, ...optionalParams);
    }

    error(message, errorObject = null) {
        const errorMessage = `💥 ${message}`;
        this._log('error', errorMessage);
        if (errorObject) {
            console.error(errorObject);
            if (this.logBuffer) {
                this.logBuffer.push(`  > Error Details: ${errorObject.stack || errorObject.message}`);
            }
        }
    }

    // --- [核心改造开始] ---
    debug(message, obj) {
        if (process.env.LOG_LEVEL === 'debug') {
            let logMessage = `🔍 DEBUG: ${message}`;
            // 只有在 obj 确实被传入（不是 undefined）时，才尝试序列化和附加它
            if (obj !== undefined) {
                const trimmedObjStr = JSON.stringify(obj, (key, value) => 
                    typeof value === 'string' && value.length > 500 ? `${value.substring(0, 500)}...` : value, 2);
                logMessage += ` \n${trimmedObjStr}`;
            }
            this._log('log', logMessage);
        }
    }
    // --- [核心改造结束] ---

    getCapturedLogs() {
        return this.logBuffer ? this.logBuffer.join('\n') : null;
    }
}

module.exports = Logger;
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/services/qiu_zhen_platform.service.js`

```javascript
// 相对路径: Project_Runner/src/services/qiu_zhen_platform.service.js
// 版本号: 1.2.0
// 时间戳（北京时间）: 2024-05-21 KST 11:45:00
// 代码功能简要描述: 求真平台API客户端。API基地址改为从环境变量 QIU_ZHEN_API_URL 读取，增强了配置灵活性。

const axios = require('axios');

const API_BASE_URL = process.env.QIU_ZHEN_API_URL || 'http://localhost:3000/api/v1';
const POLLING_INTERVAL = 5000;
const POLLING_TIMEOUT = 600000;

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

class QiuZhenPlatformService {
    static async _submitJob(blueprintName, context, logger) {
        const url = `${API_BASE_URL}/debate`;
        logger.log('QiuZhenService', `向 ${url} 提交任务, 蓝图: ${blueprintName}`);
        try {
            const response = await axios.post(url, { blueprintName, context });
            if (response.status === 202 && response.data.jobId) {
                logger.log('QiuZhenService', `任务提交成功, Job ID: ${response.data.jobId}`);
                return response.data.jobId;
            }
            throw new Error(`API返回无效响应: ${response.status}`);
        } catch (error) {
            logger.error('QiuZhenService', '任务提交失败', error);
            throw new Error('Failed to submit job to QiuZhen Platform.');
        }
    }

    static async _pollForResult(jobId, logger) {
        const url = `${API_BASE_URL}/jobs/${jobId}`;
        const startTime = Date.now();
        logger.log('QiuZhenService', `开始轮询 Job ID: ${jobId}`);

        while (Date.now() - startTime < POLLING_TIMEOUT) {
            try {
                const response = await axios.get(url);
                const { status, data, reason } = response.data;

                if (status === 'completed') {
                    logger.log('QiuZhenService', `Job ID: ${jobId} 已完成。`);
                    return data.result;
                } else if (status === 'failed') {
                    throw new Error(`求真平台任务执行失败: ${reason}`);
                }
            } catch (error) {
                // [日志优化] 打印更详细的错误信息
                const errorMessage = error.response ? JSON.stringify(error.response.data) : error.message;
                logger.warn('QiuZhenService', `轮询 Job ID: ${jobId} 时发生错误: ${errorMessage}`);
            }
            await delay(POLLING_INTERVAL);
        }

        throw new Error(`轮询 Job ID: ${jobId} 超时。`);
    }
    
    static async runDebate(blueprintName, context, logger) {
        const jobId = await this._submitJob(blueprintName, context, logger);
        const result = await this._pollForResult(jobId, logger);
        return result;
    }
}

module.exports = QiuZhenPlatformService;
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/src/utils/rendering.helpers.js`

```javascript
// 相对路径: Project_Worker/src/utils/rendering.helpers.js
// 版本号: 1.4.0
// 时间戳（北京时间）: 2025-11-08 11:15:00
// 代码功能简要描述: V1.4.0 条件渲染版。核心函数renderTextWithFormatting升级，能够智能区分单行与多行文本。仅在文本包含换行符时才使用<p>标签包裹段落，从而修复了因过度包裹导致单行引用（如poster_quote）HTML结构错误和样式错乱的问题。

const path = require('path');
const fs = require('fs').promises;

/**
 * 格式化文本，处理 <strong> 标签并根据内容智能转换为<p>段落或纯文本。
 * @param {string} text - 原始文本.
 * @returns {string} 格式化后的HTML字符串.
 */
function renderTextWithFormatting(text = '') { 
    const rawText = String(text || '');
    
    // 统一进行高亮标签替换
    const highlightedText = rawText
        .replace(/<strong>/g, '<span class="highlight">')
        .replace(/<\/strong>/g, '</span>');

    // [核心修正] 仅在文本包含换行符时，才进行段落处理
    if (highlightedText.includes('\n')) {
        const paragraphs = highlightedText.split(/\n+/);
        return paragraphs
            .filter(p => p.trim() !== '') // 过滤掉空行
            .map(p => `<p>${p.trim()}</p>`)
            .join('');
    } else {
        // 对于单行文本（如金句），直接返回处理了高亮的文本，不包裹<p>
        return highlightedText;
    }
}


/**
 * 将项目数组渲染为HTML列表。
 * @param {string[]} items - 字符串数组.
 * @returns {string} HTML `<li>` 字符串.
 */
function renderList(items = []) { 
    if (!Array.isArray(items) || items.length === 0) return '<li>无</li>'; 
    return items.map(item => `<li>${renderTextWithFormatting(item)}</li>`).join(''); 
}

/**
 * 解析知识库文件内容，提取服务视觉信息。
 * @param {string} fileContent - 知识库文件内容.
 * @returns {Map<string, {image: string|null, theme: string}>} 服务名称到视觉信息的映射.
 */
function parseKnowledgeBase(fileContent) { 
    const serviceMap = new Map(); 
    if (!fileContent) return serviceMap; 
    const items = fileContent.split(/---.*?---/s); 
    for (const item of items) { 
        if (item.trim() === '') continue; 
        const entry = {}; 
        const lines = item.split('\n'); 
        for (const line of lines) { 
            const match = line.match(/^([^：:]+?)[:：](.*)$/s); 
            if (match) { 
                const key = match[1].trim(); 
                const value = match[2].trim(); 
                if (key === '服务名称') entry.service_name = value; 
                if (key === '配图') entry.image = value; 
                if (key === '风格') entry.theme = value; 
            } 
        } 
        if (entry.service_name) { 
            serviceMap.set(entry.service_name, { image: entry.image || null, theme: entry.theme || 'theme-premium' }); 
        } 
    } 
    return serviceMap; 
}

/**
 * 拷贝渲染所需的海报图片等资产到输出目录。
 * @param {Array<object>} materials - 营销物料数组.
 * @param {Map} serviceVisualsMap - 服务视觉信息映射.
 * @param {string} projectDir - 项目根目录.
 * @param {string} outputDir - 输出目录.
 */
async function copyAssets(materials, serviceVisualsMap, projectDir, outputDir) {
    if (!materials || materials.length === 0) return;
    const sourceAssetDir = path.join(projectDir, 'project_inputs', 'assets');
    const destAssetDir = path.join(outputDir, 'assets');
    await fs.mkdir(destAssetDir, { recursive: true });
    const assetsToCopy = new Set();
    for (const material of materials) {
        const visualInfo = serviceVisualsMap.get(material.related_service_name);
        if (visualInfo && visualInfo.image) {
            assetsToCopy.add(visualInfo.image);
        }
    }
    for (const assetFile of assetsToCopy) {
        const sourcePath = path.join(sourceAssetDir, assetFile);
        const destPath = path.join(destAssetDir, assetFile);
        try {
            await fs.copyFile(sourcePath, destPath);
        } catch (e) {
            console.warn(`[Renderer Helper] 🟡 警告: 拷贝资产失败: ${assetFile}。`);
        }
    }
}

module.exports = {
    renderTextWithFormatting,
    renderList,
    parseKnowledgeBase,
    copyAssets,
};
```

---

### **[代码文件 - 完整] 路径**: `Project_Worker/worker.js`

```javascript
// 相对路径: Project_Worker/worker.js
// 版本号: 1.5.2
// 时间戳（北京时间）: 2025-11-02 13:30:00
// 代码功能简要描述: Project_Worker V1.5.2 诊断增强版。极大地增强了回调失败时的日志记录能力，能够清晰地打印出网络错误代码、状态码和响应体，以便快速定位回调问题。

require('dotenv').config();
const { Worker } = require('bullmq');
const axios = require('axios');
const OrchestrationEngine = require('./src/orchestration/orchestration_engine');
const { connection } = require('./src/config/queue.config');
const Logger = require('./src/services/logger.service');

const QUEUE_NAME = 'project-jobs';

const worker = new Worker(QUEUE_NAME, async (job) => {
    const logger = new Logger(`ProjectJob-${job.id}`);
    
    const serviceName = job.data.target_recipe?.tenant_id || job.data.apiServiceName;
    logger.log(`接收到新任务, 服务名称: ${serviceName}`);
    
    try {
        const engine = new OrchestrationEngine(job, logger);
        const result = await engine.run();

        logger.debug('OrchestrationEngine.run() 返回的最终结果:', result);

        const callbackOptions = job.data.callback_options;
        if (callbackOptions && callbackOptions.url) {
            logger.log(`检测到回调任务, 准备发送结果至: ${callbackOptions.url}`);
            
            const callbackPayload = {
                job_id: job.id,
                status: 'completed',
                completed_at: new Date().toISOString(),
                result: result 
            };

            try {
                const startTime = Date.now();
                await axios.post(callbackOptions.url, callbackPayload, {
                    headers: {
                        'Content-Type': 'application/json',
                        ...(callbackOptions.headers || {})
                    },
                    timeout: 15000
                });
                const duration = Date.now() - startTime;
                logger.log(`✅ 回调成功发送至 ${callbackOptions.url} (耗时: ${duration}ms)`);
            } catch (callbackError) {
                // --- [核心改造] 增强的错误日志记录 ---
                logger.error(`❌ 回调发送失败至 ${callbackOptions.url}`);
                if (callbackError.response) {
                    // 请求已发出，但服务器用状态码响应了错误
                    logger.error(`  - 状态码: ${callbackError.response.status}`);
                    logger.error(`  - 响应体: ${JSON.stringify(callbackError.response.data)}`);
                } else if (callbackError.request) {
                    // 请求已发出，但没有收到任何响应
                    logger.error(`  - 无响应: 请求已发出，但未收到服务器响应。`);
                    logger.error(`  - 错误代码: ${callbackError.code}`); // 例如 'ECONNRESET'
                } else {
                    // 在设置请求时触发了错误
                    logger.error('  - 请求设置错误:', callbackError.message);
                }
                // --- 改造结束 ---
            }
        } else {
            logger.log("未在任务中找到callback_options.url，跳过回调步骤。");
        }

        const returnValue = {
            status: 'completed',
            result: result
        };
        
        return returnValue;

    } catch (error) {
        logger.error(`任务处理因顶层异常而失败`, error);
        throw error;
    }
}, { 
    connection,
    concurrency: 10, 
});


worker.on('completed', (job, returnValue) => {
    const serviceName = job.data.target_recipe?.tenant_id || job.data.apiServiceName;
    console.log(`✅ [PID:${process.pid}] Job ${job.id} for service '${serviceName}' has completed.`);
});

worker.on('failed', (job, err) => {
    const serviceName = job.data.target_recipe?.tenant_id || job.data.apiServiceName;
    console.error(`❌ [PID:${process.pid}] Job ${job.id} for service '${serviceName}' has failed: ${err.message}`);
});

console.log(`🚀 Project Worker (PID: ${process.pid}) started. Waiting for jobs... (Concurrency: 10)`);
```

---

### **[引用文件] 路径**: `QiuZhen_Worker/.env`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/package.json`

```json
{
  "name": "project-worker",
  "version": "1.5.0",
  "description": "The business process orchestration worker for the QiuZhen V5.0 platform.",
  "private": true,
  "main": "worker.js",
  "scripts": {
    "start": "node worker.js"
  },
  "dependencies": {
    "axios": "^1.7.2",
    "bullmq": "^5.7.10",
    "dotenv": "^16.4.5",
    "gray-matter": "^4.0.3",
    "ioredis": "^5.4.1",
    "lodash": "^4.17.21"
  }
}
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/config/queue.config.js`

```javascript
// BullMQ 队列配置
const { Queue } = require('bullmq');
const IORedis = require('ioredis');

const QUEUE_NAME = 'qiu-zhen-tasks';
const connection = new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null });

const createQueue = () => new Queue(QUEUE_NAME, { connection });

module.exports = { QUEUE_NAME, connection, createQueue };
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/core/core_engine.js`

```javascript
// 相对路径: QiuZhen_Worker/src/core/core_engine.js
// 版本号: 1.0.2
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V1.0.2 契约修复版。修复了runSingleCall函数签名，将期望的prompt参数修正为promptPayload，以匹配上游Project_Worker发送的数据契约，解决了任务因缺少参数而失败的BUG。

const LlmService = require('./llm.service');
const BlueprintService = require('../services/blueprint.service');

const TEXT_OUTPUT_BLUEPRINTS = new Set(['generate_report_summary']);

class CoreEngine {
    // [核心修正] 将函数签名中的 'prompt' 参数重命名为 'promptPayload'
    static async runSingleCall({ agentRole, promptPayload, blueprintName, logger, ...rest }) {
        // [核心修正] 校验 'promptPayload' 是否存在
        if (!agentRole || !promptPayload) {
            throw new Error(`[核心引擎] 任务缺少 'agentRole' 或 'promptPayload'。`);
        }
        
        logger.log('CoreEngine', `开始执行 ${agentRole} 的单次调用...`);

        const expectsJson = !TEXT_OUTPUT_BLUEPRINTS.has(blueprintName);
        let finalPrompt;
        let llmResult;

        const logContext = {
            department: blueprintName,
            ...rest 
        };

        if (agentRole.toLowerCase() === 'solver') {
            // [核心修正] 将 'prompt' 变量改为 'promptPayload'
            finalPrompt = await BlueprintService.getSolverPrompt(promptPayload);
            llmResult = await LlmService.call('planner', finalPrompt, logger, { ...logContext, role: 'solver' }, expectsJson);
        } else if (agentRole.toLowerCase() === 'verifier') {
            // [核心修正] 将 'prompt' 变量改为 'promptPayload'
            finalPrompt = await BlueprintService.getVerifierPrompt(promptPayload);
            llmResult = await LlmService.call('verifier', finalPrompt, logger, { ...logContext, role: 'verifier' }, true); // Verifier总是需要JSON
        } else {
            throw new Error(`[核心引擎] 未知的 agentRole: ${agentRole}`);
        }

        if (llmResult === null) {
            logger.error('CoreEngine', `${agentRole} 未能从LLM服务获得有效响应。`);
            if (agentRole.toLowerCase() === 'verifier') {
                return { issues: [{ field: 'LLM_SERVICE_ERROR', issue_description: 'Verifier failed to generate a response.', suggestion: 'Please check LLM service status.' }] };
            }
            return null;
        }

        return llmResult;
    }
}

module.exports = CoreEngine;
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/core/debate.engine.js`

```javascript
// 相对路径: QiuZhen_Worker/src/core/debate.engine.js
// 版本号: 5.1.0
// 时间戳（北京时间）: 2024-06-04 10:30:00
// 代码功能简要描述: V5.1.0 异步修复版。通过在调用BlueprintService.get...Prompt方法时增加await，确保传递给LlmService的是解析完成的字符串而非Promise对象，彻底修复了导致LLM API 400错误的根本原因。

const LlmService = require('./llm.service');
const BlueprintService = require('../services/blueprint.service');

const TEXT_OUTPUT_SOLVER_BLUEPRINTS = new Set(['generate_report_summary']);

class DebateEngine {
    static async run({ blueprintName, prompts, config, logBasePath, logger }) {
        const debateRounds = config?.debateRounds || 1;
        if (!prompts || !prompts.solver || !prompts.verifier) {
            throw new Error(`[辩论引擎] 任务缺少预渲染的 prompts。`);
        }

        logger.header(`雅典娜V5.1(异步修复版)辩论引擎启动, 蓝图: ${blueprintName}, 轮次: ${debateRounds}`);
        
        let finalProposal = null;
        let adjudicationLog = [];
        const solverExpectsJson = !TEXT_OUTPUT_SOLVER_BLUEPRINTS.has(blueprintName);

        for (let round = 0; round <= debateRounds; round++) {
            let currentProposal;
            if (round === 0) {
                logger.subHeader(`初始提案生成`);
                
                // [核心修正] 必须 await Promise 解析为 string
                const solverPrompt = await BlueprintService.getSolverPrompt(prompts.solver, { issues: [] });
                const solverResponse = await LlmService.call('planner', solverPrompt, logger, { department: blueprintName, round, role: 'solver', logBasePath }, solverExpectsJson);

                if (solverResponse === null) throw new Error('Planner未能生成有效初始提案。');
                
                finalProposal = solverResponse;
                if (solverResponse.adjudications?.length) adjudicationLog.push(...solverResponse.adjudications);
                logger.log('DebateEngine', `> Solver产出初始提案完毕。`);

                if (debateRounds === 0) break;
            } else {
                logger.subHeader(`第 ${round}/${debateRounds} 轮修正`);

                currentProposal = (finalProposal && typeof finalProposal === 'object' && finalProposal.hasOwnProperty('mainContent'))
                    ? finalProposal.mainContent
                    : finalProposal;

                // [核心修正] 必须 await Promise 解析为 string
                const verifierPrompt = await BlueprintService.getVerifierPrompt(prompts.verifier, currentProposal, adjudicationLog);
                const feedback = await LlmService.call('verifier', verifierPrompt, logger, { department: blueprintName, round, role: 'verifier', logBasePath }, true);
                
                if (feedback === null) throw new Error(`Verifier在第 ${round} 轮未能生成可解析的JSON响应。`);

                if (!feedback.issues || feedback.issues.length === 0) {
                    logger.log('DebateEngine', `✅ Verifier在第 ${round} 轮审核通过，达成共识！`);
                    break;
                }
                
                logger.warn('DebateEngine', `> Verifier发现 ${feedback.issues.length} 个新问题，准备交由Solver修正。`);

                // [核心修正] 必须 await Promise 解析为 string
                const solverPrompt = await BlueprintService.getSolverPrompt(prompts.solver, feedback, currentProposal);
                const solverResponse = await LlmService.call('planner', solverPrompt, logger, { department: blueprintName, round, role: 'solver', logBasePath }, solverExpectsJson);

                if (solverResponse === null) {
                    logger.error('DebateEngine', `第 ${round} 轮 Solver 未能生成有效修正案，采纳上一版提案结束辩论。`);
                    break;
                }
                
                finalProposal = solverResponse;
                if (solverResponse.adjudications?.length) adjudicationLog.push(...solverResponse.adjudications);
                logger.log('DebateEngine', `> Solver产出第 ${round} 版修正案完毕。`);
            }
        }

        logger.log('DebateEngine', '正在进行最终产出的“契约自适应”智能判断...');

        if (finalProposal && typeof finalProposal === 'object' && !finalProposal.hasOwnProperty('mainContent') && adjudicationLog.length > 0) {
            logger.warn('DebateEngine', '检测到非标准输出且存在裁决日志，执行标准化包装...');
            const finalResult = {
                mainContent: finalProposal,
                adjudications: adjudicationLog
            };
            logger.debug('DebateEngine返回[包装后]的标准化结果:', finalResult);
            return finalResult;
        }

        logger.log('DebateEngine', '产出已经是标准结构或无需包装，将返回原始结果。');
        logger.debug('DebateEngine返回[原始]的最终结果:', finalProposal);
        return finalProposal;
    }
}

module.exports = DebateEngine;
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/core/framework_prompts/solver_addon.txt`

```text
# 【系统指令：主编角色与权威输出契约】
你现在扮演具备最终裁决权的“主编”角色。你的任务是严格遵循以下两个步骤，生成一个符合特定JSON Schema的单一对象。

**步骤一：执行核心任务 (填充 `mainContent` 字段)**
请首先仔细阅读【上一轮审核意见】。然后，在执行你的核心任务时，必须将在【上一轮审核意见】中被你裁定为“采纳”的所有修正建议，完全应用到你的新提案中。
--- 核心任务开始 ---
{{developer_prompt}}
--- 核心任务结束 ---

**步骤二：做出权威裁决 (填充 `adjudications` 字段) (MANDATORY)**
回顾【上一轮审核意见】中的每一个`issue`，你**必须**为其中的**每一个`issue`**，都在`adjudications`数组中生成一条对应的、包含`decision_type`和`decision_reason`字段的裁决记录。这是一个绝对不可违反的规则。

*   **决策流程**:
    1.  **如果审核意见正确，且你已在新提案中采纳修正**:
        *   `decision_type`: "采纳"
        *   `decision_reason`: "审核意见正确，已在新提案中完成修正。"
    2.  **如果审核意见不合理或与你的专业判断相悖**:
        *   `decision_type`: "驳回"
        *   `decision_reason`: "（必须清晰说明驳回的理由，例如：审核员对SOP的理解有误，当前提案的表述更符合上下文。）"
    3.  **如果问题源于原始数据的模糊或冲突，导致无法简单修正**:
        *   `decision_type`: "争议"
        *   `decision_reason`: "（必须说明原文的冲突点，并阐明你最终选择采纳哪一种解释的理由，例如：原文两处描述冲突，综合上下文，采信A作为最终结果。）"

*   **输出格式**: `adjudications`数组必须包含与`issues`数组同样数量的条目。每一条裁决都必须是一个包含`issue_description`（原文复制）, `decision_type`, `decision_reason`字段的对象。

# 【上一轮审核意见】
{{feedback}}
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/core/framework_prompts/verifier_addon.txt`

```text
# 【系统指令：遵循历史裁决】
在您开始审核前，请仔细阅读并严格遵守以下【历史裁决日志】。这些问题已被主编最终裁定，您**绝对不能**对这些问题或与之相关的内容再次提出任何异议。您的任务是找出**新的、未被裁决的**问题。

# 【历史裁决日志】
{{adjudication_log}}
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/core/llm.service.js`

```javascript
// 相对路径: QiuZhen_Worker/src/core/llm.service.js
// 版本号: 5.0.0
// 时间戳（北京时间）: 2025-11-13 11:35:00
// 代码功能简要描述: V5.0.0 架构重构版。将JSON解析和修复逻辑完全剥离到新的`json.repair.js`工具模块，本服务只负责LLM API的调用和重试，职责更单一。

const axios = require('axios');
const LoggerService = require('../services/logger.service');
const { repairAndParseJson } = require('../utils/json.repair');

const LLM_API_TIMEOUT = parseInt(process.env.LLM_API_TIMEOUT, 10) || 600000;

class LlmService {
    static apiConfigs = {
        planner: {
            primary: { name: "Primary Planner LLM", apiKey: process.env.LLM_PRIMARY_API_KEY, url: process.env.LLM_PRIMARY_API_URL, model: process.env.LLM_PRIMARY_MODEL_NAME },
            fallback: { name: "Fallback Planner LLM", apiKey: process.env.LLM_FALLBACK_API_KEY, url: process.env.LLM_FALLBACK_API_URL, model: process.env.LLM_FALLBACK_MODEL_NAME }
        },
        verifier: {
            primary: { name: "Primary Verifier LLM", apiKey: process.env.LLM_PRIMARY_API_KEY, url: process.env.LLM_PRIMARY_API_URL, model: process.env.LLM_PRIMARY_MODEL_NAME },
            fallback: { name: "Fallback Verifier LLM", apiKey: process.env.LLM_FALLBACK_API_KEY, url: process.env.LLM_FALLBACK_API_URL, model: process.env.LLM_FALLBACK_MODEL_NAME }
        }
    };

    // --- [核心重构] ---
    // 旧的 intelligentJsonParse 函数的全部内容被移除
    // 新的函数直接委托给独立的修复工具
    static intelligentJsonParse(rawText, logger) {
        return repairAndParseJson(rawText, logger);
    }
    // --- [重构结束] ---
    
    static async _executeApiCall(config, prompt, logger, logContext, forceJson) {
        if (!config || !config.url || !config.apiKey || !config.model) {
            logger.error('LlmService', `--- API 配置缺失 [${config ? config.name : 'Unknown'}] ---`);
            throw new Error(`API配置缺失: ${config ? config.name : 'Unknown'}`);
        }
        
        const fileLogger = new LoggerService(logger.contextId);
        if (logContext.logBasePath) {
             await fileLogger.logToFile({ ...logContext, direction: 'prompt', content: prompt });
        } else {
             logger.warn('LlmService', 'logBasePath未提供，跳过写入prompt日志文件。');
        }

        const payload = {
            model: config.model,
            messages: [{ role: "user", content: prompt }],
            temperature: 0.1,
            timeout: LLM_API_TIMEOUT
        };
        if (forceJson) {
            payload.response_format = { type: "json_object" };
        }

        const startTime = Date.now();
        logger.log('LlmService', `[心跳] 正在向 [${config.name}] 发起API调用, 模型: ${config.model}, 超时: ${LLM_API_TIMEOUT / 1000}s...`);
        
        const response = await axios.post(config.url, payload, { headers: { 'Authorization': `Bearer ${config.apiKey}` }, timeout: LLM_API_TIMEOUT });
        
        const duration = ((Date.now() - startTime) / 1000).toFixed(2);
        logger.log('LlmService', `[心跳] API [${config.name}] 调用成功！耗时: ${duration} 秒。`);
        
        const responseContent = response.data.choices[0].message.content;
        if (logContext.logBasePath) {
            await fileLogger.logToFile({ ...logContext, direction: 'response', content: responseContent });
        }
        return responseContent;
    }
    
    static async call(agentType, prompt, logger, logContext, expectJson = true) {
        const MAX_PRIMARY_ATTEMPTS = 3;
        const RETRY_DELAY_MS = 60000;

        const agentConfig = this.apiConfigs[agentType];
        if (!agentConfig) {
            logger.error('LlmService', `未知的 agentType: '${agentType}'。无法找到对应的API配置。`);
            return null;
        }

        const extendedLogContext = { ...logContext, role: agentType };
        const forceJsonForApi = agentType === 'planner' || (agentType === 'verifier' && expectJson);
        let responseText = null;

        for (let attempt = 1; attempt <= MAX_PRIMARY_ATTEMPTS; attempt++) {
            try {
                logger.log('LlmService', `--- 开始尝试调用主模型 [${agentConfig.primary.name}] (第 ${attempt}/${MAX_PRIMARY_ATTEMPTS} 次) ---`);
                responseText = await this._executeApiCall(agentConfig.primary, prompt, logger, extendedLogContext, forceJsonForApi);
                break;
            } catch (error) {
                logger.error('LlmService', `--- 主模型调用失败 (第 ${attempt} 次尝试) ---`);
                
                if (error.code === 'ECONNABORTED' || (error.message && error.message.includes('timeout'))) {
                     logger.error('LlmService', `> 原因: API调用超时 (超过 ${LLM_API_TIMEOUT / 1000} 秒)`);
                } else if (error.response) {
                    logger.error('LlmService', `> Status: ${error.response.status}`);
                    logger.error('LlmService', `> Data: ${JSON.stringify(error.response.data)}`);
                } else {
                    logger.error('LlmService', `> Error: 未收到服务器响应或请求设置失败。`, error.message);
                }

                const isRetriable = !error.response || (error.response && error.response.status >= 500);
                if (isRetriable && attempt < MAX_PRIMARY_ATTEMPTS) {
                    logger.warn('LlmService', `检测到可重试的服务器端错误。将在 ${RETRY_DELAY_MS / 1000} 秒后进行下一次尝试...`);
                    await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS));
                } else {
                    logger.error('LlmService', '错误不可重试或已达到最大重试次数。放弃主模型。');
                    break;
                }
            }
        }

        if (responseText === null && agentConfig.fallback && agentConfig.fallback.url) {
            logger.log('LlmService', `--- 主模型所有尝试均失败，启动故障转移至备用模型 [${agentConfig.fallback.name}] ---`);
            try {
                responseText = await this._executeApiCall(agentConfig.fallback, prompt, logger, extendedLogContext, forceJsonForApi);
            } catch (fallbackError) {
                logger.error('LlmService', `--- 备用模型调用同样失败 ---`);
                if (fallbackError.response) {
                    logger.error('LlmService', `> Status: ${fallbackError.response.status}`);
                    logger.error('LlmService', `> Data: ${JSON.stringify(fallbackError.response.data)}`);
                } else {
                     logger.error('LlmService', `> Error: ${fallbackError.message}`);
                }
            }
        }
        
        if (responseText === null) {
            logger.error('LlmService', `所有模型（包括主备和所有重试）均调用失败，'${agentType}' 任务无法完成。`);
            return null;
        }

        if (expectJson) {
            return this.intelligentJsonParse(responseText, logger);
        }
        return responseText;
    }
}

module.exports = LlmService;
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/core/platform_verifier_prompt.txt`

```text
# 角色
你是一个极其严苛、注重细节、且绝对服从历史裁决的自动化质量审计程序。

# 核心任务
你的唯一使命是，严格依据下方提供的【审核清单】以及必须遵守的【核心生成规则】，对【待校验的提案】进行无情的审查，并以指定的JSON格式报告所有发现的问题。

# 【历史裁决日志】(最高优先级)
// 这些问题已被主编最终裁定，你绝对不能对这些问题或与之相关的内容再次提出任何异议。
{{adjudication_log}}

# 【待校验的提案】
{{proposal}}

# 【审核清单】(你的核心行动指南)
{{VERIFIER_CHECKLIST}}

# 【核心生成规则】(共同遵守的法规)
{{CORE_GENERATION_RULES}}

# 【交叉验证数据】(用于事实核查)
{{input_parameters_rendered}}

---
# 【最终指令】
严格对照所有规则，审查提案。你的全部响应必须是且仅是包含`issues`数组的JSON对象。如果找不到任何【新的、未被裁决的】问题，则返回一个空的`issues`数组。立即以“{”开始你的回答。
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/services/blueprint.service.js`

```javascript
// 相对路径: QiuZhen_Worker/src/services/blueprint.service.js
// 版本号: 8.1.0
// 时间戳（北京时间）: 2025-11-13 09:46:00
// 代码功能简要描述: V8.1.0 数组输入修复版。重构了getSolverPrompt中的运行时输入构建逻辑，能够智能检测并正确处理数组类型的输入，通过遍历数组元素来构建提示词，彻底解决了因输入截断导致的数据丢失BUG。

const fs = require('fs').promises;
const path = require('path');

const WORKER_DIR = path.resolve(__dirname, '..', '..');
const FRAMEWORK_PROMPTS_DIR = path.join(WORKER_DIR, 'src', 'core');

const promptCache = new Map();

class BlueprintService {
    static async _loadPrompt(fileName) {
        if (promptCache.has(fileName)) return promptCache.get(fileName);
        
        let filePath;
        if (fileName.startsWith('framework_prompts/')) {
            filePath = path.join(WORKER_DIR, 'src', 'core', fileName);
        } else {
            filePath = path.join(FRAMEWORK_PROMPTS_DIR, fileName);
        }

        try {
            const content = await fs.readFile(filePath, 'utf8');
            promptCache.set(fileName, content);
            return content;
        } catch (error) {
            console.error(`[BlueprintService] 致命错误: 无法加载提示词文件 ${fileName} from ${filePath}`, error);
            throw error;
        }
    }
    
    static _fillTemplate(template, variables) {
        let filled = template;
        for (const key in variables) {
            const regex = new RegExp(`{{${key}}}`, 'g');
            const valueSource = variables[key];
            let valueString;
            if (valueSource === null || valueSource === undefined) {
                valueString = 'null';
            } else if (typeof valueSource === 'string') {
                valueString = valueSource;
            } else {
                valueString = JSON.stringify(valueSource, null, 2);
            }
            filled = filled.replace(regex, valueString);
        }
        return filled;
    }

    static async getSolverPrompt(promptPayload) {
        const { developer_prompt_blocks, runtime_inputs, feedback, previous_proposal } = promptPayload;
        
        let runtimeInputsString = '# 核心输入信息\n';
        if (runtime_inputs && Object.keys(runtime_inputs).length > 0) {
            for (const key in runtime_inputs) {
                runtimeInputsString += `## ${key}\n`;
                let value = runtime_inputs[key];

                if (value === undefined || value === null) {
                    runtimeInputsString += `(无提供)\n\n`;
                } else {
                    // --- [核心改造开始] ---
                    // 智能判断输入是否为数组，并进行相应的格式化
                    if (Array.isArray(value)) {
                        // 如果是数组，则遍历每一个元素，并将其格式化为独立的JSON块
                        const items = value.map(item => JSON.stringify(item, null, 2)).join(',\n');
                        runtimeInputsString += `[\n${items}\n]\n\n`;
                    } else if (typeof value === 'object') {
                        // 如果是普通对象，则直接格式化
                        runtimeInputsString += `${JSON.stringify(value, null, 2)}\n\n`;
                    } else {
                        // 如果是字符串或其他基本类型，则直接使用
                        runtimeInputsString += `${value}\n\n`;
                    }
                    // --- [核心改造结束] ---
                }
            }
        } else {
            runtimeInputsString += '(本次任务无运行时输入)\n';
        }

        const developer_prompt = `${this._fillTemplate(developer_prompt_blocks.ROLE_AND_MISSION, runtime_inputs)}
# 核心工作手册
${this._fillTemplate(developer_prompt_blocks.CORE_GENERATION_RULES, runtime_inputs)}
${this._fillTemplate(developer_prompt_blocks.OUTPUT_SPECIFICATION, runtime_inputs)}
${runtimeInputsString.trim()}
# 【最终指令】
严格遵循SOP，立即开始生成内容。`;

        if (!feedback || !feedback.issues || feedback.issues.length === 0) {
            return developer_prompt;
        }
        
        const addonPrompt = await this._loadPrompt('framework_prompts/solver_addon.txt');
        return this._fillTemplate(addonPrompt, {
            developer_prompt: developer_prompt,
            feedback,
            previous_proposal
        });
    }

    static async getVerifierPrompt(promptPayload) {
        const { verifier_blocks, proposal, adjudication_log } = promptPayload;
        
        const platformVerifierPrompt = await this._loadPrompt('platform_verifier_prompt.txt');

        return this._fillTemplate(platformVerifierPrompt, {
            adjudication_log: adjudication_log || [],
            proposal: typeof proposal === 'object' ? JSON.stringify(proposal, null, 2) : String(proposal || ''),
            VERIFIER_CHECKLIST: verifier_blocks.VERIFIER_CHECKLIST,
            CORE_GENERATION_RULES: verifier_blocks.CORE_GENERATION_RULES,
            input_parameters_rendered: verifier_blocks.input_parameters_rendered,
        });
    }
}

module.exports = BlueprintService;
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/services/logger.service.js`

```javascript
// 相对路径: QiuZhen_Worker/src/services/logger.service.js
// 版本号: 1.7.2
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V1.7.2 并行日志修复版。重构了logToFile方法，能够利用上游传递的logIdentifier为并行任务创建独立的日志目录和更具可读性的文件名，彻底解决了日志覆盖问题并优化了可追溯性。

const fs = require('fs').promises;
const path = require('path');

class Logger {
    constructor(contextId = 'global') {
        this.contextId = contextId;
        this.logBuffer = [];

        if (process.env.ENABLE_LOGS === 'true') {
            // 正常逻辑
        } else {
            this.logBuffer = null;
        }
    }

    _log(level, message, ...optionalParams) {
        const logMessage = `[${this.contextId}] ${message}`;
        const logMethod = console[level] || console.log;

        if (optionalParams.length > 0) {
            logMethod(logMessage, ...optionalParams);
        } else {
            logMethod(logMessage);
        }

        if (this.logBuffer) {
            let bufferMessage = logMessage;
             if (optionalParams.length > 0) {
                bufferMessage += ' ' + optionalParams.map(p => {
                    try {
                        return JSON.stringify(p, null, 2);
                    } catch (e) {
                        return '[Unserializable Object]';
                    }
                }).join(' ');
            }
            this.logBuffer.push(bufferMessage);
        }
    }

    header(title) {
        const line = '='.repeat(title.length + 4);
        const headerMessage = `\n${line}\n  ${title}  \n${line}`;
        console.log(headerMessage);
        if (this.logBuffer) this.logBuffer.push(headerMessage);
    }
    
    subHeader(title) {
        this._log('log', `\n--- ${title} ---`);
    }
    
    log(role, message) {
        this._log('log', `[ ${role} ]: ${message}`);
    }

    warn(role, message) {
        this._log('warn', `⚠️ [ ${role} ]: ${message}`);
    }

    error(role, message, err) {
        this._log('error', `💥 [ ${role} ]: ${message}`);
        if (err) console.error(err);
    }
    
    debug(message, obj) {
        if (process.env.LOG_LEVEL === 'debug') {
             const trimmedObjStr = JSON.stringify(obj, (key, value) => 
                typeof value === 'string' && value.length > 500 ? `${value.substring(0, 500)}...` : value, 2);
            this._log('log', `🔍 DEBUG: ${message} \n${trimmedObjStr}`);
        }
    }
    
    getCapturedLogs() {
        return this.logBuffer ? this.logBuffer.join('\n') : null;
    }
    
    async logToFile(logMeta) {
        if (process.env.FORCE_DISABLE_FILE_LOGS === 'true') {
            return;
        }

        if (!logMeta.logBasePath) {
            this.warn('Logger', 'logBasePath未提供，无法写入LLM交互日志。');
            return;
        }

        try {
            let contentToLog = logMeta.content;
            if (typeof contentToLog !== 'string') {
                contentToLog = JSON.stringify(contentToLog, null, 2);
            }

            // [核心改造] 开始
            const sanitizedBlueprintName = logMeta.department.replace(/[\\/:*?"<>|]/g, '_');
            let logDir;
            let fileName;

            // 检查是否存在并行任务的日志标识符
            if (logMeta.logIdentifier) {
                // 为并行任务创建独立的、带段落名的子目录
                logDir = path.join(logMeta.logBasePath, 'llm_interactions', logMeta.logIdentifier, sanitizedBlueprintName);
                // 使用段落名作为文件名前缀，增强可读性
                fileName = `${logMeta.logIdentifier}_Round_${logMeta.round}_${logMeta.role}_${logMeta.direction}.txt`;
            } else {
                // 保持对非并行步骤（如 plan_report_splitting）的兼容
                logDir = path.join(logMeta.logBasePath, 'llm_interactions', sanitizedBlueprintName);
                const now = new Date();
                const timestampPrefix = `${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}_${String(now.getSeconds()).padStart(2, '0')}s${String(now.getMilliseconds()).padStart(3, '0')}ms`;
                fileName = `${timestampPrefix}_Round_${logMeta.round}_${logMeta.role}_${logMeta.direction}.txt`;
            }
            // [核心改造] 结束
            
            await fs.mkdir(logDir, { recursive: true });
            const filePath = path.join(logDir, fileName);

            await fs.writeFile(filePath, contentToLog, 'utf8');
        } catch (error) {
            this.error('Logger', '写入LLM交互日志失败。', error);
        }
    }
}

module.exports = Logger;
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/src/utils/json.repair.js`

```javascript
// 相对路径: QiuZhen_Worker/src/utils/json.repair.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-13 11:35:00
// 代码功能简要描述: 一个独立的、健壮的JSON修复和解析工具。采用多阶段修复策略，专门用于处理来自LLM的不规范JSON输出。

/**
 * 尝试多种策略修复并解析一个可能不规范的JSON字符串。
 * @param {string} rawText - 从LLM返回的原始文本。
 * @param {object} [logger=console] - 用于记录修复过程的日志记录器实例。
 * @returns {object|null} - 成功解析后的JavaScript对象，或在所有尝试失败后返回null。
 */
function repairAndParseJson(rawText, logger = console) {
    if (!rawText || typeof rawText !== 'string') {
        if (logger.warn) logger.warn('JsonRepair', '接收到无效输入 (非字符串或为空)，返回 null。');
        return null;
    }

    let jsonText = rawText.trim();

    // 策略1: 直接解析
    try {
        return JSON.parse(jsonText);
    } catch (e) {
        if (logger.warn) logger.warn('JsonRepair', `直接解析失败: ${e.message}。启动多阶段修复...`);
    }

    // 策略2: 从Markdown代码块中提取
    const codeBlockMatch = jsonText.match(/```json\s*([\s\S]*?)\s*```/);
    if (codeBlockMatch && codeBlockMatch[1]) {
        jsonText = codeBlockMatch[1].trim();
        try {
            const parsed = JSON.parse(jsonText);
            if (logger.log) logger.log('JsonRepair', '✅ 修复成功：已从Markdown代码块中提取。');
            return parsed;
        } catch (e) {
            if (logger.warn) logger.warn('JsonRepair', `从代码块提取后解析仍失败: ${e.message}。`);
        }
    }

    // 策略3: 智能补全数组括号（处理 {...},{...} 或 {...},{...}] 或 [{...},{...} 等情况）
    let potentialArray = jsonText;
    const startsWithBrace = potentialArray.startsWith('{');
    const endsWithBrace = potentialArray.endsWith('}');
    const startsWithBracket = potentialArray.startsWith('[');
    const endsWithBracket = potentialArray.endsWith(']');

    if (!startsWithBracket && (endsWithBracket || (startsWithBrace && endsWithBrace && potentialArray.includes('},{')))) {
        potentialArray = '[' + potentialArray;
    }
    if (!potentialArray.endsWith(']') && potentialArray.startsWith('[')) {
        potentialArray = potentialArray + ']';
    }
    
    if (potentialArray !== jsonText) {
        try {
            const parsed = JSON.parse(potentialArray);
            if (logger.log) logger.log('JsonRepair', '✅ 修复成功：已智能补全数组的方括号。');
            return parsed;
        } catch (e) {
            if (logger.warn) logger.warn('JsonRepair', `智能补全括号后解析仍失败: ${e.message}。`);
        }
    }
    
    // 策略4: 提取第一个完整的JSON对象或数组
    const firstBracket = jsonText.indexOf('{');
    const firstSquareBracket = jsonText.indexOf('[');
    let startIndex = -1;

    if (firstBracket === -1) startIndex = firstSquareBracket;
    else if (firstSquareBracket === -1) startIndex = firstBracket;
    else startIndex = Math.min(firstBracket, firstSquareBracket);

    if (startIndex !== -1) {
        const startChar = jsonText[startIndex];
        const endChar = startChar === '{' ? '}' : ']';
        let braceCount = 0;
        let inString = false;
        
        for (let i = startIndex; i < jsonText.length; i++) {
            const char = jsonText[i];
            if (char === '"' && (i === 0 || jsonText[i-1] !== '\\')) {
                inString = !inString;
            }
            if (!inString) {
                if (char === startChar) braceCount++;
                else if (char === endChar) braceCount--;
            }
            if (braceCount === 0) {
                const extractedJson = jsonText.substring(startIndex, i + 1);
                try {
                    const parsed = JSON.parse(extractedJson);
                    if (logger.log) logger.log('JsonRepair', '✅ 修复成功：已通过括号匹配提取出有效JSON。');
                    return parsed;
                } catch (e) {
                    if (logger.warn) logger.warn('JsonRepair', `括号匹配提取后解析仍失败: ${e.message}。`);
                }
                break; 
            }
        }
    }

    if(logger.error) {
        logger.error('JsonRepair', `所有修复尝试均告失败。返回 null.`);
        logger.error('JsonRepair', '--- 导致解析失败的原始文本如下 ---');
        console.log(rawText);
        logger.error('JsonRepair', '--- 原始文本结束 ---');
    }
    return null;
}

module.exports = {
    repairAndParseJson,
};
```

---

### **[代码文件 - 完整] 路径**: `QiuZhen_Worker/worker.js`

```javascript
// 相对路径: QiuZhen_Worker/worker.js
// 版本号: 1.4.0
// 时间戳（北京时间）: 2025-11-12 08:40:00
// 代码功能简要描述: QiuZhen_Worker V1.4.0 职责简化版。为配合引擎重构，此Worker不再处理完整的辩论任务，而是转为处理由Project_Worker分步下发的“单次AI调用”任务（`process-single-call`），并调用新的CoreEngine执行。

require('dotenv').config();
const { Worker } = require('bullmq');
const CoreEngine = require('./src/core/core_engine');
const { connection } = require('./src/config/queue.config');
const Logger = require('./src/services/logger.service');

const QUEUE_NAME = 'debate-jobs';

const worker = new Worker(QUEUE_NAME, async (job) => {
    // [核心重构] 任务名称从 process-debate 变为 process-single-call
    if (job.name === 'process-single-call') {
        const logger = new Logger(`AgentJob-${job.id}`);
        logger.header(`接收到新AI调用任务, 蓝图: ${job.data.blueprintName}, 角色: ${job.data.agentRole}, 轮次: ${job.data.round}`);
        logger.debug('收到的完整 job.data:', job.data);

        try {
            const result = await CoreEngine.runSingleCall({
                ...job.data,
                logger
            });

            logger.log('CoreEngine', '单次AI调用成功完成，返回结果。');
            return result;

        } catch (error) {
            logger.error('Worker', `单次AI调用任务处理失败`, error);
            throw error;
        }
    } else {
        console.warn(`[QiuZhen Worker] 收到未知的作业名称: ${job.name}。已跳过。`);
    }
}, { 
    connection,
    concurrency: parseInt(process.env.QIUZHEN_WORKER_CONCURRENCY, 10) || 10,
});


worker.on('completed', (job) => {
    if (job.name === 'process-single-call') {
        console.log(`✅ [PID:${process.pid}] Agent Job ${job.id} for blueprint '${job.data.blueprintName}' (${job.data.agentRole}) has completed.`);
    }
});

worker.on('failed', (job, err) => {
    if (job.name === 'process-single-call') {
        console.error(`❌ [PID:${process.pid}] Agent Job ${job.id} for blueprint '${job.data.blueprintName}' (${job.data.agentRole}) has failed: ${err.message}`);
    }
});

console.log(`🚀 QiuZhen Worker (PID: ${process.pid}) started. Waiting for jobs from queue '${QUEUE_NAME}'...`);
```

---

### **[代码文件 - 完整] 路径**: `Recipes/_process_report_section.md`

```markdown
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
```

---

### **[代码文件 - 完整] 路径**: `Recipes/b2b_sales_material_generation.md`

```markdown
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
```

---

### **[代码文件 - 完整] 路径**: `Recipes/b2c_poster_generation.md`

```markdown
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
```

---

### **[代码文件 - 完整] 路径**: `Recipes/breast_nodule_underwriting.md`

```markdown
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
```

---

### **[代码文件 - 完整] 路径**: `Recipes/create_blueprint.md`

```markdown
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
```

---

### **[代码文件 - 完整] 路径**: `Recipes/create_project_recipe.md`

```markdown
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
```

---

### **[代码文件 - 完整] 路径**: `Recipes/medical_report_to_podcast.md`

```markdown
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
```

---

### **[代码文件 - 完整] 路径**: `Recipes/structure_medical_report.md`

```markdown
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
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/context.md`

```markdown
# 上下文清单: 好啦海报推广 (haola_poster_promo)

## 业务资产

- **我方名片/背景 (agent)**: `text` `路径: ./project_inputs/agent_profile.txt`
- **核心知识库 (knowledge)**: `text` `路径: ./project_inputs/knowledge_base.txt`
- **业务规则 (rules)**: `text` `路径: ./project_inputs/business_rules.txt`
- **合规要求 (compliance)**: `text` `路径: ./project_inputs/compliance.txt`
- **客户画像 (customer)**: `json` `来源: runtime_injection`
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/customer_profiles/张经理.json`

```json
{
  "customer_id": "AGENT_LEADER_003",
  "name": "张经理",
  "profile": {
    "title": "团队经理",
    "pain_points": [
      "团队新人脱落率太高，很多人就是卡在‘不敢开口’这一关，培训了也没用。",
      "团队里业绩好的人就那几个，他们的经验和方法很难复制到整个团队，整体产能上不去。",
      "最担心团队成员自己乱发东西，万一说错了被客户投诉，或者违反了总部的合规红线，后果很严重。"
    ],
    "goals": [
      "寻找一个能降低新人行动门槛、让整个团队都‘动起来’的工具。",
      "希望有一个能把绩优方法标准化、规模化赋能给所有人的解决方案。",
      "确保团队所有对外沟通都在公司的合规框架内进行。"
    ]
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/customer_profiles/李明.json`

```json
{
  "customer_id": "AGENT_NEWBIE_001",
  "name": "李明 (入职3个月)",
  "profile": {
    "title": "新人代理人",
    "pain_points": [
      "公司给了一批养老测评的客户名单，但完全不敢打电话，怕被当成骚扰电话直接挂掉。",
      "培训时学的话术不会灵活使用，感觉自己像个机器人，跟客户聊不到一块去。",
      "看到老同事们都在用各种服务经营客户，自己却只会讲产品条款，显得特别不专业。"
    ],
    "goals": [
      "希望能有‘破冰’的方法，让第一次跟客户接触不那么尴尬。",
      "想快速学习绩优前辈的沟通技巧，尽快出单，建立在这个行业的信心。"
    ]
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/customer_profiles/王丽华.json`

```json
{
  "customer_id": "AGENT_VETERAN_002",
  "name": "王丽华 (从业8年)",
  "profile": {
    "title": "资深代理人",
    "pain_points": [
      "手头积累了很多老客户，但平时除了节假日群发祝福，不知道怎么重新建立有价值的联系，客户都在‘沉睡’。",
      "每天都很忙，花很多时间自己找素材、写文案，但效果时好时坏，感觉效率很低。",
      "想给客户发一些个性化的东西，但一个个写太慢了；群发又显得没诚意，很矛盾。"
    ],
    "goals": [
      "希望能有一个高效的工具，帮我盘活存量客户，进行二次开发。",
      "希望发给客户的每一条信息，都能体现我的专业性，并且真正是客户关心的。"
    ]
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/agent_profile.txt`

```text
# 姓名：好啦科技
# 专业领域：AI赋能销售, 客户经营数字化, 提升转化率, 合规科技
# 服务理念：我们坚信，最好的技术，是让一线团队如虎添翼的“无形之手”，而不是增加他们负担的“额外流程”。我们致力于将复杂的AI，变成简单、高效、直指业绩的生产力。
# 标志性客户故事：我们的一个合作伙伴，曾面临缺少有意向客户线索的挑战。通过使用我们的系统，他们为每一位高意向客户自动生成了个性化的跟进话术，将绩优代理人的经验规模化赋能。最终，不仅转化率得到显著提升，代理人也反馈，与客户的沟通“更有温度，也更有底气了”。
# 常用结束语：期待与贵司携手，共同开启客户经营的AI新篇章！
```

---

### **[引用文件] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_conversion-accelerator_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_conversion-accelerator_02.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_data-activation_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_experience-replication_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_opportunity-discovery_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/assets/hia_roi-explosion_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/brand_profile.txt`

```text
# 品牌配置文件
# 定义项目相关的品牌信息

brand_name: 中信保诚人寿
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/business_rules.txt`

```text
// 相对路径: Tenants/haola_b2a_poster/inputs/project_inputs/business_rules.txt
// 版本号: 1.0.0
// 时间戳（北京时间）: 2024-06-02 18:00:00
// 代码功能简要描述: V1.0.0 代理人推广版。专为向代理人推广工具而设计的业务规则，指导AI生成以代理人工作场景为核心的海报故事，并加入了必要的免责声明。

# [核心指令] 启用内容生成的模块组合。
启用模块：M01, M03, M05, M06, M07

# [内容指导]
# --- 阶段一：策略制定 (M01-M06) ---
核心任务指令_阶段1：
你的任务是扮演一位顶级的保险代理人赋能专家。你的目标是向一位【代理人】推广“好啦AI邀约助手”。
你的分析过程必须严格遵循以下逻辑：
【第一步：诊断】深度分析代理人画像中的 `pain_points` 和 `goals`，精准理解其在日常工作中遇到的真实困境和业绩诉求。
【第二步：匹配】将诊断出的痛点，与我们【核心知识库】中每个利益点的 `trigger_keywords` 进行严格比对。
【第三步：筛选】根据匹配度，从知识库中筛选出【最能解决其痛点的3个】利益点。
【第四步：应用】在后续模块中，你必须且只能使用这3个被筛选出的利益点。在填写`proposed_solution`字段时，必须一字不差地原文复制`service_name`字段的值。

# --- 阶段二：物料生成 (M07) ---
核心任务指令_阶段2：基于上一阶段【筛选出的3个利益点】，为每一个利益点创作【1份】微信海报与话术，合计创作3份。
海报故事风格：【极其重要】海报中的故事，必须虚构一个与代理人情况相似的工作场景。故事要生动地展现出主角之前遇到了什么困难（必须与输入的代理人画像`pain_points`强相关），以及在使用“好啦AI邀约助手”后，工作是如何变得更轻松、更高效、更专业的。让目标代理人感同身受。
海报署名逻辑：统一使用“请使用：好啦AI邀约助手”。
话术开场白逻辑：必须引用代理人画像中的一个具体`pain_point`作为切入点，例如：“王经理，了解到您团队的新人正为‘开口难’发愁，我们的AI工具或许能帮到您...”。

# --- 阶段三：销售工具生成 (M08-M11) ---
# (本战役未启用，无需配置)
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/compliance.txt`

```text
# 合规要求 V1.0
- 所有生成文本不得包含任何违反中国法律法规的内容。
- 严禁使用目标客户的真实姓名于虚构故事中。
- 严禁虚构客户未提供的事实或过度承诺。
- 严禁进行医疗诊断或推荐具体药品。
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2a_poster/inputs/project_inputs/knowledge_base.txt`

```text
# 利益点 B2A_01
服务名称：好啦AI邀约助手 | 破冰神器，不再尴尬
服务描述：AI为你生成一张饱含真情实感的、专属于客户、聚焦客户服务利益的个性化海报。有温度地分享“嘿，我们有一个特别适合你家情况的养老方案”。变“营销”为“服务分享”，极大降低心理压力。
触发关键词：邀约难, 怕被拒, 尴尬, 心理压力, 怕打扰
配图：hia_roi-explosion_01.png
风格：theme-warm

---[分隔符]---

# 利益点 B2A_02
服务名称：好啦AI邀约助手 | 高手附体，一键复制
服务描述：我们把销售的沟通智慧变成融入了AI。你只需要一键，就能得到顶尖高手针对这个客户的“亲授”话术和海报。让绩优经验人人可用，新人也能像老手一样自信开口。
触发关键词：经验少, 不会说, 新人培训, 学习高手, 绩优经验
配图：hia_experience-replication_01.png
风格：theme-tech

---[分隔符]---

# 利益点 B2A_03
服务名称：好啦AI邀约助手 | 千人千面，告别群发
服务描述：AI深度分析客户填写的养老规划测评，为每个人生成独一无二的邀约利益说明。客户收到的不再是冰冷的群发广告，而是真正关心他个人需求的“专属报告”。用AI的效率，实现手工定制的温度。
触发关键词：群发, 耗时, 个性化, 精准, 客户体验
配图：hia_data-activation_01.png
风格：theme-premium

---[分隔符]---

# 利益点 B2A_04
服务名称：好啦AI邀约助手 | 服务介绍，张口就来
服务描述：AI不仅帮客户匹配ta最关注的服务利益，还会把服务的核心价值、能解决什么问题，都清晰地写在海报故事和话术里。让你无需背诵海量的服务细节。
触发关键词：不了解服务, 服务细节, 专业性
配图：hia_opportunity-discovery_01.png
风格：theme-vibrant

---[分隔符]---

# 利益点 B2A_05
服务名称：好啦AI邀约助手 | 读懂客户，切中要害
服务描述：养老规划测评数据是金矿！AI会告诉你，这个客户最担心的是“挂不上专家号”，还是“退休后一个人孤单”。你的每一次沟通，都能精准切中客户最在意的那个点，大幅提升邀约成功率。
触发关键词：不了解客户, 客户需求, 命中要害, 提升成功率
配图：hia_conversion-accelerator_01.png
风格：theme-fresh
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/context.md`

```markdown
# 上下文清单: 好啦 b2b 推广 (haola_b2b_promo)

## 业务资产

- **我方名片/背景 (agent)**: `text` `路径: ./project_inputs/agent_profile.txt`
- **品牌信息 (brand)**: `text` `路径: ./project_inputs/brand_profile.txt`
- **核心知识库 (knowledge)**: `text` `路径: ./project_inputs/knowledge_base.txt`
- **业务规则 (rules)**: `text` `路径: ./project_inputs/business_rules.txt`
- **合规要求 (compliance)**: `text` `路径: ./project_inputs/compliance.txt`
- **客户画像 (customer)**: `json` `来源: runtime_injection`
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/customer_profiles/A006_童敏思.json`

```json
{
  "customer_id": "A006",
  "name": "童敏思 Greta",
  "company": "大都会人寿",
  "title": "客户经营专家",
  "summary": {
    "business_goals": [
      "为代理人渠道提供互联网资源支持",
      "试点AI项目，为特定客群生成个性化内容"
    ],
    "pain_points": [
      "纯线上养老测评推广效果不佳（响应率仅3%-6%）",
      "总部对分公司的线下活动无直接决策权"
    ],
    "collaboration_status": "正在合作养老规划测评。对我方线下互动工具高度认可，愿意引荐给拥有决策权的分公司。",
    "services_of_interest": [
      "线下互动工具（打印机）",
      "AI个性化内容生成",
      "代理人赋能方案"
    ]
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/customer_profiles/A019_李明明.json`

```json
{
  "customer_id": "A019",
  "name": "李明明",
  "company": "华泰人寿",
  "title": "副总经理，分管市场推广、健康服务",
  "summary": {
    "business_goals": [
      "推动健康险产品创新"
    ],
    "pain_points": [
      "需要为已采购的养老测评工具寻找更高效的转化路径"
    ],
    "collaboration_status": "已采购我方“养老规划测评”，是深度合作的理想目标。",
    "services_of_interest": [
      "好啦客（AI内容生成与合规引擎）",
      "心脑血管、认知症相关保险的增值服务"
    ]
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/customer_profiles/A040_马金霞.json`

```json
{
  "customer_id": "A040",
  "name": "马金霞",
  "company": "中信保城",
  "title": "个险渠道专家",
  "summary": {
    "business_goals": [
      "赋能个险渠道"
    ],
    "pain_points": [],
    "collaboration_status": "待接触",
    "services_of_interest": [
      "代理人赋能工具",
      "代理培训",
      "已合作养老规划测评，关注相关服务",
      "关注2026年开门红营销方案"
    ]
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/agent_profile.txt`

```text
# 姓名：好啦科技
# 专业领域：AI赋能销售, 客户经营数字化, 提升转化率, 合规科技
# 服务理念：我们坚信，最好的技术，是让一线团队如虎添翼的“无形之手”，而不是增加他们负担的“额外流程”。我们致力于将复杂的AI，变成简单、高效、直指业绩的生产力。
# 标志性客户故事：我们的一个合作伙伴，曾面临缺少有意向客户线索的挑战。通过使用我们的系统，他们为每一位高意向客户自动生成了个性化的跟进话术，将绩优代理人的经验规模化赋能。最终，不仅转化率得到显著提升，代理人也反馈，与客户的沟通“更有温度，也更有底气了”。
# 常用结束语：期待与贵司携手，共同开启客户经营的AI新篇章！
```

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_baby-nutrition_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_body-age-test_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_breast-cancer-risk_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_cancer-risk_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_child-growth_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_child-growth_02.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_depression-risk_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_face-match-couple_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_face-scan-complexion_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_face-scan-mouth-breath_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_face-scan-sleep_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_female-cycle_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_female-cycle_02.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_gastro-health_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_gp-consult_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_health-assessment_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_health-mirror_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_health-seminar_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_insomnia-assessment_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_insurance-assistant_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_intelligent-pre-underwriting_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_medical-card_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_medical-card_02.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_mental-counseling_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_nutrition-discount_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_policy-checkup_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_retirement-planning_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_retirement-planning_02.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_sleep-monitoring_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_solar-term-constitution_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_solar-term-constitution_02.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_specialist-consult_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_sub-health_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_tcm-constitution_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_teeth-beauty_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_underwriting-exam_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_video-doctor_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/assets/svc_vip-checkup_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/brand_profile.txt`

```text
# 品牌配置文件
# 定义项目相关的品牌信息

brand_name: 好啦科技
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/business_rules.txt`

```text
# [核心指令] 启用内容生成的模块组合。
启用模块：M01, M05, M06, M07, M11

# [内容指导]
# --- 阶段一：客户策略制定 (M01-M06) ---
# 核心任务指令_阶段一：为B2B客户“好啦客”进行营销。你的核心任务是：1. 深度洞察其业务痛点。 2. 在【M06: 解决方案匹配】模块中，从知识库里精准识别出与客户痛点【最匹配的前3个】服务。
# 核心分析逻辑：对于M01/M03/M04，请深度分析客户画像，洞察其最紧迫的业务痛点。对于M05，请用一句话概括我方能为客户创造的核心价值。对于M06，请将我方服务与客户痛点进行明确的、一对一的匹配。
# [说明] 关于服务名称必须原文复制的“铁律”，已沉淀至 analyze_customer_needs 蓝图的SOP中，此处无需重复。

# --- 阶段二：高价值物料生成 (M07) ---
核心任务指令_阶段二：你的核心任务是，为上一阶段匹配出的【3个服务】，【每个服务创作2份】不同的微信海报与话术实例，合计创作6份。
海报故事风格：必须虚构一个该保险公司内部的、与目标客户角色相似的“理想工作场景”。故事要生动地展现出，在使用我们的产品后，他/她的工作是如何变得更高效、更有价值、痛点是如何被解决的。
海报署名逻辑：统一使用“您的保险AI助手：{{brand.brand_name}}”。
话术开场白逻辑：必须引用客户画像中的一个具体关注点，展现我们是专业的解决方案提供商。
海报合规红线：海报故事中【严禁】提到任何具体的保险公司名称。
话术合规红线：严禁过度承诺产品效果。

# --- 阶段三：辅助销售工具生成 (M08-M11) ---
核心任务指令_阶段三：基于第一阶段的策略洞察，生成一套专业的SPIN引导式提问。
SPIN提问逻辑：背景问题(S)应围绕客户的业务指标；难题问题(P)应针对客户完成业务指标的具体的、真正痛苦的、愿意付费解决的难点；暗示问题(I)应将该痛点与团队业绩、效率等业务指标深度关联；需求效益问题(N)应引导客户亲口说出，如果能解决这些问题，会给他们带来多大的价值。
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/compliance.txt`

```text
# 合规要求 V1.0
- 所有生成文本不得包含任何违反中国法律法规的内容。
- 严禁使用目标客户的真实姓名于虚构故事中。
- 严禁虚构客户未提供的事实或过度承诺。
- 严禁进行医疗诊断或推荐具体药品。
```

---

### **[代码文件 - 完整] 路径**: `Tenants/haola_b2b_poster/inputs/project_inputs/knowledge_base.txt`

```text
# 服务条目1
服务名称：VIP 体检
服务描述：提供个性化体检套餐及数据分析服务，支持高净值客户顶级医疗机构对接
触发关键词：高净值客户及企业高端服务场景, VIP体检, 适合人群, 与高客服务、产品增值服务结合, 服务特色, 高客满意：以客户为中心，可通过评估提供个性化检项的体检套餐, 助力二开：分析体检数据提出投保建议, 情绪价值：衔接公司增值服务提升情感交互, 提供顶部医疗机构（协和、瑞金等）体检服务
配图：svc_vip-checkup_01.png
风格：theme-premium
---[分隔符]---
# 服务条目2
服务名称：随单体检
服务描述：覆盖全国220城的保单配送体检服务
触发关键词：车险及高单价寿险客户, 随单体检, 适合人群, 随保单、低单价体检, 服务特色, 覆盖全国, 地级市, 车险、高单价寿险随单配送
配图：svc_policy-checkup_01.png
风格：theme-warm
---[分隔符]---
# 服务条目3
服务名称：养老生活测评
服务描述：基于生命表和消费数据的养老规划工具
触发关键词：-, 岁预退休人群, 养老生活测评, 适合人群, -, 岁准备养老人群, 服务特色, 构建退休生活场景引入养老话题, 基于生命表测算预期寿命, 预测养老花费, 可定制储蓄投资方案
配图：svc_retirement-planning_01.png
风格：theme-vibrant
---[分隔符]---
# 服务条目3a
服务名称：小保
服务描述：基于客户测评数据，通过LLM，为代理人提供生成式的、个性化的客户经营海报
触发关键词：
配图：svc_retirement-planning_01.png
风格：theme-vibrant
---[分隔符]---
# 服务条目4
服务名称：健康测评
服务描述：覆盖70余款细分人群的健康评估系统
触发关键词：少儿/成人/老人/白领/女性, 健康测评, 适合人群, 少儿、成人、老人、白领、女性, 服务特色, 使用率高，精准回传客户标签, 覆盖70余款健康测评, 与平安人寿等50余家保司合作
配图：svc_health-assessment_01.png
风格：theme-fresh
---[分隔符]---
# 服务条目5
服务名称：好疗卡
服务描述：中高端医疗机构自费折扣服务
触发关键词：中高端客户（含被拒保人群）, 好疗卡, 适合人群, 中高端客户, 服务特色, 中高端医疗机构, -, 折优惠, 覆盖和睦家等知名品牌, 无风控/等待期/健康要求, 不定期免费服务活动
配图：svc_medical-card_01.png
风格：theme-tech
---[分隔符]---
# 服务条目7
服务名称：保险小秘
服务描述：AI驱动的个性化健康保险推荐系统
触发关键词：全人群, 保险小秘, 适合人群, 全人群, 服务特色, 实时推荐保险组合，展示人群排名
配图：svc_insurance-assistant_01.png
风格：theme-premium
---[分隔符]---
# 服务条目8
服务名称：心理咨询
服务描述：资深专家创伤修复及心理疏导服务
触发关键词：心理创伤人群, 心理咨询, 适合人群, 心理创伤人群, 服务特色, 资深心理咨询师（中科院认证）, 范围：心理创伤修复、哀伤辅导等
配图：svc_mental-counseling_01.png
风格：theme-warm
---[分隔符]---
# 服务条目10
服务名称：线下健康讲座
服务描述：一线及新一线城市企业健康活动
触发关键词：企业客户及产说会场景, 线下健康讲座, 适合人群, 企业客户/产说会场景, 服务特色, 适合一线/新一线城市活动, 详见"线下健康讲座"工作表
配图：svc_health-seminar_01.png
风格：theme-vibrant
---[分隔符]---
# 服务条目12
服务名称：全科医生图文问诊
服务描述：全场景健康咨询及分诊服务
触发关键词：大众人群, 全科医生图文问诊, 适合人群, 大众人群, 服务特色, 提供日常健康咨询/慢病管理/专业分诊/术后康复等全场景服务
配图：svc_gp-consult_01.png
风格：theme-fresh
---[分隔符]---
# 服务条目13
服务名称：核保体检
服务描述：为核保体检提供线上预约、费用结算、体检数据对接&清洗&回传等
触发关键词：保障型产品、高保额
配图：svc_underwriting-exam_01.png
风格：theme-tech
---[分隔符]---
# 服务条目14
服务名称：智能预核
服务描述：通过识别体检报告，基于预定的核保规则，实现与核心系统一致的核保结论
触发关键词：助力业务，帮助代理人答疑解惑、帮助代理人获客、带病体产品、优选体产品推广
配图：svc_intelligent-pre-underwriting_01.png
风格：theme-tech
```

---

### **[代码文件 - 完整] 路径**: `Tenants/huatai_a2c_poster/inputs/context.md`

```markdown
# 上下文清单: 华泰 a2c 海报 (huatai_a2c_poster)

## 业务资产

- **我方名片/背景 (agent)**: `text` `路径: ./project_inputs/agent_profile.txt`
- **核心知识库 (knowledge)**: `text` `路径: ./project_inputs/knowledge_base.txt`
- **业务规则 (rules)**: `text` `路径: ./project_inputs/business_rules.txt`
- **合规要求 (compliance)**: `text` `路径: ./project_inputs/compliance.txt`
- **客户画像 (customer)**: `json` `来源: runtime_injection`
```

---

### **[代码文件 - 完整] 路径**: `Tenants/huatai_a2c_poster/inputs/customer_profiles/customer_profile_chen_yue.json`

```json
{
  "customer_id": "CUST_CY_003",
  "name": "陈悦",
  "agent_id": "ZHANGSAN_001",
  "profile": {
    "gender": "女",
    "birth_year": 1985,
    "retirement_age": 55,
    "family_status": [
      "我目前单身没有配偶"
    ],
    "retirement_location": "杭州",
    "food_preference": "食材讲究，偶尔下馆子",
    "travel_plan": "放眼全球，计划每年体验异国风情",
    "hobby_preference": "中等消费，例如健身、乒乓球羽毛球、滑雪等",
    "social_frequency": "每天：不见老友就难受",
    "health_habits": [
      "我不吸烟 (或已戒烟1年以上)",
      "我很少饮酒 (每周少于3次，或从不饮酒)",
      "我坚持规律运动 (每周至少1小时中等强度运动)",
      "我喜欢和朋友家人线上、线下聚会",
      "我每年都做健康体检，关注身体变化"
    ],
    "long_term_care_attitude": "入住专业养老机构",
    "most_worried_scenario": [
      "认知障碍，忘记最亲近的人是谁",
      "深夜急症，无人咨询"
    ],
    "most_secure_scenario": [
      "朋友圈里的‘候鸟’生活，本周彩云之南，下周西子湖畔"
    ],
    "willing_to_consult": "愿意，期待了解更多"
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/agent_profile.txt`

```text
# 代理人个人画像
#姓名：张明
---
## 1. 我的专业领域与标签
我的专业领域 养老社区专家, 家庭风险规划
---
## 2. 我的服务理念与个人风格
我的服务理念 我自己也是70后，即将退休，所以我特别能理解您对未来退休生活的憧憬和担忧。我更像是一个“养老生活体验官”，帮您提前探路。
---
## 3. 我的一个标志性客户故事 (可选)
我的一个标志性客户故事 之前我的客户李姐，总担心退休后一个人孤单，我带她去杭州的养老社区体验了三天，她在那认识了新朋友，现在天天在群里约着一起上绘画课，比我们上班的都忙。
---
## 4. 我常用的结束语 (可选)
我常用的结束语 期待与您一起，规划一个有准备、不慌张的精彩晚年！
```

---

### **[引用文件] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_brain-health_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_medical-access_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_nutrition-plan_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_resort-living_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[引用文件] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/assets/svc_smart-home_01.png`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[代码文件 - 完整] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/business_rules.txt`

```text
# 相对路径: tenants/default_tenant/campaigns/agent_empowerment_2025/business_center/business_rules/rules_customer_strategy.txt
# 版本号: 4.1 (分阶段版)
# 时间戳: 2025-10-11 17:00:00

# [核心指令] 启用内容生成的模块组合。
启用模块：M02, M03, M05, M06, M07

# [内容指导]
# --- 阶段一：客户策略制定 (M01-M06) ---
核心任务指令_阶段一：你的核心任务是深入分析客户画像，完成一份完整的“服务价值深度解读”策略报告，精准匹配3项最能解决其核心痛点的服务。
核心分析逻辑：(指导M02, M03, M05) 先总结生活方式，再洞察核心焦虑，最后给出营销建议。

# --- 阶段二：高价值物料生成 (M07) ---
核心任务指令_阶段二：你的核心任务是基于上一阶段的策略洞察，为匹配出的每一项服务，创作【合计5套】不同的、聚焦服务价值的微信海报与话术。
海报故事风格：必须包含一个与目标客户画像相似、得到华泰服务解决问题、实现愿望的虚构故事，展现本公司的服务价值。故事中需要植入“华泰人寿”的品牌。
海报署名逻辑：结合代理人与客户的共同点，进行个性化创作。
话术开场白逻辑：必须以客户的姓名作为开场白（例如：'王静女士您好'），然后引用客户问卷中的一个具体信息点作为切入。

# --- [！！！最高优先级！！！] 合规红线 ---
海报合规红线：【极其重要】严禁在虚构故事中使用目标客户的真实姓名或任何可识别的个人信息。故事中的人物应使用“李女士”、“赵姐”、“张叔叔”等代称。

# --- 阶段三：辅助销售工具生成 (M08-M11) ---
# (本战役未启用，无需配置)
```

---

### **[代码文件 - 完整] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/compliance.txt`

```text
# 合规要求 V1.0
- 所有生成文本不得包含任何违反中国法律法规的内容。
- 严禁使用目标客户的真实姓名于虚构故事中。
- 严禁虚构客户未提供的事实或过度承诺。
- 严禁进行医疗诊断或推荐具体药品。
```

---

### **[代码文件 - 完整] 路径**: `Tenants/huatai_a2c_poster/inputs/project_inputs/knowledge_base.txt`

```text
// 相对路径: tenants/default_tenant/campaigns/agent_empowerment_2025/business_center/knowledge_base/services_catalog.txt
// 版本号: 3.0
// 时间戳: 2025-10-09 11:33:49
// 代码功能简要描述: V3.0 视觉增强版。为每个服务增加了“配图”和“风格”字段，用于驱动新版海报渲染引擎。

# 服务条目一
服务名称：华泰人寿·就医绿通
服务描述：为客户及家人链接全国顶级专家医疗资源（如北京协和、301医院），提供门诊、住院、手术等全流程协助，看病不求人，高效便捷。
触发关键词：挂不上专家号,深夜急症,无人咨询,父母就医,时间宝贵,二级及以上公立医院,副主任医师
配图：svc_medical-access_01.png
风格：theme-premium

---[分隔符]---

# 服务条目二
服务名称：华泰人寿·智居服务
服务描述：提供7x24小时居家安全守护方案，包括一键拉绳报警、跌倒预警、生命体征监测等智能设备与人工服务，为独居或年迈的家人提供即时援助。
触发关键词：半夜滑倒,孤立无援,父母年迈,独居风险,紧急呼救
配图：svc_smart-home_01.png
风格：theme-warm

---[分隔符]---

# 服务条目三
服务名称：华泰人寿·旅居服务
服务描述：提供在全国多个风景优美的康养社区（如昆明、杭州、宁波）“拎包入住”的旅居体验，享受“家外之家”的便利与安心，并有随行管家和医生服务。
触发关键词：候鸟生活,旅行,陌生城市,专家团队待命,品质生活
配图：svc_resort-living_01.png
风格：theme-vibrant

---[分隔符]---

# 服务条目四
服务名称：华泰人寿·脑健康管理
服务描述：通过AI眼动追踪等前沿技术，进行阿尔兹海默症（认知障碍）早期风险筛查，并提供为期一年的个性化干预方案，早发现、早治疗。
触发关键词：认知障碍,忘记亲人,老年痴呆,记忆力
配图：svc_brain-health_01.png
风格：theme-tech

---[分隔符]---

# 服务条目五
服务名称：华泰人寿·营养管理
服务描述：由注册营养师提供一对一电话评估，并出具个性化营养报告，帮助客户科学饮食，通过精准营养管理改善健康状况。
触发关键词：营养师,好身体,三高,健康饮食,食材讲究
配图：svc_nutrition-plan_01.png
风格：theme-fresh
```

---

### **[代码文件 - 完整] 路径**: `Tenants/medical_report_structuring/inputs/context.md`

```markdown
# 相对路径: Tenants/medical_report_structuring/inputs/context.md
# 上下文清单: 医疗报告结构化服务 (medical_report_structuring)

## 业务资产

- **客户自定义数据 (customer)**: `json` `来源: runtime_injection`
- **字典切片规则 (slicing_rules)**: `json` `路径: ./project_inputs/dictionary_slicing_rules.json`
```

---

### **[代码文件 - 截断] 路径**: `Tenants/medical_report_structuring/inputs/customer_profiles/sample_report.txt`

> _此文件大小为 33.39 KB (共 679 行)，超过 30 KB 限制。_
> _根据 `TRUNCATE_LINES=100` 和 `TRUNCATE_CHARS=8192` 的双重限制，仅显示 **前 100 行** (约 **2.85 KB**) 的预览内容。_

```text
========================================================
🏆 第 1 页处理结果 🏆
========================================================

【原始文本提取】
```
武平县医院体格检查表

姓名          性别 男    出生日期 1985年5月21日    婚否 已
文化程度 高中    民族 汉    职业
籍贯 武平    身份证号码
原毕业学校或工作单位 天
既往病史 无

（以上由体检者本人如实填写，如故意隐瞒，后果自负。）

受检者签名：黄绍明    体检时间：2019年9月2日

以下在门诊楼体检

身长 171 cm 体重 67 kg 皮肤 正常 医师意见（签字）
外科 7楼
淋巴结 正常 甲状腺 正常 脊柱 正常

四肢 正常 平卧足 正常

其他 正常

裸眼视力 右 5.0 矫正视力 右 矫正度数：
眼（7楼） 左 5.0 左 矫正度数：

他眼 色觉检查 正常

五官科（4楼）
耳 听力 右 5 米 耳疾
鼻（4楼） 嗅觉 正常 鼻及鼻窦疾病 无
颜面部（4楼） 正常 咽喉 正常
口腔（4楼） 唇 正常 门齿 正常 口吃 无 医师意见（签字）

其他 无
```

【Markdown 表格重建】
```markdown
| 项目       | 内容       |
|------------|------------|
| 姓名       |            |
| 性别       | 男         |
| 出生日期   | 1985年5月21日 |
| 婚否       | 已         |
| 文化程度   | 高中       |
| 民族       | 汉         |
| 职业       |            |
| 籍贯       | 武平       |
| 身份证号码 |            |
| 原毕业学校或工作单位 | 天 |
| 既往病史   | 无         |

| 受检者签名 | 黄绍明     |
| 体检时间   | 2019年9月2日 |

| 项目       | 内容       |
|------------|------------|
| 身长       | 171 cm     |
| 体重       | 67 kg      |
| 皮肤       | 正常       |
| 淋巴结     | 正常       |
| 甲状腺     | 正常       |
| 脊柱       | 正常       |
| 四肢       | 正常       |
| 平卧足     | 正常       |
| 其他       | 正常       |

| 项目       | 右         | 左         |
|------------|------------|------------|
| 裸眼视力   | 5.0        | 5.0        |
| 矫正视力   |            |            |
| 矫正度数   |            |            |

| 项目       | 内容       |
|------------|------------|
| 色觉检查   | 正常       |
| 听力       | 右 5 米    |
| 耳疾       |            |
| 嗅觉       | 正常       |
| 鼻及鼻窦疾病 | 无         |
| 颜面部     | 正常       |
| 咽喉       | 正常       |
| 唇         | 正常       |
| 门齿       | 正常       |
| 口吃       | 无         |
| 其他       | 无         |
```


========================================================
🏆 第 2 页处理结果 🏆
========================================================

【原始文本提取】
```

---

### **[代码文件 - 截断] 路径**: `Tenants/medical_report_structuring/inputs/project_inputs/1_core_key_dictionary.json`

> _此文件大小为 327.84 KB (共 8668 行)，超过 30 KB 限制。_
> _根据 `TRUNCATE_LINES=100` 和 `TRUNCATE_CHARS=8192` 的双重限制，仅显示 **前 100 行** (约 **3.54 KB**) 的预览内容。_

```json
[
  {
    "key": "imaging",
    "keyCn": "影像",
    "keyName": "影像学检查",
    "itemType": "Imaging",
    "description": "影像学检查（Medical Imaging）是利用各种特殊技术生成人体内部结构图像的医学检查方法的总称，包括CT、MRI、X线和超声等，对于诊断疾病、指导治疗至关重要。",
    "synonyms": [
      "Medical Imaging",
      "影像学",
      "影像检查"
    ],
    "isReportable": true
  },
  {
    "key": "imaging.ct",
    "keyCn": "影像.CT",
    "keyName": "CT检查",
    "itemType": "Imaging",
    "description": "CT检查，全称为计算机断层扫描（Computed Tomography），是一种利用X射线和计算机技术生成身体横断面详细图像的影像学检查。它能清晰显示骨骼、软组织和血管的细节，广泛用于全身各部位的疾病诊断。",
    "synonyms": [
      "CT扫描",
      "Computed Tomography",
      "计算机断层扫描"
    ],
    "isReportable": true
  },
  {
    "key": "imaging.ct.abdomen",
    "keyCn": "影像.CT.腹部",
    "keyName": "腹部CT",
    "itemType": "Imaging",
    "description": "腹部CT是对腹腔内器官（如肝、胆、胰、脾、肾等）进行的计算机断层扫描检查。此项检查对于发现腹部肿瘤、炎症、出血、结石及血管性病变具有极高的诊断价值。",
    "synonyms": [
      "Abdominal CT",
      "CT(腹部)",
      "腹部CT扫描"
    ],
    "isReportable": true
  },
  {
    "key": "imaging.ct.chest",
    "keyCn": "影像.CT.胸部",
    "keyName": "胸部CT",
    "itemType": "Imaging",
    "description": "胸部CT是应用最广泛的影像学检查之一，专门用于评估肺部、纵隔、胸壁及心脏大血管的结构。它在肺结节筛查、肺炎诊断、肺癌分期及胸部创伤评估中扮演着核心角色，其结构化报告对于肺部疾病的风险评估至关重要。",
    "structurable": true,
    "agentName": "structuring_lung_ct",
    "requiresRiskSummary": true,
    "synonyms": [
      "CT(胸部)",
      "Chest CT",
      "肺部CT",
      "胸腔CT",
      "胸部CT扫描"
    ],
    "isReportable": true
  },
  {
    "key": "imaging.ct.head",
    "keyCn": "影像.CT.头部",
    "keyName": "头部CT",
    "itemType": "Imaging",
    "description": "头部CT是一种快速、无创的脑部影像学检查，主要用于诊断脑出血、脑梗死、颅骨骨折、脑肿瘤等急性或结构性病变。在急诊和神经科中是首选的初步筛查工具。",
    "synonyms": [
      "CT(头部)",
      "Head CT",
      "头部CT扫描",
      "颅脑CT"
    ],
    "isReportable": true
  },
  {
    "key": "imaging.ct.neck",
    "keyCn": "影像.CT.颈部",
    "keyName": "颈部CT",
    "itemType": "Imaging",
    "description": "颈部CT是一种详细显示颈部软组织、血管、淋巴结、甲状腺及颈椎结构的影像学检查。它常用于评估颈部肿块、淋巴结转移、甲状腺病变及颈部血管疾病。",
    "synonyms": [
      "CT(颈部)",
      "Neck CT",
      "颈部CT扫描"
    ],
    "isReportable": true
  },
  {
    "key": "imaging.ct.neck.cervicalDisc",
    "keyCn": "影像.CT.颈部.颈椎间盘",
    "keyName": "颈椎间盘CT",
    "itemType": "Imaging",
    "description": "颈椎间盘CT专注于显示颈椎间盘的形态、有无突出或脱出，是诊断颈椎间盘突出症的重要影像学方法之一。",
    "synonyms": [
      "颈椎间盘CT扫描"
    ],
    "isReportable": true
  },
  {
    "key": "imaging.ct.neck.cervicalSpine",
    "keyCn": "影像.CT.颈部.颈椎",
    "keyName": "颈椎CT",
```

---

### **[代码文件 - 完整] 路径**: `Tenants/medical_report_structuring/inputs/project_inputs/dictionary_slicing_rules.json`

```json
{
  "slice_by_keyword": {
    "血常规": ["lab.cbc"],
    "血细胞": ["lab.cbc"],
    "肝功能": ["lab.biochemistry.liverFunction"],
    "生化": ["lab.biochemistry"],
    "肾功能": ["lab.biochemistry.renalFunction"],
    "肾功": ["lab.biochemistry.renalFunction"],
    "血脂": ["lab.biochemistry.lipidPanel"],
    "血糖": ["lab.biochemistry.glucoseMetabolism"],
    "甲状腺": ["lab.endocrinology.thyroid", "imaging.ultrasound.thyroid"],
    "甲功": ["lab.endocrinology.thyroid"],
    "肿瘤标志物": ["lab.tumorMarkers"],
    "肿标": ["lab.tumorMarkers"],
    "尿常规": ["lab.urinalysis"],
    "尿液": ["lab.urinalysis"],
    "妇科": ["routine.gynecology"],
    "内科": ["routine.internal"],
    "外科": ["routine.surgical"],
    "免疫": ["lab.immunology"],
    "影像": ["imaging"],
    "放射": ["imaging"],
    "超声": ["imaging.ultrasound"],
    "彩超": ["imaging.ultrasound"],
    "CT": ["imaging.ct"],
    "心电图": ["specialTest.electrocardiogram"],
    "心电": ["specialTest.electrocardiogram"],
    "体格检查": [
      "lab.cbc",
      "lab.urinalysis",
      "lab.biochemistry",
      "routine.internal",
      "routine.surgical"
    ],
    "内科检查": [
      "lab.cbc",
      "lab.urinalysis",
      "lab.biochemistry",
      "routine.internal",
      "routine.surgical"
    ]
  },
  "always_include_prefixes": [
    "routine.general",
    "summary"
  ],
  "fallback_prefixes": [
    "routine.general",
    "summary",
    "lab.cbc",
    "lab.urinalysis",
    "lab.biochemistry"
  ]
}
```

---

### **[引用文件] 路径**: `Test_Bench/.env`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[代码文件 - 完整] 路径**: `Test_Bench/api_v1_test_client.js`

```javascript
// 相对路径: Test_Bench/api_v1_test_client.js
// 版本号: 1.1.0
// 时间戳（北京时间）: 2025-11-02 13:15:00
// 代码功能简要描述: 一个端到端的API V1集成测试客户端。它模拟外部系统（如Haolabao），提交任务到API网关，并启动一个本地服务器来接收和验证任务结果的回调。修复了回调URL在本地测试时无法访问的问题。

require('dotenv').config();
const fs = require('fs').promises;
const path = require('path');
const os = require('os'); // 引入os模块来获取网络信息
const express = require('express');
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

// --- 配置 ---
const { API_GATEWAY_URL, API_GATEWAY_KEY, TEST_CALLBACK_PORT } = process.env;
const ROOT_DIR = path.resolve(__dirname, '..');
const CALLBACK_TIMEOUT = 900000; // 900秒

// --- 日志工具 ---
const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}]\x1b[0m ${message}`);
};

// --- [核心修正] 动态获取本机局域网IP的辅助函数 ---
function getLocalIpAddress() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            // 跳过ipv6和非本机的地址
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost'; // 如果找不到，则回退到localhost
}


// --- 主函数 ---
async function runTest() {
    log('=====================================================', 'HEADER');
    log('    🚀  API v1.0 端到端集成测试客户端启动 (v1.1.0)  🚀     ', 'HEADER');
    log('=====================================================', 'HEADER');

    let server;
    let jobResult = null;
    let callbackReceived = new Promise(resolve => {
        const app = express();
        app.use(express.json({ limit: '50mb' }));
        app.post('/test-callback', (req, res) => {
            log('✅ [步骤 3/4] 成功接收到回调！', 'SUCCESS');
            jobResult = req.body;
            res.status(200).send('OK');
            resolve(); // 解决Promise，表示回调已收到
        });
        server = app.listen(TEST_CALLBACK_PORT, '0.0.0.0', () => { // 监听在 0.0.0.0 以接受来自任何IP的请求
            const localIp = getLocalIpAddress();
            log(`[步骤 1/4] 模拟Haolabao回调服务器已启动，监听在 http://${localIp}:${TEST_CALLBACK_PORT}/test-callback`, 'INFO');
        });
    });

    try {
        // --- 准备请求体 ---
        const tenantId = 'haola_b2b_poster';
        const recipeName = 'b2b_sales_material_generation';
        const customerProfilePath = path.join(ROOT_DIR, 'Tenants', tenantId, 'inputs', 'customer_profiles', 'A040_马金霞.json');
        
        const customerContent = JSON.parse(await fs.readFile(customerProfilePath, 'utf8'));
        const localIp = getLocalIpAddress();
        const callbackUrl = `http://${localIp}:${TEST_CALLBACK_PORT}/test-callback`;

        const jobId = `test-client-job-${uuidv4()}`;
        const jobPayload = {
            job_id: jobId,
            requester: { system: 'api_v1_test_client', user_id: 'cto' },
            target_recipe: { tenant_id: tenantId, recipe_name: recipeName },
            input_assets: {
                customer: { type: 'inline', format: 'json', content: customerContent },
            },
            callback_options: {
                // [核心修正] 使用动态获取的局域网IP地址作为回调URL
                url: callbackUrl,
            }
        };

        log(`[步骤 2/4] 准备向 ${API_GATEWAY_URL}/v1/jobs 提交任务 (Job ID: ${jobId})`, 'INFO');
        log(`  - 回调地址设置为: ${callbackUrl}`, 'INFO');

        // --- 提交任务 ---
        const response = await axios.post(`${API_GATEWAY_URL}/v1/jobs`, jobPayload, {
            headers: { 'Authorization': `Bearer ${API_GATEWAY_KEY}` }
        });

        if (response.status !== 202 || response.data.job_id !== jobId) {
            throw new Error(`API网关返回异常: Status=${response.status}, Body=${JSON.stringify(response.data)}`);
        }
        log(`  - 任务提交成功，API网关已受理。正在等待回调... (超时: ${CALLBACK_TIMEOUT / 1000}s)`, 'INFO');

        // --- 等待回调 ---
        await Promise.race([
            callbackReceived,
            new Promise((_, reject) => setTimeout(() => reject(new Error('回调超时')), CALLBACK_TIMEOUT))
        ]);

        log('[步骤 4/4] 验证回调结果...', 'SUCCESS');
        if (jobResult && jobResult.job_id === jobId && jobResult.status === 'completed' && jobResult.result) {
            log('  - ✅ job_id 匹配成功', 'SUCCESS');
            log('  - ✅ status 为 "completed"', 'SUCCESS');
            log('  - ✅ result 对象存在', 'SUCCESS');
            log('--- 最终生成的核心产出 (strategy_output 摘要) ---', 'INFO');
            console.log(JSON.stringify(jobResult.result.strategy_output, null, 2));
            log('\n🎉 测试成功！整个API V1工作流已完全打通！ 🎉', 'SUCCESS');
        } else {
            throw new Error('回调结果验证失败！');
        }

    } catch (error) {
        log(`❌ 测试执行失败: ${error.message}`, 'FAIL');
        console.error(error.response ? error.response.data : error.stack);
        process.exitCode = 1;
    } finally {
        if (server) {
            server.close(() => log('[完成] 回调服务器已关闭。', 'INFO'));
        }
    }
}

runTest();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/build_all.js`

```javascript
// 相对路径: Test_Bench/build_all.js
// 版本号: 1.9.2
// 时间戳（北京时间）: 2025-11-13 11:10:00
// 代码功能简要描述: V1.9.2 契约修复版。在“瘦身”核心字典时，将AI蓝图必需的`keyName`字段重新添加回去，修复了因数据契约被破坏而导致的严重系统故障。

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const { Queue, QueueEvents } = require('bullmq');
const IORedis = require('ioredis');
const { v4: uuidv4 } = require('uuid');

const PROJECT_QUEUE_NAME = 'project-jobs';
const BUILD_TIMEOUT_PER_JOB = 1800000; // 30 分钟
const MAX_CONCURRENT_BUILDS = 10;
const PROJECT_ROOT = path.resolve(__dirname, '..');

const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m', DEBUG: '\x1b[90m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}]\x1b[0m ${message}`);
};

async function runSingleBuild(queue, queueEvents, { tenantId, recipeName, customerData, customerIdentifier }) {
    const buildCaseName = `[${tenantId} -> ${customerIdentifier}]`;
    log(`  ▶️  启动构建: ${buildCaseName}`, 'INFO');

    try {
        const jobPayload = {
            apiServiceName: `${tenantId}_service`,
            executionParams: { recipeName, tenantId },
            customerData: customerData,
            customerIdentifier: customerIdentifier, 
            metadata: { source: 'build_all.js' }
        };

        const job = await queue.add('process-project', jobPayload, {
            jobId: uuidv4(),
            removeOnComplete: true,
            removeOnFail: 50
        });

        const result = await job.waitUntilFinished(queueEvents, BUILD_TIMEOUT_PER_JOB);

        log(`  ✅  AI内容生成成功: ${buildCaseName}`, 'SUCCESS');

        const outputDir = path.join(PROJECT_ROOT, 'Tenants', tenantId, 'outputs');
        await fs.mkdir(outputDir, { recursive: true });

        const reportFileName = `report_${customerIdentifier}.json`;
        const reportJsonPath = path.join(outputDir, reportFileName);

        const dataToWrite = (result && result.hasOwnProperty('result')) ? result : { status: 'completed_with_raw_output', result: result };
        if (!result || !result.hasOwnProperty('result')) {
            log(`      [诊断] job.waitUntilFinished() 返回的不是标准结构，已自动包装。`, 'DEBUG');
        }

        await fs.writeFile(reportJsonPath, JSON.stringify(dataToWrite, null, 2), 'utf8');
        log(`  ✅  结果已保存至: ${path.relative(PROJECT_ROOT, reportJsonPath)}`, 'SUCCESS');

        return { buildCase: buildCaseName, status: 'SUCCESS' };
    } catch (error) {
        log(`  ❌  构建失败: ${buildCaseName}`, 'FAIL');
        console.error(`      失败原因: ${error.message}`);
        return { buildCase: buildCaseName, status: 'FAIL', reason: error.message };
    }
}

async function runInPool(poolLimit, iterable, iteratorFn) {
    const ret = [];
    const executing = new Set();
    for (const item of iterable) {
        const p = Promise.resolve().then(() => iteratorFn(item));
        ret.push(p);
        executing.add(p);
        const clean = () => executing.delete(p);
        p.then(clean).catch(clean);
        if (executing.size >= poolLimit) {
            await Promise.race(executing);
        }
    }
    return Promise.all(ret);
}


async function main() {
    log('=====================================================', 'HEADER');
    log('     🚀  LLM Projects V4.1 自动化构建流程启动 (V1.9.2 契约修复版)  🚀     ', 'HEADER');
    log('=====================================================', 'HEADER');

    log('\n[步骤 0/4] 开始清理工作环境...', 'INFO');
    try {
        execSync('node clean_queues.js', { stdio: 'inherit', cwd: __dirname });
        execSync('node clean_workspace.js', { stdio: 'inherit', cwd: __dirname });
        log('✅ 工作环境清理完毕。', 'SUCCESS');
    } catch (error) {
        log('❌ 工作环境清理失败，构建流程终止。', 'FAIL');
        process.exit(1);
    }

    const redisUrl = process.env.REDIS_URL;
    if (!redisUrl) {
        log('致命错误: 在 Test_Bench/.env 中未找到 REDIS_URL 配置。', 'FAIL');
        process.exit(1);
    }
    const redisConnection = new IORedis(redisUrl, { maxRetriesPerRequest: null });
    const projectQueue = new Queue(PROJECT_QUEUE_NAME, { connection: redisConnection });
    const projectQueueEvents = new QueueEvents(PROJECT_QUEUE_NAME, { connection: redisConnection });

    const buildsToRun = [];
    try {
        const manifest = JSON.parse(await fs.readFile(path.join(__dirname, 'test_manifest.json'), 'utf8'));

        log('\n[步骤 1/4] 扫描并构建任务清单...', 'INFO');
        for (const project of manifest) {
            if (!project.enabled) continue;

            const customerDir = path.join(PROJECT_ROOT, 'Tenants', project.tenantId, 'inputs', 'customer_profiles');
            const customerFiles = (await fs.readdir(customerDir)).filter(f => f.endsWith('.json') || f.endsWith('.txt'));

            for (const customerFile of customerFiles) {
                const customerFilePath = path.join(customerDir, customerFile);
                if (customerFile.endsWith('.json')) {
                    const customerContent = JSON.parse(await fs.readFile(customerFilePath, 'utf8'));
                    buildsToRun.push({
                        ...project,
                        customerIdentifier: customerFile.replace(/\.json$/, ''),
                        customerData: { type: 'json', content: customerContent }
                    });
                }

                if (project.tenantId === 'medical_report_structuring') {
                    const reportTextPath = path.join(customerDir, customerFile);
                    const dictionaryPath = path.join(PROJECT_ROOT, 'Tenants', project.tenantId, 'inputs', 'project_inputs', '1_core_key_dictionary.json');

                    const [reportText, dictionaryContent] = await Promise.all([
                        fs.readFile(reportTextPath, 'utf8'),
                        fs.readFile(dictionaryPath, 'utf8')
                    ]);
                    
                    // --- [核心改造开始] ---
                    const fullDictionary = JSON.parse(dictionaryContent);
                    // 恢复被误删的 keyName 字段，确保与AI蓝图的数据契约一致
                    const slimDictionary = fullDictionary.map(({ key, keyCn, keyName, synonyms }) => ({ key, keyCn, keyName, synonyms }));
                    log(`  - [契约修复] 核心字典已“瘦身”，并保留了关键的 'keyName' 字段。`, 'DEBUG');
                    // --- [核心改造结束] ---

                    buildsToRun.push({
                        ...project,
                        customerIdentifier: customerFile.replace(/\.txt$/, ''),
                        customerData: {
                            type: 'json',
                            content: {
                                report_text: reportText,
                                key_dictionary: slimDictionary
                            }
                        }
                    });
                    continue;
                }

                else if (customerFile.endsWith('.txt')) {
                    log(`  - 正在解析多行文本文件: ${customerFile}`, 'DEBUG');
                    const fileContent = await fs.readFile(customerFilePath, 'utf8');

                    const lines = fileContent.split(/\r?\n/);
                    lines.shift();
                    const contentWithoutHeader = lines.join('\n').trim();

                    const records = contentWithoutHeader.split(/(?=^[A-Z]\d{3}\t)/m);

                    for (const record of records) {
                        const trimmedRecord = record.trim();
                        if (trimmedRecord === '') continue;

                        const tabIndex = trimmedRecord.indexOf('\t');
                        if (tabIndex === -1) {
                            log(`    - 警告: 在记录中未找到制表符分隔符，已跳过: "${trimmedRecord.substring(0, 50)}..."`, 'WARN');
                            continue;
                        }

                        const customerId = trimmedRecord.substring(0, tabIndex).trim();
                        let reportText = trimmedRecord.substring(tabIndex + 1).trim();

                        if (reportText.startsWith('"') && reportText.endsWith('"')) {
                            reportText = reportText.substring(1, reportText.length - 1);
                        }

                        buildsToRun.push({
                            ...project,
                            customerIdentifier: customerId,
                            customerData: { type: 'text', content: reportText }
                        });
                        log(`    - 已成功解析记录: ${customerId}`, 'DEBUG');
                    }
                }
            }
        }

        if (buildsToRun.length === 0) {
            log('\n未发现任何可执行的构建任务。', 'FAIL');
            await redisConnection.quit();
            return;
        }

        log(`\n[步骤 2/4] 共计 ${buildsToRun.length} 个构建任务，开始以 ${MAX_CONCURRENT_BUILDS} 的并发度执行...`, 'INFO');
        const results = await runInPool(MAX_CONCURRENT_BUILDS, buildsToRun, (config) => runSingleBuild(projectQueue, projectQueueEvents, config));

        log('\n[步骤 3/4] 所有构建任务执行完毕。', 'INFO');
        log('=====================================================', 'HEADER');
        log('                      构建总结报告                     ', 'HEADER');
        log('=====================================================', 'HEADER');

        let successCount = 0;
        results.forEach(result => {
            if (result.status === 'SUCCESS') {
                log(`✅  ${result.buildCase}`, 'SUCCESS');
                successCount++;
            } else {
                log(`❌  ${result.buildCase}`, 'FAIL');
            }
        });

        const totalCount = results.length;
        const failCount = totalCount - successCount;
        log(`\n-----------------------------------------------------`);
        log(`构建完成: ${totalCount} 个 | 成功: ${successCount} 个 | 失败: ${failCount} 个`, failCount > 0 ? 'FAIL' : 'SUCCESS');
        log(`-----------------------------------------------------`);

        process.exitCode = failCount > 0 ? 1 : 0;
    } catch (err) {
        log(`构建运行器遭遇致命错误: ${err.message}`, 'FAIL');
        console.error(err);
        process.exitCode = 1;
    } finally {
        await projectQueueEvents.close();
        await redisConnection.quit();
    }
}

main();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/clean_queues.js`

```javascript
// 相对路径: Test_Bench/clean_queues.js
// 版本号: 1.2.0
// 时间戳（北京时间）: 2024-05-28 16:30:00
// 代码功能简要描述: 一个用于清理所有已知BullMQ队列中积压任务的工具脚本。修正了dotenv加载路径，现在从Test_Bench本地目录加载。

const path = require('path');
// [核心修正] 从当前目录加载.env文件
require('dotenv').config({ path: path.resolve(__dirname, '.env') }); 
const { Queue } = require('bullmq');
const IORedis = require('ioredis');

// --- 配置区 ---
const QUEUE_NAMES = [
    'project-jobs',
    'debate-jobs',
];
// --- 结束配置 ---

const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}]\x1b[0m ${message}`);
};

async function cleanAllQueues() {
    log('=====================================================', 'HEADER');
    log('         🧹  BullMQ 队列清理工具启动  🧹         ', 'HEADER');
    log('=====================================================', 'HEADER');
    
    const redisUrl = process.env.REDIS_URL;
    if (!redisUrl) {
        log('致命错误: 在 Test_Bench/.env 中未找到 REDIS_URL 配置。', 'FAIL');
        process.exit(1);
    }
    const redisConnection = new IORedis(redisUrl, { 
        maxRetriesPerRequest: null,
        lazyConnect: true 
    });

    try {
        await redisConnection.connect();
        log(`成功连接到 Redis: ${redisUrl}`, 'SUCCESS');

        for (const queueName of QUEUE_NAMES) {
            log(`\n--- 正在处理队列: '${queueName}' ---`, 'INFO');
            const queue = new Queue(queueName, { connection: redisConnection });

            const countsBefore = await queue.getJobCounts('wait', 'active', 'failed', 'delayed', 'paused');
            log(`清理前状态: Wait=${countsBefore.wait}, Active=${countsBefore.active}, Failed=${countsBefore.failed}, Delayed=${countsBefore.delayed}, Paused=${countsBefore.paused}`);

            if (Object.values(countsBefore).reduce((a, b) => a + b, 0) === 0) {
                log('队列已是空的，无需清理。', 'SUCCESS');
                await queue.close();
                continue;
            }

            await queue.obliterate({ force: true });
            log(`执行 obliterate 操作...`, 'WARN');

            const countsAfter = await queue.getJobCounts('wait', 'active', 'failed', 'delayed', 'paused');
            if (Object.values(countsAfter).reduce((a, b) => a + b, 0) === 0) {
                log(`队列 '${queueName}' 已被成功清理。`, 'SUCCESS');
            } else {
                 log(`队列 '${queueName}' 清理异常，仍有残留任务。`, 'FAIL');
            }

            await queue.close();
        }

    } catch (error) {
        log(`清理过程中发生错误: ${error.message}`, 'FAIL');
        console.error(error);
    } finally {
        await redisConnection.quit();
        log('\n清理脚本执行完毕。', 'HEADER');
    }
}

cleanAllQueues();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/clean_workspace.js`

```javascript
// 相对路径: Test_Bench/clean_workspace.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-10-29 19:00:00
// 代码功能简要描述: 工作区清理工具。递归删除所有租户下的 logs 和 outputs 文件夹。

const fs = require('fs').promises;
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..'); 
const TENANTS_DIR = path.join(PROJECT_ROOT, 'Tenants');
const DIRS_TO_CLEAN = ['logs']; // [核心修正] 清理目标列表

async function cleanWorkspace() {
    console.log('--- 开始清理所有租户的工作区 (logs, outputs) ---');
    try {
        const tenants = await fs.readdir(TENANTS_DIR, { withFileTypes: true });
        
        for (const tenant of tenants) {
            if (tenant.isDirectory()) {
                for (const dirName of DIRS_TO_CLEAN) {
                    const dirPath = path.join(TENANTS_DIR, tenant.name, dirName);
                    try {
                        await fs.access(dirPath);
                        await fs.rm(dirPath, { recursive: true, force: true });
                        console.log(`✅ 已成功删除: ${path.relative(PROJECT_ROOT, dirPath)}`);
                    } catch (error) {
                        if (error.code !== 'ENOENT') {
                            console.error(`❌ 删除失败: ${path.relative(PROJECT_ROOT, dirPath)}`, error);
                        }
                    }
                }
            }
        }
        console.log('\n--- 工作区清理完成。 ---');
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error('❌ 清理过程中发生严重错误:', error);
        }
    }
}

cleanWorkspace();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/export_breast_nodule_results.js`

```javascript
const fs = require('fs').promises;
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const TENANT_ID = 'breast_nodule_underwriting';

// ... (log, toCsvRow, loadFieldNameMap 函数保持不变) ...
const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}]\x1b[0m ${message}`);
};

function toCsvRow(obj, headers) {
    return headers.map(header => {
        let value = obj[header];
        if (value === null || value === undefined) {
            value = '';
        } else if (Array.isArray(value)) {
            value = value.join(';');
        } else if (typeof value === 'object') {
            value = JSON.stringify(value);
        }
        
        const strValue = String(value).replace(/\r?\n/g, ' '); // 将换行符替换为空格，以保证CSV单行完整性
        if (strValue.includes(',') || strValue.includes('"')) {
            return `"${strValue.replace(/"/g, '""')}"`;
        }
        return strValue;
    }).join(',');
}

async function loadFieldNameMap(schemaPath) {
    try {
        const schemaContent = await fs.readFile(schemaPath, 'utf8');
        const schema = JSON.parse(schemaContent);
        const map = new Map();
        if (schema && schema.labels) {
            for (const label of schema.labels) {
                map.set(label.id, label.name);
            }
        }
        return map;
    } catch (error) {
        log(`读取或解析schema文件失败: ${schemaPath}。将使用英文ID作为表头。`, 'WARN');
        return new Map();
    }
}

// --- [核心修正] 引入一个函数来加载并缓存完整的原始报告 ---
let originalReportsCache = null;
async function getOriginalReportTextMap(customerProfilesDir) {
    if (originalReportsCache) {
        return originalReportsCache;
    }

    log('  - 首次加载并解析原始报告文本文件...', 'DEBUG');
    const reportMap = new Map();
    const txtFilePath = path.join(customerProfilesDir, 'breast_ultrasound_cases.txt');
    
    try {
        const fileContent = await fs.readFile(txtFilePath, 'utf8');
        const lines = fileContent.split(/\r?\n/);
        lines.shift(); // 移除首行标题
        const contentWithoutHeader = lines.join('\n').trim();
        const records = contentWithoutHeader.split(/(?=^[A-Z]\d{3}\t)/m);

        for (const record of records) {
            const trimmedRecord = record.trim();
            if (trimmedRecord === '') continue;

            const tabIndex = trimmedRecord.indexOf('\t');
            if (tabIndex === -1) continue;

            const customerId = trimmedRecord.substring(0, tabIndex).trim();
            let reportText = trimmedRecord.substring(tabIndex + 1).trim();

            if (reportText.startsWith('"') && reportText.endsWith('"')) {
                reportText = reportText.substring(1, reportText.length - 1);
            }
            reportMap.set(customerId, reportText);
        }
        log(`    - 成功解析并缓存了 ${reportMap.size} 条原始报告。`, 'DEBUG');
        originalReportsCache = reportMap;
        return reportMap;
    } catch (error) {
        log(`读取或解析原始报告文件失败: ${txtFilePath}`, 'WARN');
        return new Map();
    }
}


async function exportResultsToCsv() {
    log('=====================================================', 'HEADER');
    log('  🚀  乳腺结节核保结果导出工具 (V1.2.0 多行修复版)  🚀  ', 'HEADER');
    log('=====================================================', 'HEADER');

    const tenantPath = path.join(PROJECT_ROOT, 'Tenants', TENANT_ID);
    const outputsDir = path.join(tenantPath, 'outputs');
    const customerProfilesDir = path.join(tenantPath, 'inputs', 'customer_profiles');
    const schemaPath = path.join(tenantPath, 'inputs', 'project_inputs', 'breast_labeling_rules_schema.json');
    const exportsDir = path.join(__dirname, 'exports');
    const outputCsvPath = path.join(exportsDir, 'breast_nodule_underwriting_results.csv');

    try {
        await fs.mkdir(exportsDir, { recursive: true });
        log(`[1/5] 确保导出目录存在: ${path.relative(PROJECT_ROOT, exportsDir)}`, 'INFO');

        const [fieldNameMap, originalReports] = await Promise.all([
            loadFieldNameMap(schemaPath),
            getOriginalReportTextMap(customerProfilesDir) // <-- 核心修正：一次性加载所有原始报告
        ]);
        log(`[2/5] 加载字段中文名称映射和原始报告数据完成。`, 'INFO');

        const reportFiles = (await fs.readdir(outputsDir)).filter(file => file.startsWith('report_') && file.endsWith('.json'));

        if (reportFiles.length === 0) {
            log('在 outputs 目录中未找到任何 report json 文件。请先运行 build:all。', 'WARN');
            return;
        }
        log(`[3/5] 发现 ${reportFiles.length} 个结果文件，开始处理...`, 'INFO');

        const allResults = [];
        let labelHeaders = new Set();

        for (const file of reportFiles) {
            const filePath = path.join(outputsDir, file);
            const customerId = file.replace('report_', '').replace('.txt.json', '').replace('.json', '');
            
            try {
                const reportContent = JSON.parse(await fs.readFile(filePath, 'utf8'));
                const result = reportContent.result || reportContent;
                const labels = result?.labeled_output?.labeled_result?.labels;

                if (!labels) {
                    log(`文件 ${file} 中缺少 'labels' 数据，已跳过。`, 'WARN');
                    continue;
                }
                
                Object.keys(labels).forEach(key => labelHeaders.add(key));
                
                allResults.push({
                    'CustomerID': customerId,
                    'OriginalReport': originalReports.get(customerId) || '原始报告未找到', // <-- 核心修正：从缓存的Map中获取完整报告
                    ...labels
                });

            } catch (parseError) {
                log(`解析文件 ${file} 失败: ${parseError.message}`, 'FAIL');
            }
        }
        
        if (allResults.length === 0) {
            log('未能成功处理任何结果文件，导出中止。', 'FAIL');
            return;
        }

        const sortedLabelHeaderIds = Array.from(labelHeaders).sort();
        const finalHeaderIds = ['CustomerID', 'OriginalReport', ...sortedLabelHeaderIds];
        const chineseHeaders = finalHeaderIds.map(id => {
            if (id === 'CustomerID') return '客户ID';
            if (id === 'OriginalReport') return '报告原文';
            return fieldNameMap.get(id) || id;
        });

        log(`[4/5] 数据处理完成，将导出中文字段: ${chineseHeaders.join(', ')}`, 'INFO');

        const csvHeaderRow = chineseHeaders.join(',');
        const csvRows = allResults.map(res => toCsvRow(res, finalHeaderIds));
        const csvContent = '\uFEFF' + [csvHeaderRow, ...csvRows].join('\n');

        await fs.writeFile(outputCsvPath, csvContent, 'utf8');

        log(`[5/5] 导出成功！`, 'SUCCESS');
        log(`✅  ${allResults.length} 条记录已成功保存至: ${path.relative(PROJECT_ROOT, outputCsvPath)}`, 'SUCCESS');

    } catch (error) {
        if (error.code === 'ENOENT') {
            log(`错误：找不到目录。请确保 '${path.relative(PROJECT_ROOT, outputsDir)}' 目录存在并且包含结果文件。`, 'FAIL');
        } else {
            log(`导出过程中发生未知错误: ${error.message}`, 'FAIL');
            console.error(error);
        }
    }
}

exportResultsToCsv();
```

---

### **[引用文件] 路径**: `Test_Bench/exports/breast_nodule_underwriting_results.csv`

> _此文件类型被配置为仅引用，不包含具体内容。_

---

### **[代码文件 - 完整] 路径**: `Test_Bench/exports/review_summary.md`

```markdown
# AI质询汇总报告 (乳腺超声)

**生成时间**: 2025/11/6 19:30:26
**数据来源**: 30份乳腺超声报告

---

### **待处理问题清单 (按出现频率排序)**

#### 1. **问题: [margin] 描述为 "边缘欠清"**
- **出现频率**: 1次 (占总报告数 3.3%)
- **AI的困惑**: 报告原文使用了'边缘欠清'描述，根据现有SOP规则归类为'模糊'，但该术语的精确风险等级需要专家进一步确认。
- **AI的建议**: 请明确'边缘欠清'是否应维持'模糊'分类，或需要更细化的风险分级。
- **相关案例ID**: B010

---
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/factory_run.js`

```javascript
// 相对路径: Test_Bench/factory_run.js
// 版本号: 3.5.0
// 时间戳（北京时间）: 2024-05-28 12:45:00
// 代码功能简要描述: V3.5.0 诊断增强版。在scaffoldNewProject函数中加入了详细的路径日志和文件存在性检查，以彻底排查文件未按预期生成的问题。

const fs = require('fs').promises;
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const { Queue, QueueEvents } = require('bullmq');
const IORedis = require('ioredis');
const { v4: uuidv4 } = require('uuid');

const PROJECT_QUEUE_NAME = 'project-jobs';
const JOB_TIMEOUT = 600000;

const ROOT_DIR = path.resolve(__dirname, '..');
const FACTORY_TENANT_PATH = path.join(ROOT_DIR, 'Tenants', 'factory_service');
const BLUEPRINTS_DIR = path.join(ROOT_DIR, 'Blueprints');
const TENANTS_DIR = path.join(ROOT_DIR, 'Tenants');
const RECIPES_DIR = path.join(ROOT_DIR, 'Recipes');

const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m', DEBUG: '\x1b[90m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}] ${message}\x1b[0m`);
};

// --- [已完整恢复 v3.1.0] 原始的、久经考验的蓝图模板对象 ---
const TEMPLATES = {
    sop: (spec) => `# SOP: ${spec.name}
# 版本号: 1.0.0
# 功能: ${spec.description}

--- BLOCK: SOLVER_GUIDANCE ---

## 1. 核心使命
${spec.solver_profile.mission_statement}

## 2. 内容生成总纲
${spec.core_rules.map(rule => `*   ${rule}`).join('\n')}

## 3. 输出JSON结构 (MANDATORY)
你的所有输出，必须严格遵循以下JSON结构。
\`\`\`json
${spec.output_json_schema}
\`\`\`

--- END_BLOCK ---

--- BLOCK: VERIFIER_CHECKLIST ---

## 4. 审核清单 (CHECKS)
${spec.checklist_items.map((item, i) => `${i + 1}.  ${item}`).join('\n')}

## 5. 错误代码字典
| 错误代码 (Code) | 中文类型 (Type) |
|---|---|
${spec.error_codes.map(e => `| \`${e.code}\` | \`${e.type}\` |`).join('\n')}

## 6. 审核结论JSON结构 (MANDATORY)
你的审核结论必须严格遵循以下JSON格式。
\`\`\`json
{
  "issues": [
    {
      "error_code": "（请从上方字典选择）",
      "error_type": "（请从上方字典选择）",
      "field": "（问题所在的JSON字段路径）",
      "details": "（描述发现的具体问题）",
      "suggestion_for_solver": "（提供具体的修改建议）"
    }
  ]
}
\`\`\`

--- END_BLOCK ---
`,
    solver: (spec) => `# Solver: ${spec.solver_profile.role_name}

# 角色
${spec.solver_profile.mission_statement}

# 核心工作手册 (SOP)
{{SOP_SOLVER_GUIDANCE}}

# 核心输入信息
## 【客户的原始数据】
{{customer}}
## 【相关知识库】
{{knowledge}}
## 【业务规则】
{{rules}}

---
# 【最终指令】
严格遵循SOP，生成JSON格式的报告。立即以“{”开始你的回答。
`,
    verifier: (spec) => `# Verifier: ${spec.verifier_profile.role_name}

# 角色
${spec.verifier_profile.mission_statement}

# 核心校验规则 (SOP)
{{SOP_VERIFIER_CHECKLIST}}

# 待校验的提案
{{proposal}}

# 交叉验证数据
## 【客户的原始数据】
{{customer}}
## 【相关知识库】
{{knowledge}}
---
# 【最终指令】
严格对照SOP和交叉验证数据，审查提案。你的全部响应必须是且仅是SOP中指定的审核结论JSON对象。立即以“{”开始你的回答。
`
};

// --- [新增] 动态能力扫描 (已修复 .dotfile bug) ---
async function generatePlatformManifest() {
    log('[步骤 1/4] 动态扫描平台能力...', 'HEADER');
    const manifest = { blueprints: [] };
    const blueprintDirs = await fs.readdir(BLUEPRINTS_DIR, { withFileTypes: true });
    for (const dir of blueprintDirs) {
        if (dir.isDirectory() && !dir.name.startsWith('.')) {
            const blueprintName = dir.name;
            try {
                const sopPath = path.join(BLUEPRINTS_DIR, blueprintName, 'SOP.txt');
                const sopContent = await fs.readFile(sopPath, 'utf8');
                const solverTemplatePath = path.join(BLUEPRINTS_DIR, blueprintName, 'Solver.txt');
                const solverTemplate = await fs.readFile(solverTemplatePath, 'utf8');
                const descMatch = sopContent.match(/# 功能: (.*)/);
                const inputMatches = [...solverTemplate.matchAll(/{{(.*?)}}/g)];
                const inputs = [...new Set(inputMatches.map(m => m[1]))].filter(v => !v.startsWith('SOP_') && !v.includes('feedback') && !v.includes('proposal') && !v.includes('fs.readFile'));
                manifest.blueprints.push({ name: blueprintName, description: descMatch ? descMatch[1].trim() : '无描述', interface: { inputs } });
            } catch (e) {
                log(`扫描蓝图 '${blueprintName}' 失败，已跳过: ${e.message}`, 'WARN');
            }
        }
    }
    const manifestPath = path.join(FACTORY_TENANT_PATH, 'inputs', 'project_inputs', 'platform_manifest.json');
    await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
    log(`  ✅ 平台能力清单已生成并保存`, 'SUCCESS');
}

// --- [已恢复 v3.1.0] 原始的任务执行器 ---
async function runFactoryJob(queue, queueEvents, recipeName, customerFile) {
    log(`[步骤 2/4] 提交AI任务 (配方: '${recipeName}')...`, 'HEADER');
    const customerFilePath = path.join(FACTORY_TENANT_PATH, 'inputs', 'customer_profiles', customerFile);
    const customerContent = JSON.parse(await fs.readFile(customerFilePath, 'utf8'));

    if (recipeName === 'create_blueprint' && customerContent.new_blueprint_spec?.example_rules_schema_path) {
        const schemaPath = path.join(FACTORY_TENANT_PATH, 'inputs', customerContent.new_blueprint_spec.example_rules_schema_path);
        try {
            const schemaContent = await fs.readFile(schemaPath, 'utf8');
            customerContent.new_blueprint_spec.example_rules_schema_content = schemaContent;
            log('  - 已成功预加载并注入参考Schema文件内容。', 'INFO');
        } catch (e) {
            log(`  - 警告: 未能加载参考Schema文件: ${schemaPath}，将继续执行。`, 'WARN');
        }
    }

    const factoryPayload = {
        apiServiceName: 'factory_service',
        executionParams: { recipeName, tenantId: 'factory_service' },
        customerData: { type: 'json', content: customerContent },
        metadata: { source: 'factory_run.js' }
    };
    
    const job = await queue.add('process-project', factoryPayload, { jobId: uuidv4(), removeOnComplete: true, removeOnFail: 50 });
    log(`  - 任务已提交 (Job ID: ${job.id.substring(0,8)}...), 等待AI执行...`, 'INFO');
    const result = await job.waitUntilFinished(queueEvents, JOB_TIMEOUT);
    if (result && result.result) return result.result;
    throw new Error("AI任务执行失败或未返回有效结果。");
}

// --- [已完整恢复 v3.1.0] 原始的、功能完整的蓝图写入函数 ---
async function writeBlueprintFiles(result) {
    log('[步骤 3/4] 检测到【蓝图规格书】，执行蓝图创建流程...', 'HEADER');
    const blueprintPackage = result?.blueprint_package_json;
    if (!blueprintPackage) {
        log('诊断信息: 收到的完整 `result` 对象:', 'WARN');
        console.log(JSON.stringify(result, null, 2));
        throw new Error('从AI任务返回的结果中未能找到 `blueprint_package_json`。');
    }

    const spec = blueprintPackage.blueprint_core_spec;
    if (!spec) {
        log('诊断信息: 收到的 `blueprintPackage` 对象:', 'WARN');
        console.log(JSON.stringify(blueprintPackage, null, 2));
        throw new Error('从AI任务返回的结果中未能找到 `blueprint_core_spec`。');
    }

    const blueprintName = spec.name;
    const blueprintPath = path.join(BLUEPRINTS_DIR, blueprintName);
    await fs.mkdir(blueprintPath, { recursive: true });

    const filesToWrite = {
        'SOP.txt': TEMPLATES.sop(spec),
        'Solver.txt': TEMPLATES.solver(spec),
        'Verifier.txt': TEMPLATES.verifier(spec),
    };

    for (const [fileName, content] of Object.entries(filesToWrite)) {
        const fullPath = path.join(blueprintPath, fileName);
        await fs.writeFile(fullPath, content.trim(), 'utf8');
        log(`  ✅ 新蓝图文件已创建: ${path.relative(ROOT_DIR, fullPath)}`, 'SUCCESS');
    }
}

// --- [核心修正] 项目脚手架生成器，增加详细诊断日志 ---
async function scaffoldNewProject(plan) {
    log('[步骤 3/4] 检测到【项目规划图】，执行新工厂建造流程...', 'HEADER');
    if (!plan || typeof plan !== 'object') throw new Error('收到的项目规划图(plan)无效，不是一个对象。');
    if (!plan.pipeline_definition || typeof plan.pipeline_definition !== 'object') throw new Error('项目规划图中缺少关键的 `pipeline_definition` 对象。');

    const projectName = plan.new_project_name;
    if (!projectName || !/^[a-z0-9_]+$/.test(projectName)) throw new Error(`AI生成的项目名称 '${projectName}' 不符合规范。`);

    const tenantPath = path.join(TENANTS_DIR, projectName);
    log(`  [诊断] 租户根目录绝对路径: ${tenantPath}`, 'DEBUG');
    await fs.mkdir(tenantPath, { recursive: true });

    const dirsToCreate = ['inputs/customer_profiles', 'inputs/project_inputs/assets', 'outputs'];
    for (const dir of dirsToCreate) {
        const dirToCreatePath = path.join(tenantPath, dir);
        log(`  [诊断] 正在创建子目录: ${dirToCreatePath}`, 'DEBUG');
        await fs.mkdir(dirToCreatePath, { recursive: true });
    }

    let recipeMd = `---\nname: ${projectName.replace(/_/g, ' ')} 配方\nversion: 1.0\nowner: public\ndescription: "由 factory_service 自动生成的配方。"\nfinalOutput:\n${(plan.pipeline_definition.final_outputs || []).map(o => `  - ${o}`).join('\n')}\n---\n\n# 业务流程说明\n\n`;
    (plan.pipeline_definition.steps || []).forEach((step, i) => {
        const disclaimerInput = (step.inputs && typeof step.inputs.disclaimer_text === 'string') 
            ? `    - \`disclaimer_text\` 使用 \`${step.inputs.disclaimer_text}\`\n`
            : `    - \`disclaimer_text\` 使用 \`disclaimer\`\n`;

        let inputsString = Object.entries(step.inputs)
            .filter(([k]) => k !== 'disclaimer_text')
            .map(([k, v]) => `    - \`${k}\` 使用 \`${v}\``)
            .join('\n');
        
        if (Object.keys(step.inputs).includes('disclaimer_text')) {
            inputsString += '\n' + disclaimerInput.trim();
        }

        recipeMd += `## 第${i + 1}步: ${step.step_name}\n\n- **使用蓝图**: ${step.blueprint_name}\n- **输入**:\n${inputsString}\n- **输出**: 保存为 \`${step.output}\`\n\n`;
    });

    const recipePath = path.join(RECIPES_DIR, `${projectName}.md`);
    log(`  [诊断] 正在写入配方文件: ${recipePath}`, 'DEBUG');
    await fs.writeFile(recipePath, recipeMd, 'utf8');

    const disclaimerText = "本健康解读报告基于AI分析生成，仅供参考，不能替代专业医疗诊断。如有健康问题，请及时咨询专业医生。";

    const templateFiles = {
        'inputs/context.md': `# 上下文清单: ${projectName}\n\n## 业务资产\n\n- **客户原始报告 (customer)**: \`text\` \`来源: runtime_injection\`\n- **免责声明 (disclaimer)**: \`text\` \`路径: ./project_inputs/disclaimer.txt\``,
        'inputs/project_inputs/business_rules.txt': '# 定义业务规则',
        'inputs/project_inputs/knowledge_base.txt': '# 维护知识库',
        'inputs/project_inputs/disclaimer.txt': disclaimerText,
    };
    const createdFilePaths = [recipePath];
    for (const [file, content] of Object.entries(templateFiles)) {
        const filePath = path.join(tenantPath, file);
        log(`  [诊断] 正在写入模板文件: ${filePath}`, 'DEBUG');
        await fs.writeFile(filePath, content, 'utf8');
        createdFilePaths.push(filePath);
    }
    
    log(`  ✅ 新租户 '${projectName}' 脚手架搭建完毕。`, 'SUCCESS');
    
    log(`--- [诊断] 开始文件存在性检查 ---`, 'DEBUG');
    let allFilesExist = true;
    for(const p of createdFilePaths) {
        try {
            await fs.access(p);
            log(`    [检查通过] ✅ 文件存在: ${p}`, 'DEBUG');
        } catch (e) {
            log(`    [检查失败] ❌ 文件不存在: ${p}`, 'FAIL');
            allFilesExist = false;
        }
    }
    if (!allFilesExist) {
        throw new Error("文件系统检查失败，部分脚手架文件未能成功创建。请检查控制台日志和文件系统权限。");
    }
}


// --- [改造] 主函数/调度器 ---
async function main() {
    const args = process.argv.slice(2).reduce((acc, arg) => {
        const [key, value] = arg.split('='); acc[key.replace('--', '')] = value; return acc;
    }, {});
    if (!args.recipe || !args.customer) {
        log('用法: node factory_run.js --recipe=<recipe_name> --customer=<customer_file.json>', 'FAIL');
        process.exit(1);
    }
    
    log(`🏭 工厂服务启动 (V3.5.0)，配方: ${args.recipe}, 请求: ${args.customer}`, 'HEADER');
    
    const redisConnection = new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null });
    const projectQueue = new Queue(PROJECT_QUEUE_NAME, { connection: redisConnection });
    const projectQueueEvents = new QueueEvents(PROJECT_QUEUE_NAME, { connection: redisConnection });

    try {
        await generatePlatformManifest();
        const result = await runFactoryJob(projectQueue, projectQueueEvents, args.recipe, args.customer);
        
        log('--- [诊断信息] AI返回的完整结果 ---', 'WARN');
        console.log(JSON.stringify(result, null, 2));

        // --- 调度器核心逻辑 ---
        let plan = result.development_plan;

        if (plan && plan.development_plan) {
            log('  - [健壮性修正] 检测到AI返回了额外的嵌套层，已自动解包。', 'WARN');
            plan = plan.development_plan;
        }

        if (plan) {
            await scaffoldNewProject(plan);
        } else if (result.blueprint_package_json) {
            await writeBlueprintFiles(result);
        } else {
            throw new Error('AI返回的结果不包含可执行的指令 (development_plan 或 blueprint_package_json)。');
        }

        log(`[步骤 4/4] 自动化生产流程成功完成！`, 'HEADER');
        if (plan) {
            log(`✨✨✨ 新工厂 '${plan.new_project_name}' 已建成投产！ ✨✨✨`, 'SUCCESS');
        } else if (result.blueprint_package_json) {
            log(`✨✨✨ 新蓝图 '${result.blueprint_package_json.blueprint_core_spec.name}' 已成功注入平台！ ✨✨✨`, 'SUCCESS');
        }

    } catch (error) {
        log(`工厂执行过程中发生致命错误: ${error.message}`, 'FAIL');
        console.error(error.stack);
        process.exitCode = 1;
    } finally {
        await projectQueue.close();
        await projectQueueEvents.close();
        await redisConnection.quit();
    }
}

main();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/package.json`

```json
{
  "name": "v5-test-bench",
  "version": "1.6.0",
  "description": "Build and test tools for the QiuZhen V5.0 platform.",
  "private": true,
  "scripts": {
    "clean:workspace": "node clean_workspace.js",
    "clean:queues": "node clean_queues.js",
    "clean": "npm run clean:queues && npm run clean:workspace",
    "build:all": "npm run clean && node build_all.js",
    "render": "node renderer.js",
    "render:all": "node render_all.js",
    "factory:create-medical-labeler": "node factory_run.js --recipe=create_blueprint --customer=request_medical_labeler_v2.json",
    "factory:create-blueprint": "node factory_run.js --recipe=create_blueprint --customer=request_new_blueprint_example.json",
    "factory:create-project": "node factory_run.js --recipe=create_project_recipe --customer=request_medical_labeler_v2.json",
    "factory:create-breast-uw-project": "node factory_run.js --recipe=create_project_recipe --customer=request_breast_underwriting_project.json",
    "test:api:b2b-poster": "node api_v1_test_client.js"
  },
  "dependencies": {
    "axios": "^1.7.2",
    "bullmq": "^5.7.10",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "ioredis": "^5.4.1",
    "puppeteer": "^22.9.0",
    "rimraf": "^6.1.0",
    "serve-static": "^1.15.0",
    "uuid": "^9.0.1"
  }
}
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/refactor_recipes.js`

```javascript
// 相对路径: Test_Bench/refactor_recipes.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2024-06-01 11:30:00
// 代码功能简要描述: 自动化脚本，用于一次性重构和整合Recipes目录，将相似配方合并为标准模板，并更新测试清单。

const fs = require('fs').promises;
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const RECIPES_DIR = path.join(PROJECT_ROOT, 'Recipes');
const TEST_BENCH_DIR = path.join(PROJECT_ROOT, 'Test_Bench');

const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}]\x1b[0m ${message}`);
};

const newB2bRecipeContent = `---
name: B2B 销售物料生成配方
version: 2.0
owner: public
description: "一个通用的B2B销售流程，包含策略分析、营销物料生成和辅助销售工具生成三个阶段。"
finalOutput:
  - strategy_output
  - assets_output
  - tools_output
---

# 业务流程说明

## 第1步: StrategyAnalysis
- **使用蓝图**: analyze_customer_needs
- **辩论强度**: \`2\`
- **输入**:
    - \`customer\` 使用 \`customer\`
    - \`agent\` 使用 \`agent\`
    - \`knowledge\` 使用 \`knowledge\`
    - \`rules\` 使用 \`rules\`
    - \`compliance\` 使用 \`compliance\`
- **输出**: 保存为 \`strategy_output\`

## 第2步: AssetGeneration
- **使用蓝图**: generate_marketing_assets
- **辩论强度**: \`2\`
- **输入**:
    - \`strategy_result\` 使用 \`strategy_output\`
    - \`customer\` 使用 \`customer\`
    - \`agent\` 使用 \`agent\`
    - \`rules\` 使用 \`rules\`
    - \`compliance\` 使用 \`compliance\`
- **输出**: 保存为 \`assets_output\`

## 第3步: SalesToolGeneration
- **使用蓝图**: generate_sales_tools
- **辩论强度**: \`2\`
- **输入**:
    - \`strategy_result\` 使用 \`strategy_output\`
    - \`customer\` 使用 \`customer\`
    - \`rules\` 使用 \`rules\`
    - \`compliance\` 使用 \`compliance\`
- **输出**: 保存为 \`tools_output\`
`;

const newMedicalRecipeContent = `---
name: 医疗报告转播客配方
version: 2.0
owner: public
description: "一个标准的三步流程，将体检报告OCR文本转化为摘要、结构化解读和口语化播客脚本。"
finalOutput:
  - summary_output
  - interpretation_output
  - podcast_output
---

# 业务流程说明

## 第1步: SummaryGeneration
- **使用蓝图**: \`generate_report_summary\`
- **辩论强度**: \`2\`
- **输入**:
    - \`report_text\` 使用 \`report\`
- **输出**: 保存为 \`summary_output\`

## 第2步: InterpretationGeneration
- **使用蓝图**: \`generate_report_interpretation\`
- **辩论强度**: \`2\`
- **输入**:
    - \`summary_markdown\` 使用 \`summary_output\`
    - \`disclaimer_text\` 使用 \`disclaimer\`
- **输出**: 保存为 \`interpretation_output\`

## 第3步: PodcastGeneration
- **使用蓝图**: \`generate_podcast_script\`
- **辩论强度**: \`2\`
- **输入**:
    - \`summary_markdown\` 使用 \`summary_output\`
    - \`interpretation_json\` 使用 \`interpretation_output\`
- **输出**: 保存为 \`podcast_output\`
`;

const newTestManifestContent = [
    {
      "tenantId": "taikang_senior_community_poster",
      "recipeName": "b2c_poster_generation",
      "enabled": true
    },
    {
      "tenantId": "huatai_agent_poster",
      "recipeName": "b2c_poster_generation",
      "enabled": true
    },
    {
      "tenantId": "haola_poster_promo",
      "recipeName": "b2c_poster_generation",
      "enabled": true
    },
    {
      "tenantId": "haola_b2b_poster",
      "recipeName": "b2b_sales_material_generation",
      "enabled": true
    },
    {
      "tenantId": "report_podcast_service",
      "recipeName": "medical_report_to_podcast",
      "enabled": true
    },
    {
      "tenantId": "breast_nodule_underwriting",
      "recipeName": "breast_nodule_underwriting",
      "enabled": false
    }
];


async function main() {
    log('=====================================================', 'HEADER');
    log('    🚀  Recipes 目录自动化重构脚本启动  🚀     ', 'HEADER');
    log('=====================================================', 'HEADER');

    try {
        // --- 步骤 1: 创建归档目录 ---
        const archiveDir = path.join(RECIPES_DIR, '_archive');
        await fs.mkdir(archiveDir, { recursive: true });
        log(`[1/4] 归档目录 '${path.relative(PROJECT_ROOT, archiveDir)}' 已确保存在。`, 'INFO');

        // --- 步骤 2: 移动需要归档的旧配方 ---
        log('[2/4] 开始归档冗余的配方文件...', 'INFO');
        const filesToArchive = [
            'haola_b2b.md',
            'haola_poster.md',
            'huatai_agent.md',
            'report_podcast.md',
            'report_podcast_generation.md',
            'taikang_senior_community.md'
        ];

        for (const fileName of filesToArchive) {
            const sourcePath = path.join(RECIPES_DIR, fileName);
            const destPath = path.join(archiveDir, fileName);
            try {
                await fs.rename(sourcePath, destPath);
                log(`  - 已移动: ${fileName} -> _archive/${fileName}`, 'SUCCESS');
            } catch (error) {
                if (error.code === 'ENOENT') {
                    log(`  - 跳过: ${fileName} (文件不存在，可能已被归档)`, 'WARN');
                } else {
                    throw error;
                }
            }
        }
        log('归档操作完成。', 'SUCCESS');

        // --- 步骤 3: 创建新的标准化配方 ---
        log('\n[3/4] 开始创建新的标准化主配方...', 'INFO');
        const newRecipes = [
            { name: 'b2b_sales_material_generation.md', content: newB2bRecipeContent },
            { name: 'medical_report_to_podcast.md', content: newMedicalRecipeContent }
        ];

        for (const recipe of newRecipes) {
            const filePath = path.join(RECIPES_DIR, recipe.name);
            await fs.writeFile(filePath, recipe.content, 'utf8');
            log(`  - 已创建: ${recipe.name}`, 'SUCCESS');
        }
        log('新主配方创建完成。', 'SUCCESS');
        
        // --- 步骤 4: 更新 test_manifest.json ---
        const manifestPath = path.join(TEST_BENCH_DIR, 'test_manifest.json');
        await fs.writeFile(manifestPath, JSON.stringify(newTestManifestContent, null, 2), 'utf8');
        log(`\n[4/4] 测试清单 '${path.relative(PROJECT_ROOT, manifestPath)}' 已更新，指向新的主配方。`, 'SUCCESS');

        log('\n=====================================================', 'HEADER');
        log('✅  所有重构任务成功完成！ ✅', 'SUCCESS');
        log('=====================================================', 'HEADER');

    } catch (error) {
        log(`\n重构过程中发生致命错误: ${error.message}`, 'FAIL');
        console.error(error);
        process.exit(1);
    }
}

main();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/refactor_to_sop_centric.js`

```javascript
// 相对路径: Test_Bench/refactor_to_sop_centric.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-12 14:45:00
// 代码功能简要描述: “SOP中心化”架构迁移脚本。自动将旧的“目录式”蓝图结构，重构为新的“单文件SOP”结构，完成文件合并、重命名、内容重写和旧目录清理。

const fs = require('fs').promises;
const path = require('path');
const rimraf = require('rimraf');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const BLUEPRINTS_DIR = path.join(PROJECT_ROOT, 'Blueprints');

const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type.padEnd(7)}]\x1b[0m ${message}`);
};

const NEW_SOP_TEMPLATE = `// 相对路径: Blueprints/{{blueprintName}}.txt
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-12 14:45:00
// 代码功能简要描述: {{description}}

--- BLOCK: ROLE_AND_MISSION ---
{{role_and_mission}}

--- BLOCK: INPUT_PARAMETERS ---
# 输入参数清单
{{input_parameters}}

--- BLOCK: OUTPUT_SPECIFICATION ---
{{output_specification}}

--- BLOCK: CORE_GENERATION_RULES ---
{{core_generation_rules}}

--- BLOCK: VERIFIER_CHECKLIST ---
{{verifier_checklist}}
`;

async function main() {
    log('=====================================================', 'HEADER');
    log(' 🚀  “SOP中心化”架构迁移脚本 v1.0.0 启动  🚀', 'HEADER');
    log('=====================================================', 'HEADER');
    log('此脚本将重构 Blueprints 目录，请确保已备份！', 'WARN');

    try {
        const blueprintDirs = await fs.readdir(BLUEPRINTS_DIR, { withFileTypes: true });
        const directoriesToProcess = blueprintDirs.filter(d => d.isDirectory() && !d.name.startsWith('_'));

        log(`发现 ${directoriesToProcess.length} 个蓝图需要迁移...`, 'INFO');

        for (const dir of directoriesToProcess) {
            const blueprintName = dir.name;
            const blueprintPath = path.join(BLUEPRINTS_DIR, blueprintName);
            log(`\n--- 正在处理: ${blueprintName} ---`, 'INFO');

            try {
                // 1. 读取所有旧文件内容
                const sopPath = path.join(blueprintPath, 'SOP.txt');
                const solverPath = path.join(blueprintPath, 'Solver.txt');
                
                const [sopContent, solverContent] = await Promise.all([
                    fs.readFile(sopPath, 'utf8'),
                    fs.readFile(solverPath, 'utf8'),
                ]);

                // 2. 从旧文件中提取所需信息
                const descriptionMatch = sopContent.match(/# 功能: (.*)/);
                const description = descriptionMatch ? descriptionMatch[1].trim() : `蓝图 ${blueprintName} 的功能描述。`;

                const roleMatch = solverContent.match(/# 角色\s*([\s\S]*?)(?=\s*# 核心工作手册|$)/s);
                const role_and_mission = roleMatch ? roleMatch[1].trim() : `# 角色与使命\n你是一名专业的AI助手。`;

                const inputMatches = [...solverContent.matchAll(/{{(.*?)}}/g)];
                const inputs = [...new Set(inputMatches.map(m => m[1].trim()))]
                    .filter(v => !v.startsWith('SOP_') && !v.includes('feedback') && !v.includes('proposal') && !v.includes('fs.readFile'));
                const input_parameters = inputs.map(input => `*   \`{{${input}}}\`: [请填写对'${input}'参数的描述]`).join('\n');

                const outputSpecMatch = sopContent.match(/--- BLOCK: SOLVER_GUIDANCE ---\s*([\s\S]*?)--- END_BLOCK ---/s);
                const output_specification = outputSpecMatch ? outputSpecMatch[1].replace(/## 1. 核心使命[\s\S]*?## 2. 内容生成总纲/, '## 1. 输出规格说明').replace(/## 2. 内容生成总纲[\s\S]*?## 3. 输出JSON结构/, '## 2. 输出JSON结构').trim() : '# 输出规格说明\n[请在此处定义输出结构]';
                
                const coreRulesMatch = outputSpecMatch ? outputSpecMatch[1].match(/## 2. 内容生成总纲\s*([\s\S]*?)(?=## 3.|$)/s) : null;
                const core_generation_rules = coreRulesMatch ? coreRulesMatch[1].trim() : '*   [请在此处定义核心生成规则]';
                
                const verifierChecklistMatch = sopContent.match(/--- BLOCK: VERIFIER_CHECKLIST ---\s*([\s\S]*?)--- END_BLOCK ---/s);
                const verifier_checklist = verifierChecklistMatch ? verifierChecklistMatch[1].trim() : '# 审核清单\n[请在此处定义审核规则]';

                // 3. 组装新的SOP文件内容
                let newSopContent = NEW_SOP_TEMPLATE
                    .replace('{{blueprintName}}', blueprintName)
                    .replace('{{description}}', description)
                    .replace('{{role_and_mission}}', role_and_mission)
                    .replace('{{input_parameters}}', input_parameters || '# (无明确输入参数)')
                    .replace('{{output_specification}}', output_specification)
                    .replace('{{core_generation_rules}}', core_generation_rules)
                    .replace('{{verifier_checklist}}', verifier_checklist);

                // 4. 写入新文件
                const newSopPath = path.join(BLUEPRINTS_DIR, `${blueprintName}.txt`);
                await fs.writeFile(newSopPath, newSopContent, 'utf8');
                log(`✅  新SOP文件已创建: ${path.relative(PROJECT_ROOT, newSopPath)}`, 'SUCCESS');

                // 5. 删除旧目录
                await new Promise((resolve, reject) => {
                    rimraf(blueprintPath, (err) => {
                        if (err) return reject(err);
                        resolve();
                    });
                });
                log(`🗑️  旧目录已删除: ${path.relative(PROJECT_ROOT, blueprintPath)}`, 'SUCCESS');

            } catch (error) {
                log(`处理 ${blueprintName} 失败: ${error.message}`, 'FAIL');
                console.error(error);
            }
        }

        log('\n=====================================================', 'HEADER');
        log('✅  所有蓝图已成功迁移到“SOP中心化”架构！ ✅', 'SUCCESS');
        log('=====================================================', 'HEADER');

    } catch (error) {
        log(`迁移过程中发生致命错误: ${error.message}`, 'FAIL');
        console.error(error);
        process.exit(1);
    }
}

main();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/render_all.js`

```javascript
// 相对路径: Test_Bench/render_all.js
// 版本号: 1.1.0
// 时间戳（北京时间）: 2024-06-02 19:00:00
// 代码功能简要描述: V1.1.0 清晰度增强版。增加了启动日志，明确指出脚本将根据test_manifest.json的内容执行渲染，消除了因文件名“render_all”可能引起的误解。

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(__dirname, 'test_manifest.json');
const RENDERER_PATH = path.join(__dirname, 'renderer.js');
const TENANTS_DIR = path.join(PROJECT_ROOT, 'Tenants');

const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}]\x1b[0m ${message}`);
};

async function renderAll() {
    log('=====================================================', 'HEADER');
    log('    🚀  LLM Projects V4.1 批量渲染流程启动  🚀     ', 'HEADER');
    log('=====================================================', 'HEADER');

    // [核心修正] 增加明确的日志，说明其工作模式
    log(`将严格按照 '${path.relative(PROJECT_ROOT, MANIFEST_PATH)}' 中的配置执行渲染...`, 'INFO');


    let renderedCount = 0;
    let skippedCount = 0;

    try {
        const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));

        for (const project of manifest) {
            if (!project.enabled) {
                log(`\n--- 项目 [${project.tenantId}] 在清单中被禁用，已跳过 ---`, 'WARN');
                continue;
            }

            const tenantId = project.tenantId;
            log(`\n--- 正在扫描租户: [${tenantId}] ---`, 'INFO');
            const outputDir = path.join(TENANTS_DIR, tenantId, 'outputs');

            try {
                const files = await fs.readdir(outputDir);
                const reportFiles = files.filter(f => f.startsWith('report_') && f.endsWith('.json'));

                if (reportFiles.length === 0) {
                    log('未发现需要渲染的 .json 报告，已跳过。', 'WARN');
                    continue;
                }

                for (const reportFile of reportFiles) {
                    const customerFile = reportFile.replace('report_', '');
                    log(`  ▶️  开始渲染: ${customerFile}`, 'INFO');

                    try {
                        execSync(`node "${RENDERER_PATH}" --tenantId=${tenantId} --customerFile=${customerFile}`, { stdio: 'inherit' });
                        renderedCount++;
                    } catch (renderError) {
                        log(`  ❌  渲染失败: ${customerFile}`, 'FAIL');
                        console.error(`      失败原因: ${renderError.message}`);
                        skippedCount++;
                    }
                }
            } catch (error) {
                if (error.code === 'ENOENT') {
                    log(`'outputs' 目录不存在，已跳过。`, 'WARN');
                } else {
                    log(`扫描租户 [${tenantId}] 的 outputs 目录失败: ${error.message}`, 'FAIL');
                }
                const customerProfilesDir = path.join(TENANTS_DIR, tenantId, 'inputs', 'customer_profiles');
                try {
                    const profiles = await fs.readdir(customerProfilesDir);
                    skippedCount += profiles.length;
                } catch (e) {
                    // ignore if customer_profiles doesn't exist either
                }
            }
        }
    } catch (error) {
        log(`执行批量渲染时发生致命错误: ${error.message}`, 'FAIL');
        console.error(error);
        process.exit(1);
    }

    log('\n=====================================================', 'HEADER');
    log('                      渲染总结报告                     ', 'HEADER');
    log('=====================================================', 'HEADER');
    const totalCount = renderedCount + skippedCount;
    log(`清单内任务总计: ${totalCount} 个 | 成功渲染: ${renderedCount} 个 | 跳过/失败: ${skippedCount} 个`, skippedCount > 0 ? 'WARN' : 'SUCCESS');
    log('-----------------------------------------------------', 'HEADER');
}

renderAll();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/renderer.js`

```javascript
// 相对路径: Test_Bench/renderer.js
// 版本号: 5.0.0
// 时间戳（北京时间）: 2025-11-08 10:44:00
// 代码功能简要描述: V5.0.0 语义化渲染修复版。通过为<p>标签添加CSS margin来控制段落间距，并移除了导致渲染不一致的white-space: pre-line属性，确保了网页预览与最终截图的视觉效果完全一致。

const fs = require('fs').promises;
const path = require('path');
const puppeteer = require('puppeteer');
const express = require('express');
const serveStatic = require('serve-static');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const {
    renderTextWithFormatting,
    parseKnowledgeBase,
    copyAssets
} = require(path.join(PROJECT_ROOT, 'Project_Worker/src/utils/rendering.helpers.js'));

const args = process.argv.slice(2).reduce((acc, arg) => {
    const [key, value] = arg.split('=');
    if (key && value) acc[key.replace('--', '')] = value;
    return acc;
}, {});

const { tenantId, customerFile } = args;

if (!tenantId || !customerFile) {
    console.error('❌ 错误: --tenantId=<tenant_id> 和 --customerFile=<customer_file_name> 参数是必需的。');
    process.exit(1);
}

const SERVER_PORT = 8888;

// [核心修正] 更新硬编码的CSS，移除 white-space: pre-line; 并添加 p 标签的样式
const POSTER_STYLES = `
    * { box-sizing: border-box; } body { margin: 0; font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; }
    .poster-visual-card { border-radius: 8px; overflow: hidden; box-shadow: 0 5px 20px rgba(0,0,0,0.1); display: flex; flex-direction: column; width: 100%; } .poster-image-area { width: 100%; padding-top: 56.25%; position: relative; background-size: cover; background-position: center; background-repeat: no-repeat; /* background-image is set inline */ } .poster-service-on-image { position: absolute; top: 0; left: 0; padding: 12px 15px; background: linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 70%); border-bottom-right-radius: 10px; } .poster-service-on-image span { font-size: 13px; font-weight: 500; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,0.5); } .poster-title-on-image { position: absolute; bottom: 0; left: 0; right: 0; padding: 15px; color: #fff; font-size: 20px; font-weight: 600; margin: 0; line-height: 1.3; text-shadow: 0 1px 3px rgba(0,0,0,0.5); } .poster-content-area { flex-grow: 1; padding: 20px; color: #fff; position: relative; display: flex; flex-direction: column; } .poster-content-area strong, .highlight { font-weight: 600; } .poster-text-body { margin-bottom: 15px; flex-grow: 1; } .poster-story, .poster-quote { text-shadow: 0 1px 2px rgba(0,0,0,0.2); } .poster-story { font-size: 14px; line-height: 1.7; }
    .poster-story p { margin: 0 0 0.8em 0; } .poster-story p:last-child { margin-bottom: 0; }
    .poster-quote { font-size: 16px; font-weight: 600; border-left: 3px solid rgba(255,255,255,0.7); padding-left: 10px; font-style: italic; margin-top: 15px; } .poster-footer-new { margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2); } .footer-cta { font-size: 15px; font-weight: 600; margin-bottom: 8px; } .footer-signature-group { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; } .footer-signature { font-size: 13px; opacity: 0.8; } .ai-artist-credit { font-size: 10px; opacity: 0.6; }
    .theme-premium { background: linear-gradient(45deg, #2c3e50, #34495e); } .theme-warm { background: linear-gradient(45deg, #e67e22, #d35400); } .theme-vibrant { background: linear-gradient(45deg, #16a085, #1abc9c); } .theme-tech { background: linear-gradient(45deg, #2980b9, #3498db); } .theme-fresh { background: linear-gradient(45deg, #27ae60, #2ecc71); }
`;


async function renderPosterImage(posterHtml, outputPath) {
    let browser = null;
    try {
        browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
        const page = await browser.newPage();
        
        await page.setViewport({ width: 320, height: 800, deviceScaleFactor: 2 }); 
        
        await page.setContent(posterHtml, { waitUntil: 'networkidle0' });

        const element = await page.$('.poster-visual-card');
        if (element) {
            await new Promise(resolve => setTimeout(resolve, 300));
            await element.screenshot({ path: outputPath, omitBackground: true });
            console.log(`  🖼️  [图片] 已成功生成海报: ${path.basename(outputPath)}`);
        }
    } catch (error) {
        console.error(`❌ 生成海报图片失败: ${outputPath}`, error);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

function renderStrategySection(data) {
    if (!data) return '';
    const d = data.phase_1_strategy_output || data;
    if (!d || !d.solution_mapping) return '';
    const solutionsHtml = (d.solution_mapping || []).map(item => `<div class="insight-item"><h4>${renderTextWithFormatting(item.customer_need)}</h4><p><strong>解决方案:</strong> ${renderTextWithFormatting(item.proposed_solution)}</p><div class="preserve-lines">${renderTextWithFormatting(item.value_proposition)}</div></div>`).join('');
    return `<div class="module-section"><h2><i class="fas fa-lightbulb"></i> 整体营销策略</h2><div class="insight-item" style="background: var(--primary-color); color: white;"><div class="preserve-lines" style="font-size: 16px;">${renderTextWithFormatting(d.marketing_strategy?.overall_suggestion)}</div></div></div><div class="module-section"><h2><i class="fas fa-puzzle-piece"></i> 解决方案匹配</h2><div class="insight-grid">${solutionsHtml}</div></div><div class="module-section"><h2><i class="fas fa-user-magnifying-glass"></i> 客户洞察分析</h2><div class="insight-grid"><div class="insight-item"><h4>生活方式洞察</h4><div class="preserve-lines">${renderTextWithFormatting(d.lifestyle_insight?.lifestyle_summary)}</div><div class="preserve-lines">${renderTextWithFormatting(d.lifestyle_insight?.lifestyle_evidence)}</div></div><div class="insight-item"><h4>核心痛点/焦虑分析</h4><div class="preserve-lines">${renderTextWithFormatting(d.pain_point_analysis?.core_anxiety_summary)}</div><div class="preserve-lines">${renderTextWithFormatting(d.pain_point_analysis?.core_anxiety_evidence)}</div></div></div></div>`;
}

function createPosterContentHtml(material) {
    return `
        <div class="poster-text-body">
            <div class="poster-story">${renderTextWithFormatting(material.poster_story)}</div>
            <div class="poster-quote">“${renderTextWithFormatting(material.poster_quote)}”</div>
        </div>
        <div class="poster-footer-new">
            <div class="footer-cta">${renderTextWithFormatting(material.poster_call_to_action)}</div>
            <div class="footer-signature-group">
                <div class="footer-signature">— ${material.poster_signature}</div>
                <div class="ai-artist-credit">由 好啦AI助手生成</div>
            </div>
        </div>`;
}

function renderToolsSection(data) {
    if (!data) return '';
    const d = data.phase_3_tools_output || data;
    if (!d || typeof d !== 'object' || Object.keys(d).length === 0) return '';

    const agenda = d.meeting_agenda ? `
        <div class="tool-card">
            <h4><i class="fas fa-calendar-check"></i> 建议会议议程</h4>
            <p><strong>目标:</strong> ${renderTextWithFormatting(d.meeting_agenda.objective)}</p>
            <ul>${(d.meeting_agenda.agenda_points || []).map(p => `<li>${renderTextWithFormatting(p)}</li>`).join('')}</ul>
        </div>` : '';

    const talkingPoints = d.key_talking_points && d.key_talking_points.length > 0 ? `
        <div class="tool-card">
            <h4><i class="fas fa-bullhorn"></i> 关键沟通要点</h4>
            <ul>${d.key_talking_points.map(p => `<li>${renderTextWithFormatting(p)}</li>`).join('')}</ul>
        </div>` : '';

    const email = d.follow_up_email_draft ? `
        <div class="tool-card email-draft">
            <h4><i class="fas fa-envelope"></i> 跟进邮件草稿</h4>
            <div class="email-body">
                <p><strong>主题:</strong> ${renderTextWithFormatting(d.follow_up_email_draft.subject)}</p>
                <hr>
                <div class="preserve-lines">${renderTextWithFormatting(d.follow_up_email_draft.body)}</div>
            </div>
        </div>` : '';

    const spin = d.spin_selling_questions ? `
        <div class="tool-card">
            <h4><i class="fas fa-question-circle"></i> SPIN 引导式提问</h4>
            <div class="spin-grid">
                <div class="spin-card"><h5>背景问题 (Situation)</h5><ul>${(d.spin_selling_questions.situation_questions || []).map(q => `<li>${renderTextWithFormatting(q)}</li>`).join('')}</ul></div>
                <div class="spin-card"><h5>难题问题 (Problem)</h5><ul>${(d.spin_selling_questions.problem_questions || []).map(q => `<li>${renderTextWithFormatting(q)}</li>`).join('')}</ul></div>
                <div class="spin-card"><h5>暗示问题 (Implication)</h5><ul>${(d.spin_selling_questions.implication_questions || []).map(q => `<li>${renderTextWithFormatting(q)}</li>`).join('')}</ul></div>
                <div class="spin-card"><h5>需求效益问题 (Need-Payoff)</h5><ul>${(d.spin_selling_questions.need_payoff_questions || []).map(q => `<li>${renderTextWithFormatting(q)}</li>`).join('')}</ul></div>
            </div>
        </div>` : '';

    return `<div class="module-section">
                <h2><i class="fas fa-tools"></i> 辅助销售工具</h2>
                <div class="tools-layout">
                    ${agenda}
                    ${talkingPoints}
                    ${email}
                    ${spin}
                </div>
            </div>`;
}


async function main() {
    console.log(`[中央渲染服务 V5.0.0] 启动...`);
    console.log(`  - 租户: ${tenantId}`);
    console.log(`  - 客户: ${customerFile}`);
    
    let server = null;
    
    try {
        const tenantDir = path.join(PROJECT_ROOT, 'Tenants', tenantId);
        const outputDir = path.join(tenantDir, 'outputs');
        
        const app = express();
        app.use(serveStatic(outputDir));
        
        const reportJsonPath = path.join(outputDir, `report_${customerFile}`);
        const outputPath = reportJsonPath.replace('.json', '.html');
        
        const [jsonData, template] = await Promise.all([
            fs.readFile(reportJsonPath, 'utf8'),
            fs.readFile(path.join(__dirname, 'templates', 'report.html'), 'utf8')
        ]);
        const reportData = JSON.parse(jsonData);
        const resultData = reportData.result || reportData;

        let customerName = resultData.customer_name || resultData.customer_id || customerFile.replace(/\.(json|txt)$/, '');
        
        const knowledgeBasePath = path.join(tenantDir, 'inputs', 'project_inputs', 'knowledge_base.txt');
        const serviceVisualsMap = parseKnowledgeBase(await fs.readFile(knowledgeBasePath, 'utf8').catch(() => ''));

        const assetsData = resultData['营销物料产出'] || resultData.assets_output;
        const strategyData = resultData['策略分析结果'] || resultData.strategy_output;
        const toolsData = resultData['辅助销售工具产出'] || resultData.tools_output;

        const materials = (assetsData?.phase_2_assets_output || assetsData)?.wechat_poster_and_script || [];
        
        await copyAssets(materials, serviceVisualsMap, path.join(tenantDir, 'inputs'), outputDir);
        
        await new Promise(resolve => {
            server = app.listen(SERVER_PORT, () => {
                console.log(`  [诊断] 本地图片服务器已在 http://localhost:${SERVER_PORT} 启动 (根目录: ${path.relative(PROJECT_ROOT, outputDir)})`);
                resolve();
            });
        });
        
        let assetsHtml = '';
        const imageGenerationTasks = [];

        for (const [index, material] of materials.entries()) {
            const visualInfo = serviceVisualsMap.get(material.related_service_name) || { theme: 'theme-premium', image: null };
            
            const reportImageUrl = visualInfo.image ? `./assets/${visualInfo.image}` : '';
            const posterCardHtmlForReport = `
                <div class="poster-visual-card">
                    <div class="poster-image-area" style="--poster-bg-image: url('${reportImageUrl}');">
                        <div class="poster-service-on-image"><span>${material.related_service_name}</span></div>
                        <h3 class="poster-title-on-image">${material.poster_title}</h3>
                    </div>
                    <div class="poster-content-area ${visualInfo.theme}">${createPosterContentHtml(material)}</div>
                </div>`;
            
            const puppeteerImageUrl = visualInfo.image ? `http://localhost:${SERVER_PORT}/assets/${visualInfo.image}` : '';
            const directImageStyle = `background-image: linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.1) 30%, transparent 50%), url('${puppeteerImageUrl}');`;
            
            const posterCardHtmlForPuppeteer = `
                <div class="poster-visual-card">
                    <div class="poster-image-area" style="${directImageStyle}">
                        <div class="poster-service-on-image"><span>${material.related_service_name}</span></div>
                        <h3 class="poster-title-on-image">${material.poster_title}</h3>
                    </div>
                    <div class="poster-content-area ${visualInfo.theme}">${createPosterContentHtml(material)}</div>
                </div>`;

            const fullHtmlForPuppeteer = `<!DOCTYPE html><html><head><style>${POSTER_STYLES}</style></head><body>${posterCardHtmlForPuppeteer}</body></html>`;

            const imageFilename = `poster_${customerName.replace(/[\\/:*?"<>|]/g, '_')}_${index + 1}_${material.related_service_name.replace(/[\\/:*?"<>|]/g, '_')}.png`;
            const imageOutputPath = path.join(outputDir, imageFilename);
            
            imageGenerationTasks.push(renderPosterImage(fullHtmlForPuppeteer, imageOutputPath));
            
            const downloadButtonHtml = `<a href="./${imageFilename}" download="${imageFilename}" class="btn"><i class="fas fa-camera-retro"></i> 下载海报图片</a>`;

            assetsHtml += `
                <div class="material-group">
                    <div class="poster-package">${posterCardHtmlForReport}<div class="actions">${downloadButtonHtml}</div></div>
                    <div class="script-card"><h4><i class="fas fa-feather-alt"></i> 配套转发话术</h4><div class="script-content preserve-lines">${renderTextWithFormatting(material.forwarding_script)}</div><div class="actions"><button class="btn" onclick="copyScript(this)"><i class="fas fa-copy"></i> 复制转发话术</button></div></div>
                </div>`;
        }
        
        const finalAssetsHtml = materials.length > 0
            ? `<div class="module-section"><h2><i class="fab fa-weixin"></i> 微信海报与话术</h2><div class="materials-container">${assetsHtml}</div></div>`
            : '';

        let finalHtml = template.replace(/{{customer_name}}/g, customerName)
                                .replace('{{STRATEGY_OUTPUT_SECTION}}', renderStrategySection(strategyData) || '')
                                .replace('{{ASSETS_OUTPUT_SECTION}}', finalAssetsHtml)
                                .replace('{{TOOLS_OUTPUT_SECTION}}', renderToolsSection(toolsData) || '');
        
        await fs.writeFile(outputPath, finalHtml, 'utf8');
        console.log(`✅ [报告] 已成功渲染至: ${path.relative(PROJECT_ROOT, outputPath)}`);
        
        if (imageGenerationTasks.length > 0) {
            console.log(`--- 开始自动化生成海报图片 ---`);
            await Promise.all(imageGenerationTasks);
            console.log(`--- 海报图片生成完毕 ---`);
        }

    } catch (error) {
        console.error('❌ 渲染失败:', error);
        process.exit(1);
    } finally {
        if (server) {
            await new Promise(resolve => server.close(resolve));
            console.log('  [诊断] 本地图片服务器已关闭');
        }
    }
}

main();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/scaffold_structuring_service.js`

```javascript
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
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/summarize_review_flags.js`

```javascript
// 相对路径: Test_Bench/summarize_review_flags.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-06 17:00:00
// 代码功能简要描述: 批处理脚本，用于扫描指定租户的所有JSON产出，提取其中由AI上报的“不确定性标记”(review_flags)，并生成一份去重、排序、格式化的Markdown汇总报告，供专家决策。

const fs = require('fs').promises;
const path = require('path');

// --- 配置区 ---
const TENANT_ID = 'breast_nodule_underwriting';
// --- 结束配置 ---

const PROJECT_ROOT = path.resolve(__dirname, '..');

const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}]\x1b[0m ${message}`);
};

async function summarizeFlags() {
    log('=====================================================', 'HEADER');
    log('  🔍  AI 质询汇总报告生成器 v1.0.0 启动  🔍  ', 'HEADER');
    log('=====================================================', 'HEADER');

    const outputsDir = path.join(PROJECT_ROOT, 'Tenants', TENANT_ID, 'outputs');
    const exportsDir = path.join(__dirname, 'exports');
    const summaryOutputPath = path.join(exportsDir, 'review_summary.md');

    try {
        await fs.mkdir(exportsDir, { recursive: true });

        const reportFiles = (await fs.readdir(outputsDir)).filter(file => file.startsWith('report_') && file.endsWith('.json'));

        if (reportFiles.length === 0) {
            log(`在 '${TENANT_ID}' 的 outputs 目录中未找到任何报告文件。请先运行 build:all。`, 'WARN');
            return;
        }
        log(`[1/4] 发现 ${reportFiles.length} 份报告，开始提取质询标记...`, 'INFO');

        const allFlags = [];
        for (const file of reportFiles) {
            const filePath = path.join(outputsDir, file);
            const customerId = file.replace('report_', '').replace('.txt.json', '').replace('.json', '');
            
            try {
                const reportContent = JSON.parse(await fs.readFile(filePath, 'utf8'));
                const flags = reportContent.result?.labeled_output?.labeled_result?.review_flags;
                if (flags && Array.isArray(flags) && flags.length > 0) {
                    flags.forEach(flag => {
                        allFlags.push({ ...flag, customerId });
                    });
                }
            } catch (e) {
                log(`解析文件 ${file} 失败，已跳过: ${e.message}`, 'WARN');
            }
        }

        if (allFlags.length === 0) {
            log('所有报告均未包含质询标记，无需生成汇总报告。', 'SUCCESS');
            return;
        }
        log(`[2/4] 共提取到 ${allFlags.length} 条原始质询标记，开始汇总去重...`, 'INFO');

        const summary = new Map();
        for (const flag of allFlags) {
            const key = `[${flag.field}] - "${flag.original_text}"`;
            if (!summary.has(key)) {
                summary.set(key, {
                    count: 0,
                    field: flag.field,
                    original_text: flag.original_text,
                    reason: flag.reason,
                    suggestion: flag.suggestion,
                    case_ids: new Set()
                });
            }
            const entry = summary.get(key);
            entry.count++;
            entry.case_ids.add(flag.customerId);
        }

        const sortedSummary = Array.from(summary.values()).sort((a, b) => b.count - a.count);
        log(`[3/4] 汇总为 ${sortedSummary.length} 个独立问题，开始生成Markdown报告...`, 'INFO');

        let markdownContent = `# AI质询汇总报告 (乳腺超声)\n\n`;
        markdownContent += `**生成时间**: ${new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false })}\n`;
        markdownContent += `**数据来源**: ${reportFiles.length}份乳腺超声报告\n\n---\n\n`;
        markdownContent += `### **待处理问题清单 (按出现频率排序)**\n\n`;

        sortedSummary.forEach((item, index) => {
            const caseIdsSample = Array.from(item.case_ids).slice(0, 5).join(', ');
            markdownContent += `#### ${index + 1}. **问题: [${item.field}] 描述为 "${item.original_text}"**\n`;
            markdownContent += `- **出现频率**: ${item.count}次 (占总报告数 ${(item.count / reportFiles.length * 100).toFixed(1)}%)\n`;
            markdownContent += `- **AI的困惑**: ${item.reason}\n`;
            markdownContent += `- **AI的建议**: ${item.suggestion}\n`;
            markdownContent += `- **相关案例ID**: ${caseIdsSample}${item.case_ids.size > 5 ? ', ...' : ''}\n\n---\n\n`;
        });

        await fs.writeFile(summaryOutputPath, markdownContent, 'utf8');
        log(`[4/4] 汇总报告生成完毕！`, 'SUCCESS');
        log(`✅  报告已保存至: ${path.relative(PROJECT_ROOT, summaryOutputPath)}`, 'SUCCESS');

    } catch (error) {
        log(`生成汇总报告时发生错误: ${error.message}`, 'FAIL');
        console.error(error);
    }
}

summarizeFlags();
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/templates/report.html`

```html
<!-- 相对路径: Test_Bench/templates/report.html -->
<!-- 版本号: 1.3.0 -->
<!-- 时间戳（北京时间）: 2025-11-08 10:44:00 -->
<!-- 代码功能简要描述: V1.3.0 语义化渲染同步版。同步更新了CSS样式，使用p标签的margin来控制海报故事的段落间距，并移除了white-space: pre-line属性，确保与Puppeteer截图器的渲染逻辑完全一致。 -->
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{customer_name}} 专属策略报告</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>
    <style>
        :root { --primary-color: #3a5a78; --secondary-color: #eef2f6; --accent-color: #5a82ac; --text-color: #333; --light-bg: #f8fafc; --border-color: #d1dceb; --shadow: 0 4px 15px rgba(58, 90, 120, 0.1); } * { box-sizing: border-box; } body { font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; background-color: var(--light-bg); color: var(--text-color); line-height: 1.7; margin: 0; padding: 20px; } .container { max-width: 900px; margin: 0 auto; background-color: #fff; border-radius: 8px; box-shadow: var(--shadow); border: 1px solid var(--border-color); overflow: hidden; } .header { background-color: var(--primary-color); color: #fff; padding: 25px 30px; text-align: center; } h1 { margin: 0; font-size: 24px; font-weight: 600; } .module-section { padding: 25px 30px; border-bottom: 1px solid var(--border-color); } .module-section:last-child { border-bottom: none; } h2 { font-size: 20px; color: var(--primary-color); margin: 0 0 20px; display: flex; align-items: center; gap: 10px; } .highlight { background-color: rgba(90, 130, 172, 0.15); padding: 2px 5px; border-radius: 3px; font-weight: 500; } .preserve-lines { white-space: pre-line; } .insight-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; } .insight-item { background: var(--secondary-color); padding: 15px; border-radius: 6px; } .insight-item h4 { margin: 0 0 10px; color: var(--accent-color); font-size: 16px; } .insight-item ul { padding-left: 20px; margin: 0; } .materials-container { display: flex; flex-direction: column; gap: 30px; } .material-group { display: grid; grid-template-columns: 1fr; gap: 25px; align-items: start; } @media (min-width: 800px) { .material-group { grid-template-columns: 320px 1fr; } } .poster-package { width: 100%; max-width: 320px; margin: 0 auto; } .poster-visual-card { border-radius: 8px; overflow: hidden; box-shadow: 0 5px 20px rgba(0,0,0,0.1); display: flex; flex-direction: column; width: 100%; } .poster-image-area { width: 100%; padding-top: 56.25%; position: relative; background-size: cover; background-position: center; background-repeat: no-repeat; background-image: linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.1) 30%, transparent 50%), var(--poster-bg-image); } .poster-service-on-image { position: absolute; top: 0; left: 0; padding: 12px 15px; background: linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 70%); border-bottom-right-radius: 10px; } .poster-service-on-image span { font-size: 13px; font-weight: 500; color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,0.5); } .poster-title-on-image { position: absolute; bottom: 0; left: 0; right: 0; padding: 15px; color: #fff; font-size: 20px; font-weight: 600; margin: 0; line-height: 1.3; text-shadow: 0 1px 3px rgba(0,0,0,0.5); } .poster-content-area { flex-grow: 1; padding: 20px; color: #fff; position: relative; display: flex; flex-direction: column; } .poster-content-area strong { font-weight: 600; } .poster-text-body { margin-bottom: 15px; flex-grow: 1; } .poster-story, .poster-quote { text-shadow: 0 1px 2px rgba(0,0,0,0.2); }
        /* [核心修正] 移除 .poster-story 的 white-space 属性，并添加 p 标签样式 */
        .poster-story { font-size: 14px; line-height: 1.7; }
        .poster-story p { margin: 0 0 0.8em 0; }
        .poster-story p:last-child { margin-bottom: 0; }
        .poster-quote { font-size: 16px; font-weight: 600; border-left: 3px solid rgba(255,255,255,0.7); padding-left: 10px; font-style: italic; margin-top: 15px; } .poster-footer-new { margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2); } .footer-cta { font-size: 15px; font-weight: 600; margin-bottom: 8px; } .footer-signature-group { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; } .footer-signature { font-size: 13px; opacity: 0.8; } .ai-artist-credit { font-size: 10px; opacity: 0.6; } .theme-premium { background: linear-gradient(45deg, #2c3e50, #34495e); } .theme-warm { background: linear-gradient(45deg, #e67e22, #d35400); } .theme-vibrant { background: linear-gradient(45deg, #16a085, #1abc9c); } .theme-tech { background: linear-gradient(45deg, #2980b9, #3498db); } .theme-fresh { background: linear-gradient(45deg, #27ae60, #2ecc71); } .script-card { background-color: var(--secondary-color); border-radius: 8px; padding: 25px; display: flex; flex-direction: column; height: 100%; } .script-card h4 { margin: 0 0 15px; color: var(--accent-color); font-size: 18px; } .script-content { line-height: 1.8; background-color: #fff; padding: 15px; border-radius: 6px; border: 1px solid var(--border-color); } .actions { margin-top: auto; padding-top: 20px; display: flex; gap: 10px; } .btn { background-color: var(--primary-color); color: white; text-decoration: none; border: none; padding: 10px 18px; border-radius: 5px; font-size: 14px; cursor: pointer; transition: background-color 0.3s ease; display: inline-flex; align-items: center; gap: 8px; width: 100%; justify-content: center; } .btn:hover { background-color: var(--accent-color); } .footer-disclaimer { text-align: center; margin-top: 20px; font-size: 12px; color: #95a5a6; }
        .tools-layout { display: flex; flex-direction: column; gap: 25px; } .tool-card { background-color: var(--secondary-color); border-radius: 6px; padding: 20px; border-left: 4px solid var(--accent-color); } .tool-card h4 { margin-top: 0; margin-bottom: 10px; font-size: 16px; color: var(--accent-color); } .tool-card ul { margin: 0; padding-left: 20px; } .email-draft .email-body { background-color: #fff; padding: 15px; border-radius: 4px; border: 1px solid var(--border-color); } .spin-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; } .spin-card h5 { margin: 0 0 10px; color: var(--primary-color); }
    </style>
</head>
<body>
    <div class="container" id="report-container">
        <div class="header">
            <h1>{{customer_name}} 专属策略报告</h1>
        </div>
        
        {{STRATEGY_OUTPUT_SECTION}}
        
        {{ASSETS_OUTPUT_SECTION}}

        {{TOOLS_OUTPUT_SECTION}}

    </div>
    <div class="footer-disclaimer">本报告由 好啦AI助手 生成，仅供参考。</div>
    <script>
        function copyScript(buttonElement) { const scriptContent = buttonElement.closest('.script-card').querySelector('.script-content'); const textToCopy = scriptContent.innerText || scriptContent.textContent; navigator.clipboard.writeText(textToCopy).then(() => { const originalText = buttonElement.innerHTML; buttonElement.innerHTML = '<i class="fas fa-check"></i> 已复制!'; setTimeout(() => { buttonElement.innerHTML = originalText; }, 2000); }).catch(err => console.error('Copy failed', err)); }
    </script>
</body>
</html>
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/test_manifest bak.json`

```json
[
  {
    "tenantId": "dehua_a2c_podcast_promo",
    "recipeName": "b2c_poster_generation",
    "enabled": true
  },
  {
    "tenantId": "citicpru_a2c_poster",
    "recipeName": "b2c_poster_generation",
    "enabled": true
  },
  {
    "tenantId": "taikang_a2c_senior_community_poster",
    "recipeName": "b2c_poster_generation",
    "enabled": true
  },
  {
    "tenantId": "dehua_b2a_medical_promo",
    "recipeName": "b2c_poster_generation",
    "enabled": true
  },
  {
    "tenantId": "insurance_b2a_retirement_promo",
    "recipeName": "b2c_poster_generation",
    "enabled": true
  },
  {
    "tenantId": "huatai_a2c_poster",
    "recipeName": "b2c_poster_generation",
    "enabled": true
  },
  {
    "tenantId": "haola_b2a_poster",
    "recipeName": "b2c_poster_generation",
    "enabled": true
  },
  {
    "tenantId": "haola_b2b_poster",
    "recipeName": "b2b_sales_material_generation",
    "enabled": true
  },
  {
    "tenantId": "dehua_report_podcast_service",
    "recipeName": "medical_report_to_podcast",
    "enabled": true
  },
  {
    "tenantId": "metlife_a2c_poster",
    "recipeName": "b2c_poster_generation",
    "enabled": true
  },
  {
    "tenantId": "breast_nodule_underwriting",
    "recipeName": "breast_nodule_underwriting",
    "enabled": true
  },
  {
    "tenantId": "medical_report_structuring",
    "recipeName": "structure_medical_report",
    "enabled": true
  }
]
```

---

### **[代码文件 - 完整] 路径**: `Test_Bench/test_manifest.json`

```json
[
  {
    "tenantId": "medical_report_structuring",
    "recipeName": "structure_medical_report",
    "enabled": true
  }
]
```

---

### **[代码文件 - 截断] 路径**: `Test_Bench/upgrade_sops.js`

> _此文件大小为 48.38 KB (共 855 行)，超过 30 KB 限制。_
> _根据 `TRUNCATE_LINES=100` 和 `TRUNCATE_CHARS=8192` 的双重限制，仅显示 **前 100 行** (约 **5.76 KB**) 的预览内容。_

```javascript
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
```

---

### **[代码文件 - 完整] 路径**: `“中央厨房”AI内容生产平台 - 租户配置与使用手册.md`

```markdown
## “中央厨房”AI内容生产平台 - 租户配置与使用手册

**版本**: 1.0
**面向用户**: 业务、市场及产品团队
**核心目标**: 无需编写一行代码，通过配置“租户”，即可上线一套全新的AI内容生成服务。

### 1. 欢迎来到“AI中央厨房”

首先，请将我们的平台理解为一个智能的“中央厨房”。

*   **蓝图 (Blueprints)**: 是我们厨房里厨师掌握的**固定菜式**，比如“分析客户需求”、“生成营销海报”。这些能力是通用的、标准化的。
*   **租户 (Tenants)**: 是为您开辟的**独立包厢**。每个包厢都有自己独特的**食材**（客户画像、业务知识）、**装修风格**（品牌信息）和**服务流程**（业务规则）。
*   **配方 (Recipes)**: 是您为包厢选择的**上菜流程**，比如“先上开胃菜（分析客户），再上主菜（生成海报）”。

您的工作，就是精心布置您的“包厢”（配置租户），然后告诉厨房按照哪个“上菜流程”（指定配方）来服务您的客人。

### 2. 实战演练：一步步创建“平安财富理财海报”服务

我们的目标是创建一个名为 `pingan_a2c_financial_planning_poster` 的新服务。

#### 第 1 步：创建您的“独立包厢”（创建新租户）

最快的方式是复制一个业务逻辑最相似的现有租户。我们的目标是`a2c`海报，所以 `citicpru_a2c_poster` 是一个完美的模板。

1.  在文件系统中，找到 `Tenants` 文件夹。
2.  **复制** `citicpru_a2c_poster` 文件夹。
3.  **重命名** 复制出的文件夹为 `pingan_a2c_financial_planning_poster`。

现在，您已经拥有了一个完整的、可以开始配置的独立工作空间。

#### 第 2 步：准备您的“核心食材”（配置 `inputs`）

进入 `pingan_a2c_financial_planning_poster/inputs/` 目录，这里是定义业务灵魂的地方。

##### 2.1 客户画像 (`customer_profiles`)

这里存放您要服务的终端客户信息。

*   **操作**: 删除里面原有的 `.json` 文件，创建一个新的 `customer_wang_xiansheng.json` 文件。
*   **内容示例**:
    ```json
    {
      "customer_id": "CUST_WANG_001",
      "name": "王先生",
      "agent_id": "AGENT_ZHANG_001",
      "profile": {
        "gender": "男",
        "birth_year": 1982,
        "occupation": "互联网公司技术总监",
        "family_status": ["已婚", "育有一子，10岁"],
        "financial_goals": ["子女海外教育金储备", "个人品质养老"],
        "risk_tolerance": "中高",
        "investment_experience": "有股票、基金投资经验，关注前沿科技领域",
        "services_of_interest": ["全球资产配置", "税务规划", "家族信托"],
        "most_worried_scenario": ["通货膨胀导致资产缩水", "孩子留学时费用不足"]
      }
    }
    ```

##### 2.2 业务资产 (`project_inputs`)

这里是AI生成内容时需要参考的所有“背景资料”。

*   **`agent_profile.txt` (AI人设)**: 定义AI生成内容时扮演的角色。
    *   **修改前**:
        ```text
        name: 刘晓红
        expertise: 养老社区专家, 家庭风险规划
        ...
        ```
    *   **修改后 (示例)**:
        ```text
        name: 张经理
        expertise: 认证财富规划师, CFA
        philosophy: 我相信，好的财富规划不是追逐风口，而是穿越周期，为家庭构建坚实的财务护城河。
        story: 我曾帮助一位客户，通过合理的教育金规划，让他的孩子在去年顺利入读了梦想的海外名校，那一刻的成就感，远超任何一份投资回报。
        closing_statement: 期待与您一起，为未来做好今天的准备。
        ```

*   **`brand_profile.txt` (品牌信息)**:
    *   **修改前**: `brand_name: 中信保诚人寿`
    *   **修改后**: `brand_name: 平安财富`

*   **`knowledge_base.txt` (知识库 - 核心！)**: 这是AI能推荐的“服务/产品”清单。
    *   **操作**: 删除原有内容，根据您的业务需求，重新编写。
    *   **格式**: 每个服务之间必须用 `---[分隔符]---` 隔开。
    *   **`配图`字段**: **极其重要！** 这里填写的文件名，**必须**是您稍后会放入 `assets` 文件夹的图片文件名。
    *   **内容示例**:
        ```text
        服务名称：平安财富·全球资产配置
        服务描述：由顶尖投研团队为您量身定制全球化的资产配置方案，分散单一市场风险，捕捉全球增长机遇，实现财富的稳健增值。
        触发关键词：资产增值,风险分散,海外投资,全球视野,财富管理
        配图：svc_global_asset_allocation_01.png
        风格：theme-premium
        
        ---[分隔符]---
        
        服务名称：平安财富·子女教育金规划
        服务描述：结合您的家庭目标与全球顶尖学府的费用增长模型，为您设计一份覆盖K12到高等教育的、专款专用的长期储蓄与投资计划，确保孩子未来的每一步都无后顾之忧。
        触发关键词：子女教育,海外留学,教育储备,长期规划,确定性
        配图：svc_education_fund_01.png
        风格：theme-warm
        ```

*   **`business_rules.txt` (业务规则)**: 这是给AI下达的具体“指令”。
    *   **操作**: 您可以修改其中的文案风格要求。
    *   **修改示例**: 找到 `海报故事风格` 这一行，可以将其修改为：
        > 海报故事风格：【极其重要】故事应当体现出对应服务的专业性和前瞻性，打动客户愿意深入了解。故事的基调是沉稳、专业、值得信赖的，并最终引出{{brand.brand_name}}的解决方案是如何帮助客户实现财务目标的。故事中必须植入“{{brand.brand_name}}”的品牌。

*   **`assets/` (图片文件夹)**:
    *   **操作**: 将您在 `knowledge_base.txt` 中定义的图片（例如 `svc_global_asset_allocation_01.png` 和 `svc_education_fund_01.png`）放入这个文件夹。**确保文件名完全一致！**

#### 第 3 步：配置“上菜流程”（更新测试清单）

您已经把“包厢”装修好了，现在需要告诉“中央厨房”的调度系统，这个新包厢要开始接待客人了。

1.  打开项目根目录下的 `Test_Bench/test_manifest.json` 文件。
2.  在列表中，新增一个指向您新租户的条目。
    *   `tenantId`: 必须是您新创建的租户文件夹名 `pingan_a2c_financial_planning_poster`。
    *   `recipeName`: 选择一个合适的“上菜流程”。对于海报生成场景，`b2c_poster_generation` 是最合适的。
    *   `enabled`: 设置为 `true` 表示启用。

*   **`test_manifest.json` 新增条目示例**:
    ```json
    [
      {
        "tenantId": "pingan_a2c_financial_planning_poster",
        "recipeName": "b2c_poster_generation",
        "enabled": true
      },
      // ... 其他已有的租户配置
    ]
    ```

#### 第 4 步：启动生产线，查看产出！

恭喜您！所有配置已完成。现在，让我们启动全自动生产线。

##### 4.1 生成 JSON 数据

1.  打开终端，**确保您位于 `Test_Bench` 目录下**。
2.  运行以下命令：
    ```bash
    npm run build:all
    ```
3.  这个命令会：
    *   自动清理旧的缓存和日志。
    *   读取 `test_manifest.json`，找到您刚刚配置的新任务。
    *   驱动AI引擎，根据您的配置，为 `customer_wang_xiansheng.json` 生成内容。
4.  **查看产出**: 执行完毕后，您会在 `Tenants/pingan_a2c_financial_planning_poster/outputs/` 目录下看到一个名为 `report_customer_wang_xiansheng.json` 的文件。这包含了AI生成的所有结构化内容。

##### 4.2 渲染可视化报告

1.  继续在 `Test_Bench` 目录下，运行渲染命令：
    ```bash
    npm run render:all
    ```
2.  这个命令会自动扫描所有 `outputs` 目录下的 `.json` 文件，并将它们渲染成图文并茂的 `.html` 报告和 `.png` 海报图片。
3.  **查看最终产出**:
    *   您会在 `outputs` 目录下看到 `report_customer_wang_xiansheng.html` 文件，用浏览器打开即可看到完整的策略报告。
    *   同时，您还会看到AI为您自动生成好的、可以直接下载和使用的海报图片，如 `poster_王先生_1_平安财富·全球资产配置.png`。

### 3. 最佳实践与小贴士

*   **从复制开始**: 永远不要从零创建租户，复制一个最相似的现有租户能保证90%的结构正确性。
*   **文件名是契约**: `knowledge_base.txt` 里的 `配图` 文件名和 `assets` 文件夹里的实际文件名必须**一字不差**，包括大小写和后缀。
*   **规则驱动AI**: `business_rules.txt` 是您指挥AI的“遥控器”，花时间在这里用清晰、无歧义的语言描述您的要求，AI的产出质量会更高。
*   **小步快跑**: 刚开始可以只在一个客户画像上测试，在 `test_manifest.json` 中将其他租户的 `enabled` 设为 `false`，可以大大加快单次构建的速度。
```

---

### **[代码文件 - 完整] 路径**: `“求真引擎” (LLM_Projects) 内容工厂 API v1.0.md`

```markdown
# “求真引擎” (LLM_Projects) 内容工厂 API v1.0

**版本:** 1.0
**状态:** **定稿**
**首席架构师:** Gemini

## 1. 核心设计哲学

本API旨在为所有上游业务系统（如`Haolabao`）提供一个**标准、异步、基于任务（Job-based）**的内容生成接口。

- **业务大脑 vs. 认知核心**：调用方（`Haolabao`）是“业务大脑”，负责客户管理、策略制定，决定**“做什么”**和**“何时做”**。本API（`LLM_Projects`）是“认知核心”，负责执行复杂的语言任务，定义**“如何思考”**和**“如何表达”**。
- **异步解耦**：所有内容生成任务都是资源密集型的，因此API采用异步模式。调用方提交任务后立即获得`job_id`，并通过`callback`机制接收最终结果。
- **租户隔离**：通过`tenant_id`实现严格的业务隔离。每个租户拥有自己独立的提示词、知识库和业务规则，确保AI产出的内容符合特定业务场景的需求。

## 2. 核心工作流

下图展示了从`Haolabao`发起一个海报生成任务，到最终接收到结果的完整生命周期。

```mermaid
sequenceDiagram
    participant Haolabao as Haolabao业务系统
    participant API as 求真引擎API网关
    participant Queue as 消息队列
    participant Worker as 求真引擎Worker
    participant Callback as Haolabao回调端点

    Haolabao ->> +API: 1. POST /v1/jobs 提交内容生成任务
    API -->> -Haolabao: 2. 202 Accepted 返回job_id
    API ->> +Queue: 3. 将任务推入队列

    Worker ->> +Queue: 4. 从队列中获取任务
    Worker ->> Worker: 5. 执行任务，动态渲染Prompt
    Worker -->> -Queue: 6. 任务完成

    Worker ->> +Callback: 7. POST /callback 发送最终结果
    Callback -->> -Worker: 8. 200 OK 确认收到
```

## 3. 认证

所有API请求必须在HTTP Header中包含有效的API密钥。

-   **Header**: `Authorization`
-   **Value**: `Bearer YOUR_API_KEY`

其中 `YOUR_API_KEY` 由“求真引擎”平台统一分配。

## 4. API端点详解

### 4.1 提交内容生成任务

这是平台的核心入口。用于异步创建一个新的内容生成任务。

-   **Endpoint**: `POST /v1/jobs`
-   **成功响应**: `202 Accepted`
-   **响应体**: `{ "job_id": "uuid-v4-string" }`

#### 请求体 (Request Body)

请求体必须是一个符合以下 **“内容工厂任务 V1 标准报文”** 规范的JSON对象。

| 字段                        | 类型   | 是否必需 | 描述                                                         |
| :-------------------------- | :----- | :------- | :----------------------------------------------------------- |
| `job_id`                    | String | 否       | 调用方可提供一个UUID用于端到端追踪。若不提供，系统将自动生成。 |
| `requester`                 | Object | 否       | 请求来源信息，用于日志和审计。                               |
| `requester.system`          | String | 否       | 例如: `'haolabao'`                                           |
| `requester.user_id`         | String | 否       | 发起请求的销售人员ID，例如: `'bihai'`                        |
| `target_recipe`             | Object | **是**   | **核心参数**，指定使用哪个租户的哪个配方。                   |
| `target_recipe.tenant_id`   | String | **是**   | 目标租户的ID，必须与`LLM_Projects/Tenants/`下的文件夹名完全匹配。例如: `'haola_b2b_poster'` |
| `target_recipe.recipe_name` | String | **是**   | 目标配方的文件名（不含`.md`后缀）。例如: `'b2b_sales_material_generation'` |
| `input_assets`              | Object | **是**   | **核心参数**，一个包含所有动态输入资产的对象。**对象的键名必须与目标租户`context.md`中定义的资产名完全匹配。** |
| `callback_options`          | Object | **是**   | 任务完成后的回调配置。                                       |
| `callback_options.url`      | String | **是**   | 任务完成后，求真引擎将向此URL发送一个`POST`请求，请求体为最终的生成结果。 |
| `callback_options.headers`  | Object | 否       | 发送回调请求时附加的HTTP头，可用于认证。例如: `{"Authorization": "Bearer CALLBACK_SECRET"}` |

#### `input_assets` 对象详解

这是实现动态内容生成的关键。`input_assets`中的每一个键值对都代表一份“运行时”提供的“食材”。

-   **键 (Key)**: 必须是目标租户`context.md`中定义的资产逻辑名称，例如 `customer`, `agent`, `rules`。
-   **值 (Value)**: 一个描述该资产的`Input Asset`对象。

##### `Input Asset` 对象结构

| 字段      | 类型          | 是否必需 | 描述                                                         |
| :-------- | :------------ | :------- | :----------------------------------------------------------- |
| `type`    | String        | **是**   | 目前固定为 `'inline'`，表示内容直接在请求体中提供。          |
| `format`  | String        | **是**   | 内容的格式，支持 `'json'` 或 `'text'`。                      |
| `content` | Object/String | **是**   | 资产的实际内容。如果`format`是`'json'`，则`content`应为一个JSON对象；如果`format`是`'text'`，则`content`应为一个字符串。 |

---

### **示例1：为一个B2B客户创建营销海报**

假设`Haolabao`需要为销售`huangmingming`的客户`马金霞`（`A040_马金霞`）生成一套B2B营销物料。

**`Haolabao`系统需要发送的`POST /v1/jobs`请求体：**

```json
{
  "job_id": "haolabao-job-9527-a040",
  "requester": {
    "system": "haolabao",
    "user_id": "huangmingming"
  },
  "target_recipe": {
    "tenant_id": "haola_b2b_poster",
    "recipe_name": "b2b_sales_material_generation"
  },
  "input_assets": {
    "customer": {
      "type": "inline",
      "format": "json",
      "content": {
        "customer_id": "A040",
        "name": "马金霞",
        "company": "中信保城",
        "title": "个险渠道专家",
        "summary": {
          "business_goals": ["赋能个险渠道"],
          "services_of_interest": ["代理人赋能工具", "代理培训", "2026年开门红营销方案"]
        }
      }
    },
    "agent": {
      "type": "inline",
      "format": "text",
      "content": "# 姓名：好啦科技\n# 专业领域：AI赋能销售, 客户经营数字化, 提升转化率, 合规科技"
    },
    "rules": {
        "type": "inline",
        "format": "text",
        "content": "# [核心指令] 启用内容生成的模块组合。\n启用模块：M01, M05, M06, M07, M11\n\n# 海报故事风格：必须虚构一个该保险公司内部的、与目标客户角色相似的“理想工作场景”。\n# SPIN提问逻辑：背景问题(S)应围绕客户的业务指标..."
    }
  },
  "callback_options": {
    "url": "http://haolabao.internal/api/reports/callback",
    "headers": {
      "X-Callback-Token": "a-secure-token-for-haolabao"
    }
  }
}
```

### 4.2 任务结果回调

当任务成功完成后，“求真引擎”会向`callback_options.url`指定的地址发送一个`POST`请求。

#### 回调请求体 (Callback Body)

| 字段           | 类型   | 描述                                                         |
| :------------- | :----- | :----------------------------------------------------------- |
| `job_id`       | String | 与初始请求匹配的Job ID。                                     |
| `status`       | String | 固定为`'completed'`。                                        |
| `completed_at` | String | ISO 8601格式的时间戳。                                       |
| `result`       | Object | **核心结果**，这部分的内容结构与`LLM_Projects`项目`outputs`目录中生成的`report_....json`文件的**根内容**完全一致。 |

---

### **示例2：`Haolabao`收到的回调请求体**

对应示例1的任务完成后，`Haolabao`的`/api/reports/callback`端点会收到以下POST请求体：

```json
{
  "job_id": "haolabao-job-9527-a040",
  "status": "completed",
  "completed_at": "2025-11-02T12:00:00.000Z",
  "result": {
    "customer_id": "A040_马金霞",
    "customer_name": "马金霞",
    "strategy_output": {
      "phase_1_strategy_output": {
        "marketing_strategy": {
          "overall_suggestion": "【洞察】马金霞作为个险渠道专家，对代理人专业能力和营销效率提升有迫切需求。\n【价值】推荐代理人赋能和培训相关服务，能直接解决其核心业务痛点...\n【机会】这是建立长期合作关系...的绝佳时机。"
        },
        "solution_mapping": [
          {
            "customer_need": "提升代理人专业能力和客户经营效率",
            "proposed_solution": "小保",
            "value_proposition": "通过AI生成个性化客户经营海报，帮助代理人<strong>高效触达</strong>客户..."
          }
          // ... 其他 solution_mapping
        ]
      }
    },
    "assets_output": {
      "phase_2_assets_output": {
        "wechat_poster_and_script": [
          {
            "related_service_name": "小保",
            "poster_title": "AI赋能，营销升级",
            "poster_story": "作为个险渠道的资深代理人，小王曾经每天花费大量时间手动制作客户经营素材...\n自从使用了<strong>小保</strong>...",
            "poster_quote": "智能工具让营销更精准，让效率更卓越",
            "poster_call_to_action": "想让每一次客户触达都精准有效？",
            "poster_signature": "您的保险AI助手：好啦客",
            "forwarding_script": "关注<strong>代理人赋能工具</strong>的伙伴们，这款AI海报生成工具真的能帮我们<strong>高效触达</strong>客户..."
          }
          // ... 其他海报和话术
        ]
      }
    },
    "tools_output": {
        // ... 辅助销售工具内容
    }
  }
}
```

## 5. 错误处理

| 状态码                      | 含义           | 描述                                                         |
| :-------------------------- | :------------- | :----------------------------------------------------------- |
| `400 Bad Request`           | 请求无效       | 请求体JSON格式错误，或缺少必需字段。响应体中会包含详细错误。 |
| `401 Unauthorized`          | 未授权         | `Authorization`头缺失或API Key无效。                         |
| `404 Not Found`             | 资源未找到     | 请求中指定的`tenant_id`或`recipe_name`在“求真引擎”中不存在。 |
| `500 Internal Server Error` | 服务器内部错误 | “求真引擎”在接受任务时发生内部错误。                         |

---

这份文档是我们两个团队后续改造工作的“唯一真相来源”。请`Haolabao`团队以此为依据改造`llm-refiner.js`，`LLM_Projects`团队以此为依据改造`orchestration_engine.js`。让我们开始行动！
```

---

### **[代码文件 - 完整] 路径**: `“求真引擎”海报内容生产 API v1.1.md`

```markdown
# “求真引擎”海报内容生产 API v1.1

**版本:** 1.1 (海报生产专用版)
**状态:** **定稿**
**面向用户:** 内部开发及业务团队

## 1. 写在前面：专为海报而生

本文档是`“求真引擎”内容工厂 API v1.0`的专用子集，旨在帮助我们的同事快速、高效地调用平台能力，**专注于生成各类业务场景下的个性化营销海报**。

**核心目标**：通过一个标准的API调用，为指定客户（无论是终端客户C、代理人A还是业务伙伴B）生成一套包含**策略洞察、海报文案及配套话术**的完整营销材料。

**局域网调用须知**：
由于我们将在内部网络（同一个Wi-Fi）进行测试，回调地址（`callback_options.url`）**必须使用您本机的局域网IP地址**，而不是`localhost`或`127.0.0.1`，否则API工作者将无法将结果发送回您的电脑。

> **如何找到您的局域网IP？**
> *   **Mac**: `系统偏好设置` > `网络` > `Wi-Fi` > `详细信息...`，查找您的`IP地址`（通常以`192.168.x.x`开头）。
> *   **Windows**: 在命令提示符中输入 `ipconfig`，查找“无线局域网适配器 WLAN”下的`IPv4 地址`。

## 2. 核心工作流

工作流程与平台标准流程完全一致。您提交一个“海报制作任务”，平台异步处理后，会将包含海报文案、话术等内容的完整JSON包，通过HTTP POST请求发送回您指定的`callback_options.url`。

```mermaid
sequenceDiagram
    participant Your_App as 你的测试应用
    participant API as 海报工厂API网关
    participant Queue as 消息队列
    participant Worker as 求真引擎Worker
    participant Your_Callback as 你的回调接收服务

    Your_App->>+API: 1. POST /v1/jobs 提交海报生成任务
    API-->>-Your_App: 2. 202 Accepted 返回 job_id
    API->>+Queue: 3. 任务入队

    Worker->>+Queue: 4. 获取任务
    Worker->>Worker: 5. 执行“策略分析”、“文案生成”等步骤
    Worker-->>-Queue: 6. 任务完成

    Worker->>+Your_Callback: 7. POST /your-callback-url 发送最终结果
    Your_Callback-->>-Worker: 8. 200 OK 确认收到
```

## 3. 认证

所有API请求必须在HTTP Header中包含有效的API密钥。

-   **Header**: `Authorization`
-   **Value**: `Bearer YOUR_API_KEY` (请向CTO获取)

## 4. API端点详解： `POST /v1/jobs`

这是**唯一**需要您调用的端点。

### 请求体 (Request Body) 关键字段说明

| 字段                        | 类型   | 必需   | 描述 (海报生产场景)                                          |
| :-------------------------- | :----- | :----- | :----------------------------------------------------------- |
| `target_recipe`             | Object | **是** | **核心参数**，指定本次海报生产的“业务模板”。                 |
| `target_recipe.tenant_id`   | String | **是** | **海报主题/品牌**。决定了AI使用的知识库、品牌信息和业务规则。可选值包括：<br>- `citicpru_a2c_poster` (中信保诚-养老海报)<br>- `dehua_a2c_podcast_promo` (德华安顾-播客推广海报)<br>- `taikang_a2c_senior_community_poster` (泰康-养老社区海报)<br>- `haola_b2a_poster` (好啦-赋能代理人海报)<br>- `haola_b2b_poster` (好啦-面向B端伙伴海报) |
| `target_recipe.recipe_name` | String | **是** | **生产流程**。决定了AI执行的步骤。可选值：<br>- `b2c_poster_generation` (适用于A2C/B2A场景)<br>- `b2b_sales_material_generation` (适用于B2B场景，包含SPIN话术等) |
| `input_assets`              | Object | **是** | **核心参数**，本次海报生产的“动态原料”。                     |
| `input_assets.customer`     | Object | **是** | **目标客户的画像**。这是实现“个性化”的核心，必须提供。其`content`为一个JSON对象。 |
| `input_assets.agent`        | Object | 否     | **AI扮演的销售角色**。用于海报署名和话术口吻。若不提供，则使用租户内置的默认`agent_profile.txt`。 |
| `callback_options`          | Object | **是** | 任务完成后的回调配置。                                       |
| `callback_options.url`      | String | **是** | **极其重要**，必须是您本机在局域网中可被访问到的地址。例如: `http://192.168.1.101:8080/my-callback`。 |

---
## 5. 实战请求示例

### 示例1：【A2C场景】为一位终端客户生成养老规划海报

**目标**：为中信保诚的客户“陈女士”生成一套个性化的养老主题海报。

```json
{
  "job_id": "a2c-poster-job-001",
  "target_recipe": {
    "tenant_id": "citicpru_a2c_poster",
    "recipe_name": "b2c_poster_generation"
  },
  "input_assets": {
    "customer": {
      "type": "inline",
      "format": "json",
      "content": {
        "customer_id": "CUST_CHEN_005",
        "name": "陈女士",
        "profile": {
          "gender": "女",
          "birth_year": 1968,
          "long_term_care_attitude": "请护工上门护理，在熟悉的环境中更自在、更有安全感",
          "services_of_interest": [
            "居家安全类适老化改造评估、智能设备安装"
          ]
        }
      }
    }
  },
  "callback_options": {
    "url": "http://<你的本机IP地址>:8080/my-callback-endpoint"
  }
}
```

### 示例2：【B2A场景】为一位新人代理人生成工具推广海报

**目标**：向保险行业新人“李明”推广我们的“好啦AI邀约助手”，解决他“不敢开口”的痛点。

```json
{
  "job_id": "b2a-promo-job-002",
  "target_recipe": {
    "tenant_id": "haola_b2a_poster",
    "recipe_name": "b2c_poster_generation"
  },
  "input_assets": {
    "customer": {
      "type": "inline",
      "format": "json",
      "content": {
        "customer_id": "AGENT_NEWBIE_001",
        "name": "李明 (入职3个月)",
        "profile": {
          "title": "新人代理人",
          "pain_points": [
            "公司给了一批养老测评的客户名单，但完全不敢打电话，怕被当成骚扰电话直接挂掉。",
            "培训时学的话术不会灵活使用，感觉自己像个机器人。"
          ],
          "goals": [
            "希望能有‘破冰’的方法，让第一次跟客户接触不那么尴尬。"
          ]
        }
      }
    }
  },
  "callback_options": {
    "url": "http://<你的本机IP地址>:8080/my-callback-endpoint"
  }
}
```

### 示例3：【B2B场景】为B端合作伙伴生成解决方案营销材料

**目标**：为华泰人寿的“李明明”副总经理，生成一套关于“好啦客”如何帮助他们提升养老测评转化率的营销材料。

```json
{
  "job_id": "b2b-solution-job-003",
  "target_recipe": {
    "tenant_id": "haola_b2b_poster",
    "recipe_name": "b2b_sales_material_generation"
  },
  "input_assets": {
    "customer": {
      "type": "inline",
      "format": "json",
      "content": {
        "customer_id": "A019",
        "name": "李明明",
        "company": "华泰人寿",
        "title": "副总经理，分管市场推广、健康服务",
        "summary": {
          "business_goals": [ "推动健康险产品创新" ],
          "pain_points": [ "需要为已采购的养老测评工具寻找更高效的转化路径" ],
          "services_of_interest": [ "好啦客（AI内容生成与合规引擎）" ]
        }
      }
    }
  },
  "callback_options": {
    "url": "http://<你的本机IP地址>:8080/my-callback-endpoint"
  }
}
```

## 6. 任务结果回调详解

任务成功后，您的回调端点将收到一个结构如下的 `POST` 请求。

| 字段           | 类型   | 描述                                                     |
| :------------- | :----- | :------------------------------------------------------- |
| `job_id`       | String | 与您请求时一致的Job ID。                                 |
| `status`       | String | 固定为`'completed'`。                                    |
| `completed_at` | String | ISO 8601格式的时间戳。                                   |
| `result`       | Object | **核心产出**，一个包含了策略、海报文案和话术的JSON对象。 |

### `result` 对象核心结构示例

```json
{
  "job_id": "a2c-poster-job-001",
  "status": "completed",
  "completed_at": "2025-11-03T10:30:00.000Z",
  "result": {
    "customer_name": "陈女士",
    // 策略分析产出
    "strategy_output": {
      "phase_1_strategy_output": {
        "marketing_strategy": {
          "overall_suggestion": "【洞察】陈女士对居家养老有强烈偏好，并关注居家安全...\n【价值】推荐‘适老化改造’服务能精准命中其核心关切...\n【机会】这是打开家庭保障和长期护理险话题的绝佳切入点。"
        },
        "solution_mapping": [
          {
            "customer_need": "希望在家中安全、自在地养老",
            "proposed_solution": "中信保诚人寿·适老化改造",
            "value_proposition": "通过专业的居家环境安全评估与改造，为您消除家中潜在的<strong>安全隐患</strong>..."
          }
          // ... 其他2个匹配的服务
        ]
      }
    },
    // 营销物料产出
    "assets_output": {
      "phase_2_assets_output": {
        "wechat_poster_and_script": [
          {
            "related_service_name": "中信保诚人寿·适老化改造",
            "poster_title": "给家一份安心，让爱没有意外",
            "poster_story": "邻居的王阿姨，前阵子起夜时不小心在卫生间滑倒了...\n这件事让我意识到，对于我们这个年纪，家里的<strong>安全细节</strong>太重要了。后来了解了<strong>中信保诚人寿</strong>的适老化改造服务...",
            "poster_quote": "真正的品质养老，是从每一个让家人安心的细节开始的。",
            "poster_call_to_action": "您是否也想为家里的长辈消除安全隐患？",
            "poster_signature": "您的养老规划师 张经理",
            "forwarding_script": "陈女士您好，上次您提到希望居家养老，这让我想到了居家安全的重要性。我们公司正好有专业的适老化改造服务，分享一个案例给您，或许对您有启发..."
          }
          // ... 其他4套海报与话术
        ]
      }
    }
  }
}
```

---

这份文档应该足以让您的同事们快速上手。祝大家使用愉快，让AI为我们的业务增长注入新的动力！
```

---

