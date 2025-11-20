// 相对路径: Project_Worker/src/orchestration/orchestration_engine.js
// 版本号: 13.0.1
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V13.0.1 迁移修复版。将重构过程中遗漏的_addLineNumbers辅助函数重新添加回引擎，修复了因方法缺失导致的TypeError，确保了plan_report_splitting步骤的正常执行。

const fs = require('fs').promises;
const path = require('path');
const { get, set } = require('lodash');
const { QueueEvents } = require('bullmq');
const { parseRecipe } = require('../parsers/recipe.parser');
const { createQueue, connection } = require('../config/queue.config');

const DefaultStrategy = require('./strategies/DefaultStrategy');
const MedicalReportStructuringStrategy = require('./strategies/MedicalReportStructuringStrategy');

const debateQueue = createQueue('debate-jobs');
const debateQueueEvents = new QueueEvents('debate-jobs', { connection });

const ROOT_DIR = path.resolve(__dirname, '..', '..', '..');
const RECIPES_DIR = path.join(ROOT_DIR, 'Recipes');
const TENANTS_DIR = path.join(ROOT_DIR, 'Tenants');
const BLUEPRINTS_DIR = path.join(ROOT_DIR, 'Blueprints');

const DEBATE_JOB_TIMEOUT = parseInt(process.env.DEBATE_JOB_TIMEOUT, 10) || 600000;

const blueprintCache = new Map();
const recipeCache = new Map();

function _parseSop(sopContent) {
    const contentWithoutComments = sopContent.replace(/^(?:\/\/.*|\#.*)\r?\n/gm, (match, offset) => {
        if (sopContent.substring(0, offset).trim() === '') return '';
        return match;
    }).trim();

    const blocks = {};
    const blockRegex = /--- BLOCK: ([\w_]+) ---\s*([\s\S]*?)(?=\s*--- BLOCK:|$)/g;
    let match;
    while ((match = blockRegex.exec(contentWithoutComments)) !== null) {
        const blockName = match[1];
        const blockContent = match[2].trim();
        blocks[blockName] = blockContent;
    }
    return blocks;
}

class OrchestrationEngine {
    constructor(job, logger) {
        this.job = job;
        this.jobData = job.data;
        this.state = {};
        this.logger = logger;
        this.tenantId = null;
        this.strategy = null;
    }

    _initializeStrategy() {
        if (this.tenantId === 'medical_report_structuring') {
            this.logger.log('  - [引擎] 检测到 medical_report_structuring，加载专属策略...');
            this.strategy = new MedicalReportStructuringStrategy(this, this._executePipeline.bind(this));
        } else {
            this.logger.log('  - [引擎] 加载默认租户策略...');
            this.strategy = new DefaultStrategy(this);
        }
    }

    async _loadRecipe(recipeName) {
        if (recipeCache.has(recipeName)) return recipeCache.get(recipeName);
        const recipePath = path.join(RECIPES_DIR, `${recipeName}.md`);
        this.logger.log(`  - [引擎] 首次加载配方: ${recipeName} from ${recipePath}`);
        const recipeContent = await fs.readFile(recipePath, 'utf8');
        const recipe = parseRecipe(recipeContent);
        if (!recipe || !recipe.metadata) {
            throw new Error(`Invalid recipe format in ${recipeName}.md`);
        }
        recipeCache.set(recipeName, recipe);
        return recipe;
    }
    
    async _loadBlueprint(blueprintName) {
        if (!blueprintName) {
            throw new TypeError('The "path" argument must be of type string. Received null');
        }
        if (blueprintCache.has(blueprintName)) return blueprintCache.get(blueprintName);
        
        const blueprintPath = path.join(BLUEPRINTS_DIR, `${blueprintName}.txt`);
        this.logger.log(`  - [引擎] 首次加载蓝图 (SOP中心化): ${blueprintName} from ${blueprintPath}`);

        try {
            const sopContent = await fs.readFile(blueprintPath, 'utf8');
            const blueprint = _parseSop(sopContent);
            blueprint.name = blueprintName;
            
            if (Object.keys(blueprint).length === 0) {
                 throw new Error('SOP文件解析失败，未找到任何BLOCK。请检查文件格式。');
            }

            blueprintCache.set(blueprintName, blueprint);
            return blueprint;
        } catch (error) {
            this.logger.error(`[引擎] 加载蓝图 '${blueprintName}' 失败 from ${blueprintPath}。`, error);
            throw error;
        }
    }

