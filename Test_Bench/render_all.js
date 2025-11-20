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