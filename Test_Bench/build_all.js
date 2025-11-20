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