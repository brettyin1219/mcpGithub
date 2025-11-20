// 相对路径: QiuZhen_Worker/src/services/blueprint.service.js
// 版本号: 8.1.0
// 时间戳（北京时间）: 2025-11-13 09:46:00
// 代码功能简要描述: V8.1.0 数组输入修复版。重构了getSolverPrompt中的运行时输入构建逻辑，能够智能检测并正确处理数组类型的输入，通过遍历数组元素来构建提示词，彻底解决了因输入截断导致的数据丢失BUG。

const fs = require('fs').promises;
const path = require('path');

const WORKER_DIR = path.resolve(__dirname, '..', '..');
const FRAMEWORK_PROMPTS_DIR = path.join(WORKER_DIR, 'src', 'core');

const promptCache = new Map();

class BlueprintService {
    static async _loadPrompt(fileName) {
        if (promptCache.has(fileName)) return promptCache.get(fileName);
        
        let filePath;
        if (fileName.startsWith('framework_prompts/')) {
            filePath = path.join(WORKER_DIR, 'src', 'core', fileName);
        } else {
            filePath = path.join(FRAMEWORK_PROMPTS_DIR, fileName);
        }

        try {
            const content = await fs.readFile(filePath, 'utf8');
            promptCache.set(fileName, content);
            return content;
        } catch (error) {
            console.error(`[BlueprintService] 致命错误: 无法加载提示词文件 ${fileName} from ${filePath}`, error);
            throw error;
        }
    }
    
    static _fillTemplate(template, variables) {
        let filled = template;
        for (const key in variables) {
            const regex = new RegExp(`{{${key}}}`, 'g');
            const valueSource = variables[key];
            let valueString;
            if (valueSource === null || valueSource === undefined) {
                valueString = 'null';
            } else if (typeof valueSource === 'string') {
                valueString = valueSource;
            } else {
                valueString = JSON.stringify(valueSource, null, 2);
            }
            filled = filled.replace(regex, valueString);
        }
        return filled;
    }

    static async getSolverPrompt(promptPayload) {
        const { developer_prompt_blocks, runtime_inputs, feedback, previous_proposal } = promptPayload;
        
        let runtimeInputsString = '# 核心输入信息\n';
        if (runtime_inputs && Object.keys(runtime_inputs).length > 0) {
            for (const key in runtime_inputs) {
                runtimeInputsString += `## ${key}\n`;
                let value = runtime_inputs[key];

                if (value === undefined || value === null) {
                    runtimeInputsString += `(无提供)\n\n`;
                } else {
                    // --- [核心改造开始] ---
                    // 智能判断输入是否为数组，并进行相应的格式化
                    if (Array.isArray(value)) {
                        // 如果是数组，则遍历每一个元素，并将其格式化为独立的JSON块
                        const items = value.map(item => JSON.stringify(item, null, 2)).join(',\n');
                        runtimeInputsString += `[\n${items}\n]\n\n`;
                    } else if (typeof value === 'object') {
                        // 如果是普通对象，则直接格式化
                        runtimeInputsString += `${JSON.stringify(value, null, 2)}\n\n`;
                    } else {
                        // 如果是字符串或其他基本类型，则直接使用
                        runtimeInputsString += `${value}\n\n`;
                    }
                    // --- [核心改造结束] ---
                }
            }
        } else {
            runtimeInputsString += '(本次任务无运行时输入)\n';
        }

        const developer_prompt = `${this._fillTemplate(developer_prompt_blocks.ROLE_AND_MISSION, runtime_inputs)}
# 核心工作手册
${this._fillTemplate(developer_prompt_blocks.CORE_GENERATION_RULES, runtime_inputs)}
${this._fillTemplate(developer_prompt_blocks.OUTPUT_SPECIFICATION, runtime_inputs)}
${runtimeInputsString.trim()}
# 【最终指令】
严格遵循SOP，立即开始生成内容。`;

        if (!feedback || !feedback.issues || feedback.issues.length === 0) {
            return developer_prompt;
        }
        
        const addonPrompt = await this._loadPrompt('framework_prompts/solver_addon.txt');
        return this._fillTemplate(addonPrompt, {
            developer_prompt: developer_prompt,
            feedback,
            previous_proposal
        });
    }

    static async getVerifierPrompt(promptPayload) {
        const { verifier_blocks, proposal, adjudication_log } = promptPayload;
        
        const platformVerifierPrompt = await this._loadPrompt('platform_verifier_prompt.txt');

        return this._fillTemplate(platformVerifierPrompt, {
            adjudication_log: adjudication_log || [],
            proposal: typeof proposal === 'object' ? JSON.stringify(proposal, null, 2) : String(proposal || ''),
            VERIFIER_CHECKLIST: verifier_blocks.VERIFIER_CHECKLIST,
            CORE_GENERATION_RULES: verifier_blocks.CORE_GENERATION_RULES,
            input_parameters_rendered: verifier_blocks.input_parameters_rendered,
        });
    }
}

module.exports = BlueprintService;