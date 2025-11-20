// 相对路径: Project_Worker/src/orchestration/strategies/MedicalReportStructuringStrategy.js
// 版本号: 1.0.1
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V1.0.1 字典切片修复版。修复了_sliceDictionary方法在V13重构中引入的功能倒退BUG，恢复了正确的、基于`startsWith`的前缀匹配逻辑，确保了并行处理的子任务能够获取到正确的字典子集。

const fs = require('fs').promises;
const path = require('path');
const { get, set, uniqWith, isEqual } = require('lodash');
const BaseStrategy = require('./BaseStrategy');
const { parseContext } = require('../../parsers/recipe.parser');
const Logger = require('../../services/logger.service');

const TENANTS_DIR = path.resolve(__dirname, '..', '..', '..', '..', 'Tenants');
const MAX_CONCURRENT_SUB_TASKS = 5;

class MedicalReportStructuringStrategy extends BaseStrategy {
    constructor(engineInstance, executePipelineFn) {
        super(engineInstance);
        this.executePipeline = executePipelineFn;
    }

    async loadAssets(jobData, state) {
        this.logger.log('  - [策略: Medical] 执行医疗报告专属资产加载...');
        const tenantId = this.engine.tenantId;

        this.logger.log('  - [兼容流程] 扫描 context.md 以加载文件资产或旧版运行时资产...');
        const contextManifestPath = path.join(TENANTS_DIR, tenantId, 'inputs', 'context.md');
        
        let contextManifest;
        try {
            const contextContent = await fs.readFile(contextManifestPath, 'utf8');
            contextManifest = parseContext(contextContent);
            this.logger.log(`  - 上下文清单 for '${tenantId}' 已加载。`);
        } catch(error) {
            if (error.code === 'ENOENT') {
                this.logger.warn(`  - 未找到 context.md 文件，跳过文件资产加载。`);
                contextManifest = {};
            } else {
                throw error;
            }
        }

        for (const assetName in contextManifest) {
            const assetInfo = contextManifest[assetName];
            if (assetInfo.sourceType === 'path') {
                const assetPath = path.join(TENANTS_DIR, tenantId, 'inputs', assetInfo.source);
                this.logger.debug(`    - 正在加载路径资产 '${assetName}' from:`, assetPath);
                try {
                    const content = await fs.readFile(assetPath, 'utf8');
                    state[assetName] = (assetInfo.type === 'json') ? JSON.parse(content) : content;
                    this.logger.log(`    - 资产 '${assetName}' 从 ${assetInfo.source} 加载成功。`);
                } catch (e) {
                    this.logger.warn(`    - 警告: 加载资产 '${assetName}' 失败: ${e.message}`);
                    state[assetName] = null;
                }
            } else if (assetInfo.sourceType === 'runtime') {
                const runtimeAsset = get(jobData, 'customerData.content');
                if (runtimeAsset !== undefined) {
                    state[assetName] = runtimeAsset;
                    this.logger.log(`    - 运行时资产 '${assetName}' 注入成功。`);
                } else {
                    this.logger.warn(`    - 警告: context.md 定义了运行时资产 '${assetName}'，但任务负载中未找到。`);
                }
            }
        }
    }

