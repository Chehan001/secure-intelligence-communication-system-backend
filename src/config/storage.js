const Minio = require('minio');

const minioClient = new Minio.Client({
    endPoint: process.env.MINIO_ENDPOINT || 'localhost',
    port: parseInt(process.env.MINIO_PORT) || 9000,
    useSSL: process.env.MINIO_USE_SSL === 'true',
    accessKey: process.env.MINIO_ACCESS_KEY,
    secretKey: process.env.MINIO_SECRET_KEY
});

const BUCKET_NAME = process.env.MINIO_BUCKET || 'secure-share';

const initStorage = async () => {
    try {
        const exists = await minioClient.bucketExists(BUCKET_NAME);
        if (!exists) {
            await minioClient.makeBucket(BUCKET_NAME, 'us-east-1');
            console.log(`[SECURE-INTEL-SHARE] Bucket ${BUCKET_NAME} created.`);
        }
        console.log('[SECURE-INTEL-SHARE] Storage (Minio) configured successfully.');
    } catch (err) {
        console.warn(`[SECURE-INTEL-SHARE] Storage initialization failed: ${err.message}`);
        console.warn('Continuing without object storage. (Optional)');
    }
};

module.exports = { minioClient, BUCKET_NAME, initStorage };
