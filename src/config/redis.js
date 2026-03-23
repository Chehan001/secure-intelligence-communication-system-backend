const redis = require('redis');

const client = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379',
    socket: {
        reconnectStrategy: (retries) => {
            if (retries > 2) return false; // Stop retrying after 2 attempts
            return 1000;
        }
    }
});

// Log error only once to prevent console spam
let hasLoggedError = false;
client.on('error', (err) => {
    if (!hasLoggedError) {
        console.warn('[SECURE-INTEL-SHARE] Redis Client Error: ' + err.message);
        hasLoggedError = true;
    }
});

const connectRedis = async () => {
    try {
        await client.connect();
        console.log('[SECURE-INTEL-SHARE] Redis connected successfully');
    } catch (err) {
        console.warn('[SECURE-INTEL-SHARE] Redis is offline. System will function without cache.');
    }
};

module.exports = { client, connectRedis };
