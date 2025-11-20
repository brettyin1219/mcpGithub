// 相对路径: Test_Bench/api_v1_test_client.js
// 版本号: 1.1.0
// 时间戳（北京时间）: 2025-11-02 13:15:00
// 代码功能简要描述: 一个端到端的API V1集成测试客户端。它模拟外部系统（如Haolabao），提交任务到API网关，并启动一个本地服务器来接收和验证任务结果的回调。修复了回调URL在本地测试时无法访问的问题。

require('dotenv').config();
const fs = require('fs').promises;
const path = require('path');
const os = require('os'); // 引入os模块来获取网络信息
const express = require('express');
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

// --- 配置 ---
const { API_GATEWAY_URL, API_GATEWAY_KEY, TEST_CALLBACK_PORT } = process.env;
const ROOT_DIR = path.resolve(__dirname, '..');
const CALLBACK_TIMEOUT = 900000; // 900秒

// --- 日志工具 ---
const log = (message, type = 'INFO') => {
    const colors = { HEADER: '\x1b[35;1m', SUCCESS: '\x1b[32m', FAIL: '\x1b[31m', WARN: '\x1b[33m', INFO: '\x1b[36m' };
    console.log(`${colors[type] || '\x1b[0m'}[${type}]\x1b[0m ${message}`);
};

// --- [核心修正] 动态获取本机局域网IP的辅助函数 ---
function getLocalIpAddress() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            // 跳过ipv6和非本机的地址
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost'; // 如果找不到，则回退到localhost
}


// --- 主函数 ---
async function runTest() {
    log('=====================================================', 'HEADER');
    log('    🚀  API v1.0 端到端集成测试客户端启动 (v1.1.0)  🚀     ', 'HEADER');
    log('=====================================================', 'HEADER');

    let server;
    let jobResult = null;
    let callbackReceived = new Promise(resolve => {
        const app = express();
        app.use(express.json({ limit: '50mb' }));
        app.post('/test-callback', (req, res) => {
            log('✅ [步骤 3/4] 成功接收到回调！', 'SUCCESS');
            jobResult = req.body;
            res.status(200).send('OK');
            resolve(); // 解决Promise，表示回调已收到
        });
        server = app.listen(TEST_CALLBACK_PORT, '0.0.0.0', () => { // 监听在 0.0.0.0 以接受来自任何IP的请求
            const localIp = getLocalIpAddress();
            log(`[步骤 1/4] 模拟Haolabao回调服务器已启动，监听在 http://${localIp}:${TEST_CALLBACK_PORT}/test-callback`, 'INFO');
        });
    });

    try {
        // --- 准备请求体 ---
        const tenantId = 'haola_b2b_poster';
        const recipeName = 'b2b_sales_material_generation';
        const customerProfilePath = path.join(ROOT_DIR, 'Tenants', tenantId, 'inputs', 'customer_profiles', 'A040_马金霞.json');
        
        const customerContent = JSON.parse(await fs.readFile(customerProfilePath, 'utf8'));
        const localIp = getLocalIpAddress();
        const callbackUrl = `http://${localIp}:${TEST_CALLBACK_PORT}/test-callback`;

        const jobId = `test-client-job-${uuidv4()}`;
        const jobPayload = {
            job_id: jobId,
            requester: { system: 'api_v1_test_client', user_id: 'cto' },
            target_recipe: { tenant_id: tenantId, recipe_name: recipeName },
            input_assets: {
                customer: { type: 'inline', format: 'json', content: customerContent },
            },
            callback_options: {
                // [核心修正] 使用动态获取的局域网IP地址作为回调URL
                url: callbackUrl,
            }
        };

        log(`[步骤 2/4] 准备向 ${API_GATEWAY_URL}/v1/jobs 提交任务 (Job ID: ${jobId})`, 'INFO');
        log(`  - 回调地址设置为: ${callbackUrl}`, 'INFO');

        // --- 提交任务 ---
        const response = await axios.post(`${API_GATEWAY_URL}/v1/jobs`, jobPayload, {
            headers: { 'Authorization': `Bearer ${API_GATEWAY_KEY}` }
        });

        if (response.status !== 202 || response.data.job_id !== jobId) {
            throw new Error(`API网关返回异常: Status=${response.status}, Body=${JSON.stringify(response.data)}`);
        }
        log(`  - 任务提交成功，API网关已受理。正在等待回调... (超时: ${CALLBACK_TIMEOUT / 1000}s)`, 'INFO');

        // --- 等待回调 ---
        await Promise.race([
            callbackReceived,
            new Promise((_, reject) => setTimeout(() => reject(new Error('回调超时')), CALLBACK_TIMEOUT))
        ]);

        log('[步骤 4/4] 验证回调结果...', 'SUCCESS');
        if (jobResult && jobResult.job_id === jobId && jobResult.status === 'completed' && jobResult.result) {
            log('  - ✅ job_id 匹配成功', 'SUCCESS');
            log('  - ✅ status 为 "completed"', 'SUCCESS');
            log('  - ✅ result 对象存在', 'SUCCESS');
            log('--- 最终生成的核心产出 (strategy_output 摘要) ---', 'INFO');
            console.log(JSON.stringify(jobResult.result.strategy_output, null, 2));
            log('\n🎉 测试成功！整个API V1工作流已完全打通！ 🎉', 'SUCCESS');
        } else {
            throw new Error('回调结果验证失败！');
        }

    } catch (error) {
        log(`❌ 测试执行失败: ${error.message}`, 'FAIL');
        console.error(error.response ? error.response.data : error.stack);
        process.exitCode = 1;
    } finally {
        if (server) {
            server.close(() => log('[完成] 回调服务器已关闭。', 'INFO'));
        }
    }
}

runTest();