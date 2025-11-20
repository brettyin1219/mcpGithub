// 相对路径: Project_Runner/src/services/qiu_zhen_platform.service.js
// 版本号: 1.2.0
// 时间戳（北京时间）: 2024-05-21 KST 11:45:00
// 代码功能简要描述: 求真平台API客户端。API基地址改为从环境变量 QIU_ZHEN_API_URL 读取，增强了配置灵活性。

const axios = require('axios');

const API_BASE_URL = process.env.QIU_ZHEN_API_URL || 'http://localhost:3000/api/v1';
const POLLING_INTERVAL = 5000;
const POLLING_TIMEOUT = 600000;

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

class QiuZhenPlatformService {
    static async _submitJob(blueprintName, context, logger) {
        const url = `${API_BASE_URL}/debate`;
        logger.log('QiuZhenService', `向 ${url} 提交任务, 蓝图: ${blueprintName}`);
        try {
            const response = await axios.post(url, { blueprintName, context });
            if (response.status === 202 && response.data.jobId) {
                logger.log('QiuZhenService', `任务提交成功, Job ID: ${response.data.jobId}`);
                return response.data.jobId;
            }
            throw new Error(`API返回无效响应: ${response.status}`);
        } catch (error) {
            logger.error('QiuZhenService', '任务提交失败', error);
            throw new Error('Failed to submit job to QiuZhen Platform.');
        }
    }

    static async _pollForResult(jobId, logger) {
        const url = `${API_BASE_URL}/jobs/${jobId}`;
        const startTime = Date.now();
        logger.log('QiuZhenService', `开始轮询 Job ID: ${jobId}`);

        while (Date.now() - startTime < POLLING_TIMEOUT) {
            try {
                const response = await axios.get(url);
                const { status, data, reason } = response.data;

                if (status === 'completed') {
                    logger.log('QiuZhenService', `Job ID: ${jobId} 已完成。`);
                    return data.result;
                } else if (status === 'failed') {
                    throw new Error(`求真平台任务执行失败: ${reason}`);
                }
            } catch (error) {
                // [日志优化] 打印更详细的错误信息
                const errorMessage = error.response ? JSON.stringify(error.response.data) : error.message;
                logger.warn('QiuZhenService', `轮询 Job ID: ${jobId} 时发生错误: ${errorMessage}`);
            }
            await delay(POLLING_INTERVAL);
        }

        throw new Error(`轮询 Job ID: ${jobId} 超时。`);
    }
    
    static async runDebate(blueprintName, context, logger) {
        const jobId = await this._submitJob(blueprintName, context, logger);
        const result = await this._pollForResult(jobId, logger);
        return result;
    }
}

module.exports = QiuZhenPlatformService;