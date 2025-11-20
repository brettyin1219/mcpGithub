// 相对路径: Project_Worker/src/orchestration/strategies/DefaultStrategy.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-11-12 16:06:13
// 代码功能简要描述: 默认的租户策略。主要处理基于API V1标准报文的`input_assets`注入，不处理任何文件系统加载或特殊步骤，为简单租户提供了即插即用的能力。

const BaseStrategy = require('./BaseStrategy');

class DefaultStrategy extends BaseStrategy {
    constructor(engineInstance) {
        super(engineInstance);
    }

    async loadAssets(jobData, state) {
        this.logger.log('  - [策略: Default] 执行默认资产加载逻辑...');
        if (jobData.input_assets) {
            this.logger.log('  - [新流程] 正在从V1报文的 "input_assets" 注入运行时资产...');
            for (const assetName in jobData.input_assets) {
                const asset = jobData.input_assets[assetName];
                if (asset.content !== undefined) {
                    state[assetName] = asset.content;
                    this.logger.log(`    - 资产 '${assetName}' 已从API请求体注入。`);
                }
            }
        }
    }

    async handleSpecialStep(step, state) {
        // 默认策略不处理任何特殊步骤
        return false;
    }
}

module.exports = DefaultStrategy;