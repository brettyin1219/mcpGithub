// 相对路径: QiuZhen_Worker/src/core/llm.service.js
// 版本号: 5.0.0
// 时间戳（北京时间）: 2025-11-13 11:35:00
// 代码功能简要描述: V5.0.0 架构重构版。将JSON解析和修复逻辑完全剥离到新的`json.repair.js`工具模块，本服务只负责LLM API的调用和重试，职责更单一。

const axios = require('axios');
const LoggerService = require('../services/logger.service');
const { repairAndParseJson } = require('../utils/json.repair');

const LLM_API_TIMEOUT = parseInt(process.env.LLM_API_TIMEOUT, 10) || 600000;

class LlmService {
    static apiConfigs = {
        planner: {
            primary: { name: "Primary Planner LLM", apiKey: process.env.LLM_PRIMARY_API_KEY, url: process.env.LLM_PRIMARY_API_URL, model: process.env.LLM_PRIMARY_MODEL_NAME },
            fallback: { name: "Fallback Planner LLM", apiKey: process.env.LLM_FALLBACK_API_KEY, url: process.env.LLM_FALLBACK_API_URL, model: process.env.LLM_FALLBACK_MODEL_NAME }
        },
        verifier: {
            primary: { name: "Primary Verifier LLM", apiKey: process.env.LLM_PRIMARY_API_KEY, url: process.env.LLM_PRIMARY_API_URL, model: process.env.LLM_PRIMARY_MODEL_NAME },
            fallback: { name: "Fallback Verifier LLM", apiKey: process.env.LLM_FALLBACK_API_KEY, url: process.env.LLM_FALLBACK_API_URL, model: process.env.LLM_FALLBACK_MODEL_NAME }
        }
    };

    // --- [核心重构] ---
    // 旧的 intelligentJsonParse 函数的全部内容被移除
    // 新的函数直接委托给独立的修复工具
    static intelligentJsonParse(rawText, logger) {
        return repairAndParseJson(rawText, logger);
    }
    // --- [重构结束] ---
    
    static async _executeApiCall(config, prompt, logger, logContext, forceJson) {
        if (!config || !config.url || !config.apiKey || !config.model) {
            logger.error('LlmService', `--- API 配置缺失 [${config ? config.name : 'Unknown'}] ---`);
            throw new Error(`API配置缺失: ${config ? config.name : 'Unknown'}`);
        }
        
        const fileLogger = new LoggerService(logger.contextId);
        if (logContext.logBasePath) {
             await fileLogger.logToFile({ ...logContext, direction: 'prompt', content: prompt });
        } else {
             logger.warn('LlmService', 'logBasePath未提供，跳过写入prompt日志文件。');
        }

        const payload = {
            model: config.model,
            messages: [{ role: "user", content: prompt }],
            temperature: 0.1,
            timeout: LLM_API_TIMEOUT
        };
        if (forceJson) {
            payload.response_format = { type: "json_object" };
        }

        const startTime = Date.now();
        logger.log('LlmService', `[心跳] 正在向 [${config.name}] 发起API调用, 模型: ${config.model}, 超时: ${LLM_API_TIMEOUT / 1000}s...`);
        
        const response = await axios.post(config.url, payload, { headers: { 'Authorization': `Bearer ${config.apiKey}` }, timeout: LLM_API_TIMEOUT });
        
        const duration = ((Date.now() - startTime) / 1000).toFixed(2);
        logger.log('LlmService', `[心跳] API [${config.name}] 调用成功！耗时: ${duration} 秒。`);
        
        const responseContent = response.data.choices[0].message.content;
        if (logContext.logBasePath) {
            await fileLogger.logToFile({ ...logContext, direction: 'response', content: responseContent });
        }
        return responseContent;
    }
    
    static async call(agentType, prompt, logger, logContext, expectJson = true) {
        const MAX_PRIMARY_ATTEMPTS = 3;
        const RETRY_DELAY_MS = 60000;

        const agentConfig = this.apiConfigs[agentType];
        if (!agentConfig) {
            logger.error('LlmService', `未知的 agentType: '${agentType}'。无法找到对应的API配置。`);
            return null;
        }

        const extendedLogContext = { ...logContext, role: agentType };
        const forceJsonForApi = agentType === 'planner' || (agentType === 'verifier' && expectJson);
        let responseText = null;

        for (let attempt = 1; attempt <= MAX_PRIMARY_ATTEMPTS; attempt++) {
            try {
                logger.log('LlmService', `--- 开始尝试调用主模型 [${agentConfig.primary.name}] (第 ${attempt}/${MAX_PRIMARY_ATTEMPTS} 次) ---`);
                responseText = await this._executeApiCall(agentConfig.primary, prompt, logger, extendedLogContext, forceJsonForApi);
                break;
            } catch (error) {
                logger.error('LlmService', `--- 主模型调用失败 (第 ${attempt} 次尝试) ---`);
                
                if (error.code === 'ECONNABORTED' || (error.message && error.message.includes('timeout'))) {
                     logger.error('LlmService', `> 原因: API调用超时 (超过 ${LLM_API_TIMEOUT / 1000} 秒)`);
                } else if (error.response) {
                    logger.error('LlmService', `> Status: ${error.response.status}`);
                    logger.error('LlmService', `> Data: ${JSON.stringify(error.response.data)}`);
                } else {
                    logger.error('LlmService', `> Error: 未收到服务器响应或请求设置失败。`, error.message);
                }

                const isRetriable = !error.response || (error.response && error.response.status >= 500);
                if (isRetriable && attempt < MAX_PRIMARY_ATTEMPTS) {
                    logger.warn('LlmService', `检测到可重试的服务器端错误。将在 ${RETRY_DELAY_MS / 1000} 秒后进行下一次尝试...`);
                    await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS));
                } else {
                    logger.error('LlmService', '错误不可重试或已达到最大重试次数。放弃主模型。');
                    break;
                }
            }
        }

        if (responseText === null && agentConfig.fallback && agentConfig.fallback.url) {
            logger.log('LlmService', `--- 主模型所有尝试均失败，启动故障转移至备用模型 [${agentConfig.fallback.name}] ---`);
            try {
                responseText = await this._executeApiCall(agentConfig.fallback, prompt, logger, extendedLogContext, forceJsonForApi);
            } catch (fallbackError) {
                logger.error('LlmService', `--- 备用模型调用同样失败 ---`);
                if (fallbackError.response) {
                    logger.error('LlmService', `> Status: ${fallbackError.response.status}`);
                    logger.error('LlmService', `> Data: ${JSON.stringify(fallbackError.response.data)}`);
                } else {
                     logger.error('LlmService', `> Error: ${fallbackError.message}`);
                }
            }
        }
        
        if (responseText === null) {
            logger.error('LlmService', `所有模型（包括主备和所有重试）均调用失败，'${agentType}' 任务无法完成。`);
            return null;
        }

        if (expectJson) {
            return this.intelligentJsonParse(responseText, logger);
        }
        return responseText;
    }
}

module.exports = LlmService;