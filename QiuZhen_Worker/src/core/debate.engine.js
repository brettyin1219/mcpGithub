// 相对路径: QiuZhen_Worker/src/core/debate.engine.js
// 版本号: 5.1.0
// 时间戳（北京时间）: 2024-06-04 10:30:00
// 代码功能简要描述: V5.1.0 异步修复版。通过在调用BlueprintService.get...Prompt方法时增加await，确保传递给LlmService的是解析完成的字符串而非Promise对象，彻底修复了导致LLM API 400错误的根本原因。

const LlmService = require('./llm.service');
const BlueprintService = require('../services/blueprint.service');

const TEXT_OUTPUT_SOLVER_BLUEPRINTS = new Set(['generate_report_summary']);

class DebateEngine {
    static async run({ blueprintName, prompts, config, logBasePath, logger }) {
        const debateRounds = config?.debateRounds || 1;
        if (!prompts || !prompts.solver || !prompts.verifier) {
            throw new Error(`[辩论引擎] 任务缺少预渲染的 prompts。`);
        }

        logger.header(`雅典娜V5.1(异步修复版)辩论引擎启动, 蓝图: ${blueprintName}, 轮次: ${debateRounds}`);
        
        let finalProposal = null;
        let adjudicationLog = [];
        const solverExpectsJson = !TEXT_OUTPUT_SOLVER_BLUEPRINTS.has(blueprintName);

        for (let round = 0; round <= debateRounds; round++) {
            let currentProposal;
            if (round === 0) {
                logger.subHeader(`初始提案生成`);
                
                // [核心修正] 必须 await Promise 解析为 string
                const solverPrompt = await BlueprintService.getSolverPrompt(prompts.solver, { issues: [] });
                const solverResponse = await LlmService.call('planner', solverPrompt, logger, { department: blueprintName, round, role: 'solver', logBasePath }, solverExpectsJson);

                if (solverResponse === null) throw new Error('Planner未能生成有效初始提案。');
                
                finalProposal = solverResponse;
                if (solverResponse.adjudications?.length) adjudicationLog.push(...solverResponse.adjudications);
                logger.log('DebateEngine', `> Solver产出初始提案完毕。`);

                if (debateRounds === 0) break;
            } else {
                logger.subHeader(`第 ${round}/${debateRounds} 轮修正`);

                currentProposal = (finalProposal && typeof finalProposal === 'object' && finalProposal.hasOwnProperty('mainContent'))
                    ? finalProposal.mainContent
                    : finalProposal;

                // [核心修正] 必须 await Promise 解析为 string
                const verifierPrompt = await BlueprintService.getVerifierPrompt(prompts.verifier, currentProposal, adjudicationLog);
                const feedback = await LlmService.call('verifier', verifierPrompt, logger, { department: blueprintName, round, role: 'verifier', logBasePath }, true);
                
                if (feedback === null) throw new Error(`Verifier在第 ${round} 轮未能生成可解析的JSON响应。`);

                if (!feedback.issues || feedback.issues.length === 0) {
                    logger.log('DebateEngine', `✅ Verifier在第 ${round} 轮审核通过，达成共识！`);
                    break;
                }
                
                logger.warn('DebateEngine', `> Verifier发现 ${feedback.issues.length} 个新问题，准备交由Solver修正。`);

                // [核心修正] 必须 await Promise 解析为 string
                const solverPrompt = await BlueprintService.getSolverPrompt(prompts.solver, feedback, currentProposal);
                const solverResponse = await LlmService.call('planner', solverPrompt, logger, { department: blueprintName, round, role: 'solver', logBasePath }, solverExpectsJson);

                if (solverResponse === null) {
                    logger.error('DebateEngine', `第 ${round} 轮 Solver 未能生成有效修正案，采纳上一版提案结束辩论。`);
                    break;
                }
                
                finalProposal = solverResponse;
                if (solverResponse.adjudications?.length) adjudicationLog.push(...solverResponse.adjudications);
                logger.log('DebateEngine', `> Solver产出第 ${round} 版修正案完毕。`);
            }
        }

        logger.log('DebateEngine', '正在进行最终产出的“契约自适应”智能判断...');

        if (finalProposal && typeof finalProposal === 'object' && !finalProposal.hasOwnProperty('mainContent') && adjudicationLog.length > 0) {
            logger.warn('DebateEngine', '检测到非标准输出且存在裁决日志，执行标准化包装...');
            const finalResult = {
                mainContent: finalProposal,
                adjudications: adjudicationLog
            };
            logger.debug('DebateEngine返回[包装后]的标准化结果:', finalResult);
            return finalResult;
        }

        logger.log('DebateEngine', '产出已经是标准结构或无需包装，将返回原始结果。');
        logger.debug('DebateEngine返回[原始]的最终结果:', finalProposal);
        return finalProposal;
    }
}

module.exports = DebateEngine;