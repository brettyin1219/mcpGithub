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