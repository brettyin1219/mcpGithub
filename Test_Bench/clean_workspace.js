// 相对路径: Test_Bench/clean_workspace.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-10-29 19:00:00
// 代码功能简要描述: 工作区清理工具。递归删除所有租户下的 logs 和 outputs 文件夹。

const fs = require('fs').promises;
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..'); 
const TENANTS_DIR = path.join(PROJECT_ROOT, 'Tenants');
const DIRS_TO_CLEAN = ['logs']; // [核心修正] 清理目标列表

async function cleanWorkspace() {
    console.log('--- 开始清理所有租户的工作区 (logs, outputs) ---');
    try {
        const tenants = await fs.readdir(TENANTS_DIR, { withFileTypes: true });
        
        for (const tenant of tenants) {
            if (tenant.isDirectory()) {
                for (const dirName of DIRS_TO_CLEAN) {
                    const dirPath = path.join(TENANTS_DIR, tenant.name, dirName);
                    try {
                        await fs.access(dirPath);
                        await fs.rm(dirPath, { recursive: true, force: true });
                        console.log(`✅ 已成功删除: ${path.relative(PROJECT_ROOT, dirPath)}`);
                    } catch (error) {
                        if (error.code !== 'ENOENT') {
                            console.error(`❌ 删除失败: ${path.relative(PROJECT_ROOT, dirPath)}`, error);
                        }
                    }
                }
            }
        }
        console.log('\n--- 工作区清理完成。 ---');
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error('❌ 清理过程中发生严重错误:', error);
        }
    }
}

cleanWorkspace();