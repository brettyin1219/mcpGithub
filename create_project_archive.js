// 相对路径: create_project_archive.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-10-29 10:00:00
// 代码功能简要描述: 一个专业的、可通用的Node.js项目档案生成器。它遍历项目文件，根据灵活的配置生成一个包含项目结构、代码和引用的Markdown档案，专为与AI高效协作而设计。

const fs = require('fs').promises;
const path = require('path');

// -----------------------------------------------------------------------------
// --- 配置区 ---
// 自由修改这些配置，以控制归档的内容。
// -----------------------------------------------------------------------------
const CONFIG = {
    // 1. 定义哪些文件类型将被视为“代码文件”并嵌入内容。
    LANGUAGE_MAP: {
        '.py': 'python', '.html': 'html', '.css': 'css', '.js': 'javascript',
        '.ts': 'typescript', '.jsx': 'jsx', '.tsx': 'tsx', '.vue': 'vue',
        '.json': 'json', '.yml': 'yaml', '.yaml': 'yaml', '.xml': 'xml',
        '.toml': 'toml', '.ini': 'ini', '.cfg': 'ini', '.sql': 'sql',
        '.txt': 'text', '.rst': 'rst', '.md': 'markdown', '.sh': 'shell', '.bat': 'batch',
        'Dockerfile': 'dockerfile', 'LICENSE': 'text', 'README': 'markdown',
        'requirements.txt': 'text'
    },

    // 2. 需要【完全排除】的目录名称。
    EXCLUDE_DIRS: new Set([
        '.git', '__pycache__', '.venv', 'venv', 'env', 'node_modules', '.vscode', '.idea',
        'dist', 'build', 'target', 'eggs', '.eggs', '.history', 'bak', 'backup', 'log', 'logs',
        'output', 'outputs', 'png'
    ]),

    // 3. 需要【完全排除】的特定文件名。
    EXCLUDE_FILES: new Set([
        'create_project_archive.js', // 排除脚本自身
        'create_project_archive.py', // 排除旧脚本
        '.DS_Store', 'Thumbs.db',
        'package-lock.json', // 核心优化：默认排除lock文件
        '.gitkeep'
    ]),

    // 4. 需要【完全排除】的文件扩展名。
    EXCLUDE_EXTENSIONS: new Set([
        '.pyc', '.pyd', '.so', '.o', '.a', '.dll', '.exe',
        '.log', '.tmp', '.swp', '.swo',
        '.db', '.sqlite', '.sqlite3',
        '.zip', '.rar', '.7z', '.tar', '.gz'
    ]),
    
    // 5. 将被识别为“引用文件”（仅记录路径，不嵌入内容）的文件扩展名。
    //    对于AI上下文，图片、字体等二进制文件没有嵌入的价值。
    REFERENCE_EXTENSIONS: new Set([
        '.png', '.jpg', '.jpeg', '.gif', '.bmp', '.svg', '.ico',
        '.woff', '.woff2', '.ttf', '.eot',
        '.mp4', '.mov', '.avi',
        '.pdf'
    ]),

    // 6. 文件大小限制 (单位: KB)。超过此大小的代码文件将被截断。
    MAX_FILE_SIZE_KB: 30,

    // 7. 大文件截断行数。
    TRUNCATE_LINES: 100,

    // 8. 大文件截断字符数。与行数限制共同作用，以先达到的为准。
    TRUNCATE_CHARS: 8192,
};

// -----------------------------------------------------------------------------
// --- 脚本主逻辑 ---
// -----------------------------------------------------------------------------

async function main() {
    const projectRoot = process.cwd();
    const projectName = path.basename(projectRoot);
    const outputFilename = `${projectName}_archive.md`;
    CONFIG.EXCLUDE_FILES.add(outputFilename);

    console.log(`🚀 开始为项目 "${projectName}" 生成档案...`);

    const stats = {
        embedded: [],
        partial: [],
        referenced: [],
        excluded: [],
        processedCount: 0,
        oversizedReport: []
    };

    const structureTree = await buildStructureTree(projectRoot, stats);
    const allFilesToProcess = [...stats.embedded, ...stats.partial, ...stats.referenced].sort();
    stats.processedCount = allFilesToProcess.length;

    await writeMarkdownFile(projectRoot, projectName, outputFilename, structureTree, allFilesToProcess, stats);

    printSummary(outputFilename, stats);
}

