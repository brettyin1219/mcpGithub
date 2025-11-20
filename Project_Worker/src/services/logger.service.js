// 相对路径: Project_Worker/src/services/logger.service.js
// 版本号: 1.2.0
// 时间戳（北京时间）: 2025-11-13 11:10:00
// 代码功能简要描述: V1.2.0 健壮性修复版。重构了debug方法，使其能够安全地处理单个或多个参数，彻底解决了因调用方式不一致而打印'undefined'的问题。

class Logger {
    constructor(contextId = 'global') {
        this.contextId = contextId;
        this.logBuffer = null;

        if (process.env.ENABLE_MEETING_MINUTES === 'true') {
            this.logBuffer = [];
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
    
    log(message, ...optionalParams) {
        this._log('log', message, ...optionalParams);
    }

    warn(message, ...optionalParams) {
        this._log('warn', `🟡 WARN: ${message}`, ...optionalParams);
    }

    error(message, errorObject = null) {
        const errorMessage = `💥 ${message}`;
        this._log('error', errorMessage);
        if (errorObject) {
            console.error(errorObject);
            if (this.logBuffer) {
                this.logBuffer.push(`  > Error Details: ${errorObject.stack || errorObject.message}`);
            }
        }
    }

    // --- [核心改造开始] ---
    debug(message, obj) {
        if (process.env.LOG_LEVEL === 'debug') {
            let logMessage = `🔍 DEBUG: ${message}`;
            // 只有在 obj 确实被传入（不是 undefined）时，才尝试序列化和附加它
            if (obj !== undefined) {
                const trimmedObjStr = JSON.stringify(obj, (key, value) => 
                    typeof value === 'string' && value.length > 500 ? `${value.substring(0, 500)}...` : value, 2);
                logMessage += ` \n${trimmedObjStr}`;
            }
            this._log('log', logMessage);
        }
    }
    // --- [核心改造结束] ---

    getCapturedLogs() {
        return this.logBuffer ? this.logBuffer.join('\n') : null;
    }
}

module.exports = Logger;