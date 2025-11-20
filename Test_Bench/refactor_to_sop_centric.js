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