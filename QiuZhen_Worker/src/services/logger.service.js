// 相对路径: QiuZhen_Worker/src/services/logger.service.js
// 版本号: 1.7.2
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: V1.7.2 并行日志修复版。重构了logToFile方法，能够利用上游传递的logIdentifier为并行任务创建独立的日志目录和更具可读性的文件名，彻底解决了日志覆盖问题并优化了可追溯性。

const fs = require('fs').promises;
const path = require('path');

class Logger {
    constructor(contextId = 'global') {
        this.contextId = contextId;
        this.logBuffer = [];

        if (process.env.ENABLE_LOGS === 'true') {
            // 正常逻辑
        } else {
            this.logBuffer = null;
        }
    }

    _log(level, message, ...optionalParams) {
        const logMessage = `[${this.contextId}] ${message}`;
        const logMethod = console[level] || console.log;

        if (optionalParams.length > 0) {
            logMethod(logMessage, ...optionalParams);
        } else {
            logMethod(logMessage);
        }

        if (this.logBuffer) {
            let bufferMessage = logMessage;
             if (optionalParams.length > 0) {
                bufferMessage += ' ' + optionalParams.map(p => {
                    try {
                        return JSON.stringify(p, null, 2);
                    } catch (e) {
                        return '[Unserializable Object]';
                    }
                }).join(' ');
            }
            this.logBuffer.push(bufferMessage);
        }
    }

    header(title) {
        const line = '='.repeat(title.length + 4);
        const headerMessage = `\n${line}\n  ${title}  \n${line}`;
        console.log(headerMessage);
        if (this.logBuffer) this.logBuffer.push(headerMessage);
    }
    
    subHeader(title) {
        this._log('log', `\n--- ${title} ---`);
    }
    
    log(role, message) {
        this._log('log', `[ ${role} ]: ${message}`);
    }

    warn(role, message) {
        this._log('warn', `⚠️ [ ${role} ]: ${message}`);
    }

    error(role, message, err) {
        this._log('error', `💥 [ ${role} ]: ${message}`);
        if (err) console.error(err);
    }
    
    debug(message, obj) {
        if (process.env.LOG_LEVEL === 'debug') {
             const trimmedObjStr = JSON.stringify(obj, (key, value) => 
                typeof value === 'string' && value.length > 500 ? `${value.substring(0, 500)}...` : value, 2);
            this._log('log', `🔍 DEBUG: ${message} \n${trimmedObjStr}`);
        }
    }
    
    getCapturedLogs() {
        return this.logBuffer ? this.logBuffer.join('\n') : null;
    }
    
    async logToFile(logMeta) {
        if (process.env.FORCE_DISABLE_FILE_LOGS === 'true') {
            return;
        }

        if (!logMeta.logBasePath) {
            this.warn('Logger', 'logBasePath未提供，无法写入LLM交互日志。');
            return;
        }

        try {
            let contentToLog = logMeta.content;
            if (typeof contentToLog !== 'string') {
                contentToLog = JSON.stringify(contentToLog, null, 2);
            }

            // [核心改造] 开始
            const sanitizedBlueprintName = logMeta.department.replace(/[\\/:*?"<>|]/g, '_');
            let logDir;
            let fileName;

            // 检查是否存在并行任务的日志标识符
            if (logMeta.logIdentifier) {
                // 为并行任务创建独立的、带段落名的子目录
                logDir = path.join(logMeta.logBasePath, 'llm_interactions', logMeta.logIdentifier, sanitizedBlueprintName);
                // 使用段落名作为文件名前缀，增强可读性
                fileName = `${logMeta.logIdentifier}_Round_${logMeta.round}_${logMeta.role}_${logMeta.direction}.txt`;
            } else {
                // 保持对非并行步骤（如 plan_report_splitting）的兼容
                logDir = path.join(logMeta.logBasePath, 'llm_interactions', sanitizedBlueprintName);
                const now = new Date();
                const timestampPrefix = `${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}_${String(now.getSeconds()).padStart(2, '0')}s${String(now.getMilliseconds()).padStart(3, '0')}ms`;
                fileName = `${timestampPrefix}_Round_${logMeta.round}_${logMeta.role}_${logMeta.direction}.txt`;
            }
            // [核心改造] 结束
            
            await fs.mkdir(logDir, { recursive: true });
            const filePath = path.join(logDir, fileName);

            await fs.writeFile(filePath, contentToLog, 'utf8');
        } catch (error) {
            this.error('Logger', '写入LLM交互日志失败。', error);
        }
    }
}

module.exports = Logger;