    async handleSpecialStep(step, state) {
        if (step.name && step.name.includes('ProcessSectionsInParallel') && step.subRecipe) {
            this.logger.log(`--- [策略: Medical] 开始处理特殊并行步骤: ${step.name} ---`);
            const rawText = get(state, 'customer.report_text');
            const splittingPlan = get(state, this.engine.recipe.steps[this.engine.recipe.steps.indexOf(step) - 1].output);

            if (typeof rawText !== 'string' || typeof splittingPlan !== 'object' || splittingPlan === null) {
                throw new Error(`[策略: Medical] 并行步骤输入无效：需要 'source_text' (string) 和 'plan' (object)。`);
            }

            const sections = this._splitTextByPlan(rawText, splittingPlan);
            this.logger.log(`  - [策略: Medical] 文本已按计划切割为 ${Object.keys(sections).length} 个板块。`);

            const subRecipe = await this.engine._loadRecipe(step.subRecipe);
            const fullDictionary = get(state, 'customer.key_dictionary', []);

            const results = await this._runInPool(MAX_CONCURRENT_SUB_TASKS, Object.entries(sections), async ([sectionName, sectionText]) => {
                const subLogger = new Logger(`${this.logger.contextId}:Parallel_${sectionName.replace(/\s/g, '_')}`);
                subLogger.log(`启动子任务处理...`);
                
                const subState = {
                    section_text: sectionText,
                    key_dictionary_slice: this._sliceDictionary(sectionName, fullDictionary)
                };
                
                const logIdentifier = sectionName.replace(/[\\/:*?"<>|]/g, '_');
                const finalSubState = await this.executePipeline(subRecipe, subState, subLogger, { logIdentifier });
                
                const finalOutputKey = subRecipe.metadata.finalOutput[0];
                return get(finalSubState, finalOutputKey);
            });
            
            const aggregatedResult = this._aggregateResults(results);
            set(state, step.output, aggregatedResult);
            this.logger.log(`--- [策略: Medical] 所有子任务已完成, 结果已聚合。 ---`);
            
            return true;
        }
        return false;
    }

    _splitTextByPlan(rawText, plan) {
        const lines = rawText.split(/\r?\n/);
        const sections = {};
        for (const sectionName in plan) {
            const { start_line, end_line } = plan[sectionName];
            if (typeof start_line !== 'number' || typeof end_line !== 'number' || start_line > end_line) {
                this.logger.warn(`  - [策略] 分割计划中板块 '${sectionName}' 的行号无效，已跳过。`);
                continue;
            }
            sections[sectionName] = lines.slice(start_line - 1, end_line).join('\n');
        }
        return sections;
    }

    // [核心修正] 恢复正确的字典切片逻辑
    _sliceDictionary(sectionName, fullDictionary) {
        const rules = this.engine.state.slicing_rules;
        if (!rules || !rules.slice_by_keyword) {
            this.logger.warn('    - [策略] 未找到字典切片配置，将返回完整字典。');
            return fullDictionary;
        }

        const keyPrefixes = new Set(rules.always_include_prefixes || []);
        let matched = false;
        for (const keyword in rules.slice_by_keyword) {
            if (sectionName.includes(keyword)) {
                rules.slice_by_keyword[keyword].forEach(prefix => keyPrefixes.add(prefix));
                matched = true;
            }
        }
        
        if (matched) {
            const sliced = fullDictionary.filter(item => {
                for (const prefix of keyPrefixes) {
                    if (item.key.startsWith(prefix)) {
                        return true;
                    }
                }
                return false;
            });
            this.logger.log(`    - [策略] 已根据关键词 '${sectionName}' 动态切片, 前缀: [${[...keyPrefixes].join(', ')}], ${fullDictionary.length} -> ${sliced.length} 条.`);
            return sliced;
        } else {
            this.logger.warn(`    - [策略] 未找到 '${sectionName}' 的切片规则，将使用回退包。`);
            const fallbackPrefixes = new Set(rules.fallback_prefixes || []);
            return fullDictionary.filter(item => {
                for (const prefix of fallbackPrefixes) {
                    if (item.key.startsWith(prefix)) {
                        return true;
                    }
                }
                return false;
            });
        }
    }

    async _runInPool(poolLimit, iterable, iteratorFn) {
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

    _aggregateResults(results) {
        this.logger.log('--- [策略] 开始执行原生结果聚合 ---');
        const finalResult = {
            report_metadata: {},
            standardized_report: {},
            knowledge_base_suggestions: [],
            review_queue: []
        };
        let metadataExtracted = false;
        for (const result of (results || [])) {
            if (!result || typeof result !== 'object') continue;
            if (!metadataExtracted && result.report_metadata) {
                finalResult.report_metadata = result.report_metadata;
                metadataExtracted = true;
            }
            if (result.standardized_report) Object.assign(finalResult.standardized_report, result.standardized_report);
            if (result.knowledge_base_suggestions) finalResult.knowledge_base_suggestions.push(...result.knowledge_base_suggestions);
            if (result.review_queue) finalResult.review_queue.push(...result.review_queue);
        }
        finalResult.knowledge_base_suggestions = uniqWith(finalResult.knowledge_base_suggestions, isEqual);
        finalResult.review_queue = uniqWith(finalResult.review_queue, isEqual);
        return finalResult;
    }
}

module.exports = MedicalReportStructuringStrategy;