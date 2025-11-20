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