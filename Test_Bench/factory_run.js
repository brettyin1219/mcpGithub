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