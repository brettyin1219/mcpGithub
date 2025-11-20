// 相对路径: Project_Worker/src/utils/rendering.helpers.js
// 版本号: 1.4.0
// 时间戳（北京时间）: 2025-11-08 11:15:00
// 代码功能简要描述: V1.4.0 条件渲染版。核心函数renderTextWithFormatting升级，能够智能区分单行与多行文本。仅在文本包含换行符时才使用<p>标签包裹段落，从而修复了因过度包裹导致单行引用（如poster_quote）HTML结构错误和样式错乱的问题。

const path = require('path');
const fs = require('fs').promises;

/**
 * 格式化文本，处理 <strong> 标签并根据内容智能转换为<p>段落或纯文本。
 * @param {string} text - 原始文本.
 * @returns {string} 格式化后的HTML字符串.
 */
function renderTextWithFormatting(text = '') { 
    const rawText = String(text || '');
    
    // 统一进行高亮标签替换
    const highlightedText = rawText
        .replace(/<strong>/g, '<span class="highlight">')
        .replace(/<\/strong>/g, '</span>');

    // [核心修正] 仅在文本包含换行符时，才进行段落处理
    if (highlightedText.includes('\n')) {
        const paragraphs = highlightedText.split(/\n+/);
        return paragraphs
            .filter(p => p.trim() !== '') // 过滤掉空行
            .map(p => `<p>${p.trim()}</p>`)
            .join('');
    } else {
        // 对于单行文本（如金句），直接返回处理了高亮的文本，不包裹<p>
        return highlightedText;
    }
}


/**
 * 将项目数组渲染为HTML列表。
 * @param {string[]} items - 字符串数组.
 * @returns {string} HTML `<li>` 字符串.
 */
function renderList(items = []) { 
    if (!Array.isArray(items) || items.length === 0) return '<li>无</li>'; 
    return items.map(item => `<li>${renderTextWithFormatting(item)}</li>`).join(''); 
}

/**
 * 解析知识库文件内容，提取服务视觉信息。
 * @param {string} fileContent - 知识库文件内容.
 * @returns {Map<string, {image: string|null, theme: string}>} 服务名称到视觉信息的映射.
 */
function parseKnowledgeBase(fileContent) { 
    const serviceMap = new Map(); 
    if (!fileContent) return serviceMap; 
    const items = fileContent.split(/---.*?---/s); 
    for (const item of items) { 
        if (item.trim() === '') continue; 
        const entry = {}; 
        const lines = item.split('\n'); 
        for (const line of lines) { 
            const match = line.match(/^([^：:]+?)[:：](.*)$/s); 
            if (match) { 
                const key = match[1].trim(); 
                const value = match[2].trim(); 
                if (key === '服务名称') entry.service_name = value; 
                if (key === '配图') entry.image = value; 
                if (key === '风格') entry.theme = value; 
            } 
        } 
        if (entry.service_name) { 
            serviceMap.set(entry.service_name, { image: entry.image || null, theme: entry.theme || 'theme-premium' }); 
        } 
    } 
    return serviceMap; 
}

/**
 * 拷贝渲染所需的海报图片等资产到输出目录。
 * @param {Array<object>} materials - 营销物料数组.
 * @param {Map} serviceVisualsMap - 服务视觉信息映射.
 * @param {string} projectDir - 项目根目录.
 * @param {string} outputDir - 输出目录.
 */
async function copyAssets(materials, serviceVisualsMap, projectDir, outputDir) {
    if (!materials || materials.length === 0) return;
    const sourceAssetDir = path.join(projectDir, 'project_inputs', 'assets');
    const destAssetDir = path.join(outputDir, 'assets');
    await fs.mkdir(destAssetDir, { recursive: true });
    const assetsToCopy = new Set();
    for (const material of materials) {
        const visualInfo = serviceVisualsMap.get(material.related_service_name);
        if (visualInfo && visualInfo.image) {
            assetsToCopy.add(visualInfo.image);
        }
    }
    for (const assetFile of assetsToCopy) {
        const sourcePath = path.join(sourceAssetDir, assetFile);
        const destPath = path.join(destAssetDir, assetFile);
        try {
            await fs.copyFile(sourcePath, destPath);
        } catch (e) {
            console.warn(`[Renderer Helper] 🟡 警告: 拷贝资产失败: ${assetFile}。`);
        }
    }
}

module.exports = {
    renderTextWithFormatting,
    renderList,
    parseKnowledgeBase,
    copyAssets,
};