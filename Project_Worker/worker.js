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