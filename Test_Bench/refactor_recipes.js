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