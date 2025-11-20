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