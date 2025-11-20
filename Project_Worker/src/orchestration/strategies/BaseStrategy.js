// 相对路径: Project_Worker/src/orchestration/strategies/BaseStrategy.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: 租户策略的抽象基类。定义了所有具体策略必须实现的接口（loadAssets, handleSpecialStep），为引擎提供了统一的、可插拔的业务逻辑扩展点。

class BaseStrategy {
    constructor(engineInstance) {
        if (this.constructor === BaseStrategy) {
            throw new Error("抽象类 'BaseStrategy' 不能被直接实例化。");
        }
        this.engine = engineInstance;
        this.logger = engineInstance.logger;
    }

    /**
     * 负责加载当前租户所需的所有业务资产。
     * @param {object} jobData - 完整的任务负载。
     * @param {object} state - 当前的流程状态对象，此方法需要填充它。
     * @returns {Promise<void>}
     */
    async loadAssets(jobData, state) {
        throw new Error("方法 'loadAssets()' 必须在子类中被实现。");
    }

    /**
     * 处理配方中的特殊步骤（非标准蓝图调用）。
     * @param {object} step - 当前的步骤对象。
     * @param {object} state - 当前的流程状态对象。
     * @returns {Promise<boolean>} - 如果此步骤已被处理，则返回true；否则返回false，由引擎继续进行标准处理。
     */
    async handleSpecialStep(step, state) {
        throw new Error("方法 'handleSpecialStep()' 必须在子类中被实现。");
    }
}

module.exports = BaseStrategy;