// 相对路径: Project_Worker/src/config/queue.config.js
// 版本号: 1.0.0
// 时间戳（北京时间）: 2025-10-27 19:00:00
// 代码功能简要描述: BullMQ 队列的连接配置。

const { Queue } = require('bullmq');
const IORedis = require('ioredis');

const connection = new IORedis(process.env.REDIS_URL || 'redis://127.0.0.1:6379', {
    maxRetriesPerRequest: null
});

const createQueue = (queueName) => new Queue(queueName, { connection });

module.exports = {
    connection,
    createQueue,
};