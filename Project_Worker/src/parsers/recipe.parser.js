// 相对路径: Project_Worker/src/parsers/recipe.parser.js
// 版本号: 1.3.0
// 时间戳（北京时间）: 2025-11-11 18:20:00
// 代码功能简要描述: V1.3.0 并行处理增强版。新增了对“使用内部配方”指令的解析能力，以支持“分而治之”的并行工作流，同时保持对旧格式的完全兼容。

const matter = require('gray-matter');

/**
 * 解析 context.md 文件内容
 * @param {string} content - context.md 文件的完整内容
 * @returns {Object} - 一个映射逻辑资产名称到其属性的对象
 */
function parseContext(content) {
    const assets = {};
    const lines = content.split('\n');
    const assetRegex = /-\s*\*\*(?:.*?)\s*\((.*?)\)\*\*:\s*`(\w+)`\s*`路径:\s*(.*?)`/;
    const runtimeAssetRegex = /-\s*\*\*(?:.*?)\s*\((.*?)\)\*\*:\s*`(\w+)`\s*`来源:\s*(.*?)`/;

    for (const line of lines) {
        const fileMatch = line.match(assetRegex);
        if (fileMatch) {
            const [, key, type, source] = fileMatch;
            assets[key.trim()] = { type: type.trim(), source: source.trim(), sourceType: 'path' };
            continue;
        }

        const runtimeMatch = line.match(runtimeAssetRegex);
        if (runtimeMatch) {
            const [, key, type, source] = runtimeMatch;
            assets[key.trim()] = { type: type.trim(), source: source.trim(), sourceType: 'runtime' };
        }
    }
    return assets;
}

/**
 * 解析 recipe.md 文件内容
 * @param {string} content - recipe.md 文件的完整内容
 * @returns {Object} - 包含元数据和步骤数组的配方对象
 */
function parseRecipe(content) {
    const { data: metadata, content: markdownBody } = matter(content);

    const steps = [];
    const stepBlocks = markdownBody.split('## ').slice(1);

    const blueprintRegex = /-\s*\*\*使用蓝图\*\*:\s*`?(.+?)`?$/m;
    // --- [核心改造] 新增对内部配方的解析 ---
    const subRecipeRegex = /-\s*\*\*使用内部配方\*\*:\s*`?(.+?)`?$/m;
    // --- 改造结束 ---
    const debateRegex = /-\s*\*\*辩论强度\*\*:\s*`?(\d+)`?/m;
    const outputRegex = /-\s*\*\*输出\*\*:\s*保存为\s*`?(.+?)`?$/m;
    const inputLineRegex = /-\s*`(.+?)`\s*使用\s*`(.+?)`$/;
    const singleInputRegex = /-\s*\*\*输入\*\*:\s*`(.+?)`$/m; // 支持单个输入的简化语法

    for (const block of stepBlocks) {
        const lines = block.split('\n');
        const stepName = lines[0].trim();
        const stepBody = lines.slice(1).join('\n');

        const step = {
            name: stepName,
            blueprint: blueprintRegex.exec(stepBody)?.[1].trim() || null,
            // --- [核心改造] ---
            subRecipe: subRecipeRegex.exec(stepBody)?.[1].trim() || null,
            // --- 改造结束 ---
            debateRounds: parseInt(debateRegex.exec(stepBody)?.[1] || '1', 10),
            output: outputRegex.exec(stepBody)?.[1].trim() || null,
            inputs: {}
        };

        const inputSectionMatch = stepBody.match(/-\s*\*\*输入\*\*:\s*([\s\S]*?)(?=\n-|\n##|$)/);
        if (inputSectionMatch) {
            const inputContent = inputSectionMatch[1].trim();
            const inputLines = inputContent.split('\n');
            // 检查是否是多行键值对格式
            if (inputLines.some(line => line.includes('使用'))) {
                for (const line of inputLines) {
                    const inputMatch = line.trim().match(inputLineRegex);
                    if (inputMatch) {
                        const [, blueprintVar, contextVar] = inputMatch;
                        step.inputs[blueprintVar.trim()] = contextVar.trim();
                    }
                }
            } else { // 否则认为是单行输入
                 step.inputs = inputContent;
            }
        }
        steps.push(step);
    }

    return { metadata, steps };
}

module.exports = {
    parseContext,
    parseRecipe,
};