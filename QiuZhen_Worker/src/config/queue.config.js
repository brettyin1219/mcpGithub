// BullMQ 队列配置
const { Queue } = require('bullmq');
const IORedis = require('ioredis');

const QUEUE_NAME = 'qiu-zhen-tasks';
const connection = new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null });

const createQueue = () => new Queue(QUEUE_NAME, { connection });

module.exports = { QUEUE_NAME, connection, createQueue };