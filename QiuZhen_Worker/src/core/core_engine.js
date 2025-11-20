// 相对路径: QiuZhen_Worker/src/core/core_engine.js
// 版本号: 1.0.2
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V1.0.2 契约修复版。修复了runSingleCall函数签名，将期望的prompt参数修正为promptPayload，以匹配上游Project_Worker发送的数据契约，解决了任务因缺少参数而失败的BUG。

const LlmService = require('./llm.service');
const BlueprintService = require('../services/blueprint.service');

const TEXT_OUTPUT_BLUEPRINTS = new Set(['generate_report_summary']);

class CoreEngine {
    // [核心修正] 将函数签名中的 'prompt' 参数重命名为 'promptPayload'
    static async runSingleCall({ agentRole, promptPayload, blueprintName, logger, ...rest }) {
        // [核心修正] 校验 'promptPayload' 是否存在
        if (!agentRole || !promptPayload) {
            throw new Error(`[核心引擎] 任务缺少 'agentRole' 或 'promptPayload'。`);
        }
        
        logger.log('CoreEngine', `开始执行 ${agentRole} 的单次调用...`);

        const expectsJson = !TEXT_OUTPUT_BLUEPRINTS.has(blueprintName);
        let finalPrompt;
        let llmResult;

        const logContext = {
            department: blueprintName,
            ...rest 
        };

        if (agentRole.toLowerCase() === 'solver') {
            // [核心修正] 将 'prompt' 变量改为 'promptPayload'
            finalPrompt = await BlueprintService.getSolverPrompt(promptPayload);
            llmResult = await LlmService.call('planner', finalPrompt, logger, { ...logContext, role: 'solver' }, expectsJson);
        } else if (agentRole.toLowerCase() === 'verifier') {
            // [核心修正] 将 'prompt' 变量改为 'promptPayload'
            finalPrompt = await BlueprintService.getVerifierPrompt(promptPayload);
            llmResult = await LlmService.call('verifier', finalPrompt, logger, { ...logContext, role: 'verifier' }, true); // Verifier总是需要JSON
        } else {
            throw new Error(`[核心引擎] 未知的 agentRole: ${agentRole}`);
        }

        if (llmResult === null) {
            logger.error('CoreEngine', `${agentRole} 未能从LLM服务获得有效响应。`);
            if (agentRole.toLowerCase() === 'verifier') {
                return { issues: [{ field: 'LLM_SERVICE_ERROR', issue_description: 'Verifier failed to generate a response.', suggestion: 'Please check LLM service status.' }] };
            }
            return null;
        }

        return llmResult;
    }
}

module.exports = CoreEngine;