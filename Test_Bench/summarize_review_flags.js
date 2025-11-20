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