    async _loadPlan() {
        this.logger.log('--- [1/4] 加载计划 ---');
        let recipeName, tenantId;

        if (this.jobData.target_recipe) {
            this.logger.log('  - 检测到V1标准报文，从 "target_recipe" 获取计划信息。');
            const { recipe_name, tenant_id } = this.jobData.target_recipe;
            recipeName = recipe_name;
            tenantId = tenant_id;
        } else if (this.jobData.executionParams) {
            this.logger.log('  - 未检测到V1报文，回退至旧版兼容模式，从 "executionParams" 获取计划信息。');
            ({ recipeName, tenantId } = this.jobData.executionParams);
        } else {
            throw new Error("任务负载格式无法识别: 既没有 'target_recipe' 也没有 'executionParams'。");
        }
        
        this.tenantId = tenantId;
        this.recipe = await this._loadRecipe(recipeName);
        this.logger.log(`主配方 '${this.recipe.metadata.name}' 已加载。`);
    }

    _fillTemplate(templateString, dataContext) {
        if (typeof templateString !== 'string') return templateString;
        
        return templateString.replace(/{{(.*?)}}/g, (match, key) => {
            const value = get(dataContext, key.trim(), '');
            if (typeof value === 'object') {
                return JSON.stringify(value, null, 2);
            }
            return value;
        });
    }

    // [核心修正] 将 _addLineNumbers 函数重新添加回引擎
    _addLineNumbers(text) {
        if (typeof text !== 'string') return '';
        const lines = text.split(/\r?\n/);
        return lines.map((line, index) => `${index + 1}: ${line}`).join('\n');
    }

    async _runSingleAgentCall(blueprintName, agentRole, round, promptPayload, logContext = {}) {
        const sanitizedBlueprintName = blueprintName.replace(/.*:\s*/, '').replace(/\s/g, '_');
        const jobIdPrefix = logContext.logIdentifier ? `${this.job.id}-${logContext.logIdentifier}` : this.job.id;
        const jobId = `agent-${jobIdPrefix}-${sanitizedBlueprintName}-R${round}-${agentRole}`;

        const jobPayload = {
            parentJobId: this.job.id,
            jobId: jobId,
            tenantId: this.tenantId,
            blueprintName: blueprintName,
            agentRole: agentRole,
            round: round,
            promptPayload: promptPayload,
            logBasePath: path.join(TENANTS_DIR, this.tenantId, 'logs', `job-${this.job.id}`),
            ...logContext
        };
    
        this.logger.log(`    - [辩论引擎] 提交 ${agentRole} 任务到队列 (Round: ${round})...`);
        const agentJob = await debateQueue.add('process-single-call', jobPayload, { jobId });
        
        this.logger.log(`    - [辩论引擎] 等待 ${agentRole} 任务完成...`);
        const result = await agentJob.waitUntilFinished(debateQueueEvents, DEBATE_JOB_TIMEOUT);
        this.logger.log(`    - [辩论引擎] ${agentRole} 任务完成。`);
        return result;
    }