async function* walk(dir) {
    for (const d of await fs.readdir(dir, { withFileTypes: true })) {
        const entry = path.join(dir, d.name);
        if (d.isDirectory()) yield* walk(entry);
        else if (d.isFile()) yield entry;
    }
}

function isExcluded(relPath, stats) {
    const parts = relPath.split(/[/\\]/);
    if (parts.some(part => CONFIG.EXCLUDE_DIRS.has(part))) return true;

    const filename = path.basename(relPath);
    if (CONFIG.EXCLUDE_FILES.has(filename)) return true;

    const ext = path.extname(filename);
    if (CONFIG.EXCLUDE_EXTENSIONS.has(ext)) return true;

    return false;
}

async function buildStructureTree(root, stats) {
    const structureLines = [`${path.basename(root)}/\n`];
    const projectFiles = [];

    for await (const p of walk(root)) {
        const relPath = path.relative(root, p).replace(/\\/g, '/');
        if (isExcluded(relPath)) {
            stats.excluded.push(relPath);
            continue;
        }
        projectFiles.push(relPath);
    }
    
    projectFiles.sort();

    for (const relPath of projectFiles) {
        const fileExt = path.extname(relPath);
        const fileName = path.basename(relPath);
        const langKey = CONFIG.LANGUAGE_MAP[fileName] ? fileName : fileExt;

        if (CONFIG.LANGUAGE_MAP[langKey]) {
            const filePath = path.join(root, relPath);
            const fileStats = await fs.stat(filePath);
            const fileSizeKB = fileStats.size / 1024;
            if (fileSizeKB > CONFIG.MAX_FILE_SIZE_KB) {
                stats.partial.push(relPath);
                stats.oversizedReport.push(`${relPath} (${fileSizeKB.toFixed(2)} KB)`);
            } else {
                stats.embedded.push(relPath);
            }
        } else {
            stats.referenced.push(relPath);
        }
    }
    
    // Generate the visual tree
    const tree = new Map();
    for (const p of projectFiles) {
        let currentLevel = tree;
        const parts = p.split('/');
        for (const part of parts) {
            if (!currentLevel.has(part)) {
                currentLevel.set(part, new Map());
            }
            currentLevel = currentLevel.get(part);
        }
    }

    function generateTreeLines(level, prefix) {
        const entries = Array.from(level.keys()).sort((a,b) => {
            const aIsDir = level.get(a).size > 0;
            const bIsDir = level.get(b).size > 0;
            if (aIsDir !== bIsDir) return bIsDir - aIsDir; // Dirs first
            return a.localeCompare(b);
        });
        entries.forEach((entry, i) => {
            const isLast = i === entries.length - 1;
            const connector = isLast ? "└── " : "├── ";
            const isDir = level.get(entry).size > 0;
            structureLines.push(`${prefix}${connector}${entry}${isDir ? '/' : ''}\n`);
            if (isDir) {
                generateTreeLines(level.get(entry), prefix + (isLast ? "    " : "│   "));
            }
        });
    }

    generateTreeLines(tree, "");
    return structureLines.join('');
}


async function writeMarkdownFile(root, projectName, outFilename, structureTree, files, stats) {
    let mdContent = `--- START OF FILE ${outFilename} ---\n\n`;
    const now = new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false }).replace(/\//g, '-');

    mdContent += `# 【项目代码与结构终极档案】\n\n`;
    mdContent += `**项目名称**: ${projectName}\n\n`;
    mdContent += `## 档案清单 (Archive Manifest)\n\n`;
    mdContent += `- **生成时间**: ${now}\n`;
    mdContent += `- **档案内容统计**:\n`;
    mdContent += `  - \` ${stats.embedded.length} \` 个代码文件 (完整嵌入)\n`;
    mdContent += `  - \` ${stats.partial.length} \` 个代码文件 (部分截断, 因 > ${CONFIG.MAX_FILE_SIZE_KB} KB)\n`;
    mdContent += `  - \` ${stats.referenced.length} \` 个引用文件 (仅记录路径)\n`;
    mdContent += `  - **\` ${stats.processedCount} \` 个文件共计被处理**\n\n`;

    mdContent += createCollapsibleSection(`被引用的 ${stats.referenced.length} 个文件列表`, stats.referenced);
    const uniqueExcludedDirs = [...new Set(stats.excluded.map(p => path.dirname(p).split('/')[0] + '/'))];
    mdContent += createCollapsibleSection(`被排除的 ${uniqueExcludedDirs.length} 个文件/目录`, uniqueExcludedDirs);
    mdContent += `---\n\n## 项目结构图\n\n\`\`\`text\n${structureTree}\`\`\`\n\n---\n\n## 文件详细内容\n\n`;

    for (const relPath of files) {
        console.log(`[处理中] ${relPath}`);
        mdContent += await processFile(root, relPath, stats);
    }
    
    await fs.writeFile(path.join(root, outFilename), mdContent, 'utf-8');
}


