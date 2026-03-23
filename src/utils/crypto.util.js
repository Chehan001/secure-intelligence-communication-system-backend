const crypto = require('crypto');
const algorithm = 'aes-256-ctr';
const secretKey = process.env.ENCRYPTION_KEY || 'vOVH6sdmpNWjRRIqCc7rdxs01lwHzfr3'; // 32 chars
const iv = crypto.randomBytes(16);

const encrypt = (buffer) => {
    const cipher = crypto.createCipheriv(algorithm, secretKey, iv);
    const result = Buffer.concat([iv, cipher.update(buffer), cipher.final()]);
    return result;
};

const decrypt = (buffer) => {
    const iv = buffer.slice(0, 16);
    const content = buffer.slice(16);
    const decipher = crypto.createDecipheriv(algorithm, secretKey, iv);
    const result = Buffer.concat([decipher.update(content), decipher.final()]);
    return result;
};

module.exports = { encrypt, decrypt };