    async _executeStep(step, state, logger, logContext = {}) {
        logger.log(`  - 执行步骤: ${step.name} (蓝图: ${step.blueprint})`);

        const blueprint = await this._loadBlueprint(step.blueprint);

        const runtimeInputs = {};
        if (typeof step.inputs === 'object' && step.inputs !== null) {
            for (const blueprintVar in step.inputs) {
                const stateVar = step.inputs[blueprintVar];
                runtimeInputs[blueprintVar] = get(state, stateVar);
                logger.debug(`    - [输入映射] 准备运行时输入: '${blueprintVar}' <-- '${stateVar}'`);
            }
        } else if (typeof step.inputs === 'string') {
             runtimeInputs[step.inputs] = get(state, step.inputs);
        }

        if (step.blueprint === 'plan_report_splitting') {
            runtimeInputs['line_numbered_report_text'] = this._addLineNumbers(runtimeInputs['report_text']);
        }

        let currentProposal = null;
        let adjudicationLog = [];

        logger.log(`    --- [辩论引擎] 开始创造阶段 (第0轮) ---`);
        const initialSolverPayload = {
            developer_prompt_blocks: {
                ROLE_AND_MISSION: blueprint.ROLE_AND_MISSION,
                CORE_GENERATION_RULES: blueprint.CORE_GENERATION_RULES,
                OUTPUT_SPECIFICATION: blueprint.OUTPUT_SPECIFICATION,
            },
            runtime_inputs: runtimeInputs,
            feedback: { issues: [] },
            previous_proposal: null
        };
        const initialResult = await this._runSingleAgentCall(step.blueprint, 'Solver', 0, initialSolverPayload, logContext);
        if (!initialResult) {
            throw new Error(`[辩论引擎] Solver在创造阶段未能生成有效提案，任务终止。`);
        }
        currentProposal = (initialResult && initialResult.hasOwnProperty('mainContent')) ? initialResult.mainContent : initialResult;
        logger.log(`    - [辩论引擎] Solver 已产出初始提案。`);

        const debateRounds = step.debateRounds || 0;
        if (debateRounds > 0) {
            let feedback = { issues: [] };
            for (let round = 1; round <= debateRounds; round++) {
                logger.log(`    --- [辩论引擎] 开始修正阶段 第 ${round}/${debateRounds} 轮 ---`);

                const verifierPromptPayload = {
                    verifier_blocks: {
                        CORE_GENERATION_RULES: blueprint.CORE_GENERATION_RULES,
                        VERIFIER_CHECKLIST: blueprint.VERIFIER_CHECKLIST,
                        input_parameters_rendered: this._fillTemplate(blueprint.INPUT_PARAMETERS || '', { ...state, ...runtimeInputs }),
                    },
                    proposal: currentProposal,
                    adjudication_log: adjudicationLog
                };
                feedback = await this._runSingleAgentCall(step.blueprint, 'Verifier', round, verifierPromptPayload, logContext);

                if (!feedback || !feedback.issues) {
                    logger.warn(`    - [辩论引擎] Verifier在第 ${round} 轮返回了无效的反馈格式，辩论终止。`);
                    break;
                }
                if (feedback.issues.length === 0) {
                    logger.log(`    - [辩论引擎] ✅ Verifier在第 ${round} 轮审核通过，达成共识！`);
                    break;
                }
                logger.warn(`    - [辩论引擎] 🟡 Verifier发现 ${feedback.issues.length} 个新问题，准备交由Solver修正。`);

                const revisionSolverPayload = {
                    developer_prompt_blocks: {
                        ROLE_AND_MISSION: blueprint.ROLE_AND_MISSION,
                        CORE_GENERATION_RULES: blueprint.CORE_GENERATION_RULES,
                        OUTPUT_SPECIFICATION: blueprint.OUTPUT_SPECIFICATION,
                    },
                    runtime_inputs: runtimeInputs,
                    feedback: feedback,
                    previous_proposal: currentProposal
                };
                const revisionResult = await this._runSingleAgentCall(step.blueprint, 'Solver', round, revisionSolverPayload, logContext);
                
                if (!revisionResult) {
                    logger.error(`    - [辩论引擎] Solver在第 ${round} 轮未能生成有效修正案，采纳上一版提案结束辩论。`);
                    break;
                }
                
                currentProposal = revisionResult.mainContent;
                if (revisionResult.adjudications?.length) {
                    adjudicationLog = [...adjudicationLog, ...revisionResult.adjudications];
                }
                logger.log(`    - [辩论引擎] Solver 已产出第 ${round} 版修正案。`);
                
                if (round === debateRounds) {
                    logger.log(`    - [辩论引擎] 已达到最大修正轮次，采纳最终版提案。`);
                }
            }
        }
    
        if (step.output) {
            set(state, step.output, currentProposal);
            logger.log(`    - 步骤最终输出已保存到 state['${step.output}']`);
        }
    }
    
    async _executePipeline(recipe, state, logger, logContext = {}) {
        for (const [index, step] of recipe.steps.entries()) {
            const wasHandledByStrategy = await this.strategy.handleSpecialStep(step, state);
            if (wasHandledByStrategy) {
                continue;
            }

            await this._executeStep(step, state, logger, logContext);
        }
        return state;
    }

    _buildFinalReport(finalState) {
        this.logger.log('--- [4/4] 构建最终报告 ---');
        
        const finalReport = {};
        if (this.jobData.customerIdentifier) {
            finalReport.customer_id = this.jobData.customerIdentifier;
        }
        const customerObj = get(finalState, 'customer');
        if (customerObj && typeof customerObj === 'object') {
             finalReport.customer_name = customerObj.name;
        }
        
        const outputKeys = this.recipe.metadata?.finalOutput || [];
        for (const key of outputKeys) {
            if (get(finalState, key) !== undefined) {
                finalReport[key] = get(finalState, key);
            } else {
                this.logger.warn(`finalOutput中定义的'${key}'在state中未找到，已跳过。`);
            }
        }
        
        return finalReport;
    }

    async run() {
        try {
            this.logger.log(`====== 开始执行项目任务 (引擎版本: 13.0.1) ======`);
            await this._loadPlan();
            this._initializeStrategy();

            this.logger.log('--- [2/4] 加载业务资产 (委托策略) ---');
            await this.strategy.loadAssets(this.jobData, this.state);

            this.logger.log('--- [3/4] 执行业务流水线 ---');
            const finalState = await this._executePipeline(this.recipe, this.state, this.logger);
            
            const finalReport = this._buildFinalReport(finalState);
            this.logger.log(`====== 项目任务成功完成 ======`);
            return finalReport;
        } catch (error) {
            this.logger.error('OrchestrationEngine 在执行过程中发生严重错误', error);
            throw error;
        }
    }
}

module.exports = OrchestrationEngine;