function createCollapsibleSection(summary, items) {
    let content = `<details>\n<summary><strong>${summary} (点击展开)</strong></summary>\n\n`;
    if (items.length > 0) {
        content += "```text\n" + items.map(item => `- ${item}`).join('\n') + "\n```\n";
    } else {
        content += "\n_无_\n";
    }
    content += "</details>\n\n";
    return content;
}

async function processFile(root, relPath, stats) {
    const filePath = path.join(root, relPath);
    const fileName = path.basename(relPath);
    const fileExt = path.extname(relPath);
    const langKey = CONFIG.LANGUAGE_MAP[fileName] ? fileName : fileExt;
    const language = CONFIG.LANGUAGE_MAP[langKey] || '';

    let fileContent = '';

    try {
        if (stats.embedded.includes(relPath)) {
            const content = await fs.readFile(filePath, 'utf-8');
            fileContent += `### **[代码文件 - 完整] 路径**: \`${relPath}\`\n\n`;
            fileContent += `\`\`\`${language}\n${content.trim()}\n\`\`\`\n\n`;
        } else if (stats.partial.includes(relPath)) {
            const fileStats = await fs.stat(filePath);
            const fileSizeKB = fileStats.size / 1024;
            const content = await fs.readFile(filePath, 'utf-8');
            const lines = content.split('\n');
            const totalLines = lines.length;
            
            let truncatedContent = '';
            let lineCount = 0;
            for (const line of lines) {
                if (lineCount >= CONFIG.TRUNCATE_LINES || truncatedContent.length + line.length > CONFIG.TRUNCATE_CHARS) {
                    break;
                }
                truncatedContent += line + '\n';
                lineCount++;
            }
            truncatedContent = truncatedContent.trim();

            fileContent += `### **[代码文件 - 截断] 路径**: \`${relPath}\`\n\n`;
            fileContent += `> _此文件大小为 ${fileSizeKB.toFixed(2)} KB (共 ${totalLines} 行)，超过 ${CONFIG.MAX_FILE_SIZE_KB} KB 限制。_\n`;
            fileContent += `> _根据 \`TRUNCATE_LINES=${CONFIG.TRUNCATE_LINES}\` 和 \`TRUNCATE_CHARS=${CONFIG.TRUNCATE_CHARS}\` 的双重限制，仅显示 **前 ${lineCount} 行** (约 **${(Buffer.byteLength(truncatedContent) / 1024).toFixed(2)} KB**) 的预览内容。_\n\n`;
            fileContent += `\`\`\`${language}\n${truncatedContent}\n\`\`\`\n\n`;
        } else if (stats.referenced.includes(relPath)) {
            fileContent += `### **[引用文件] 路径**: \`${relPath}\`\n\n`;
            fileContent += `> _此文件类型被配置为仅引用，不包含具体内容。_\n\n`;
        }
    } catch (error) {
        console.error(`  ❌ 处理文件失败: ${relPath} - ${error.message}`);
        fileContent += `### **[处理失败] 路径**: \`${relPath}\`\n\n> _读取或处理此文件时发生错误: ${error.message}_\n\n`;
    }
    
    return fileContent + '---\n\n';
}

function printSummary(filename, stats) {
    console.log("\n" + "=".repeat(60));
    console.log("✅ 项目档案生成完毕！");
    console.log(`   文件已保存至: ${path.join(process.cwd(), filename)}`);
    console.log("\n--- 执行摘要 ---");
    console.log(`   代码文件 (完整嵌入): ${stats.embedded.length}`);
    console.log(`   代码文件 (部分截断): ${stats.partial.length}`);
    console.log(`   引用文件 (仅路径):   ${stats.referenced.length}`);
    console.log(`   总计处理文件:         ${stats.processedCount}`);
    
    if (stats.oversizedReport.length > 0) {
        console.log(`\n--- ${stats.oversizedReport.length} 个文件因超出 ${CONFIG.MAX_FILE_SIZE_KB} KB 大小限制被部分截断 ---`);
        stats.oversizedReport.forEach(item => console.log(`   - ${item}`));
    }
    console.log("=".repeat(60));
}

main().catch(console.error);