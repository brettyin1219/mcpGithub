// 相对路径: QiuZhen_Worker/src/utils/json.repair.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-13 11:35:00
// 代码功能简要描述: 一个独立的、健壮的JSON修复和解析工具。采用多阶段修复策略，专门用于处理来自LLM的不规范JSON输出。

/**
 * 尝试多种策略修复并解析一个可能不规范的JSON字符串。
 * @param {string} rawText - 从LLM返回的原始文本。
 * @param {object} [logger=console] - 用于记录修复过程的日志记录器实例。
 * @returns {object|null} - 成功解析后的JavaScript对象，或在所有尝试失败后返回null。
 */
function repairAndParseJson(rawText, logger = console) {
    if (!rawText || typeof rawText !== 'string') {
        if (logger.warn) logger.warn('JsonRepair', '接收到无效输入 (非字符串或为空)，返回 null。');
        return null;
    }

    let jsonText = rawText.trim();

    // 策略1: 直接解析
    try {
        return JSON.parse(jsonText);
    } catch (e) {
        if (logger.warn) logger.warn('JsonRepair', `直接解析失败: ${e.message}。启动多阶段修复...`);
    }

    // 策略2: 从Markdown代码块中提取
    const codeBlockMatch = jsonText.match(/```json\s*([\s\S]*?)\s*```/);
    if (codeBlockMatch && codeBlockMatch[1]) {
        jsonText = codeBlockMatch[1].trim();
        try {
            const parsed = JSON.parse(jsonText);
            if (logger.log) logger.log('JsonRepair', '✅ 修复成功：已从Markdown代码块中提取。');
            return parsed;
        } catch (e) {
            if (logger.warn) logger.warn('JsonRepair', `从代码块提取后解析仍失败: ${e.message}。`);
        }
    }

    // 策略3: 智能补全数组括号（处理 {...},{...} 或 {...},{...}] 或 [{...},{...} 等情况）
    let potentialArray = jsonText;
    const startsWithBrace = potentialArray.startsWith('{');
    const endsWithBrace = potentialArray.endsWith('}');
    const startsWithBracket = potentialArray.startsWith('[');
    const endsWithBracket = potentialArray.endsWith(']');

    if (!startsWithBracket && (endsWithBracket || (startsWithBrace && endsWithBrace && potentialArray.includes('},{')))) {
        potentialArray = '[' + potentialArray;
    }
    if (!potentialArray.endsWith(']') && potentialArray.startsWith('[')) {
        potentialArray = potentialArray + ']';
    }
    
    if (potentialArray !== jsonText) {
        try {
            const parsed = JSON.parse(potentialArray);
            if (logger.log) logger.log('JsonRepair', '✅ 修复成功：已智能补全数组的方括号。');
            return parsed;
        } catch (e) {
            if (logger.warn) logger.warn('JsonRepair', `智能补全括号后解析仍失败: ${e.message}。`);
        }
    }
    
    // 策略4: 提取第一个完整的JSON对象或数组
    const firstBracket = jsonText.indexOf('{');
    const firstSquareBracket = jsonText.indexOf('[');
    let startIndex = -1;

    if (firstBracket === -1) startIndex = firstSquareBracket;
    else if (firstSquareBracket === -1) startIndex = firstBracket;
    else startIndex = Math.min(firstBracket, firstSquareBracket);

    if (startIndex !== -1) {
        const startChar = jsonText[startIndex];
        const endChar = startChar === '{' ? '}' : ']';
        let braceCount = 0;
        let inString = false;
        
        for (let i = startIndex; i < jsonText.length; i++) {
            const char = jsonText[i];
            if (char === '"' && (i === 0 || jsonText[i-1] !== '\\')) {
                inString = !inString;
            }
            if (!inString) {
                if (char === startChar) braceCount++;
                else if (char === endChar) braceCount--;
            }
            if (braceCount === 0) {
                const extractedJson = jsonText.substring(startIndex, i + 1);
                try {
                    const parsed = JSON.parse(extractedJson);
                    if (logger.log) logger.log('JsonRepair', '✅ 修复成功：已通过括号匹配提取出有效JSON。');
                    return parsed;
                } catch (e) {
                    if (logger.warn) logger.warn('JsonRepair', `括号匹配提取后解析仍失败: ${e.message}。`);
                }
                break; 
            }
        }
    }

    if(logger.error) {
        logger.error('JsonRepair', `所有修复尝试均告失败。返回 null.`);
        logger.error('JsonRepair', '--- 导致解析失败的原始文本如下 ---');
        console.log(rawText);
        logger.error('JsonRepair', '--- 原始文本结束 ---');
    }
    return null;
}

module.exports = {
    repairAndParseJson,
};