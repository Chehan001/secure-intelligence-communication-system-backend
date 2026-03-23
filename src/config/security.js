module.exports = {
    jwtSecret: process.env.JWT_SECRET || 'super_secret_jwt_key_CHANGE_THIS',
    jwtExpiry: '15m', // Short-lived tokens for Zero Trust
    encryptionKey: process.env.ENCRYPTION_KEY // For server-side encryption if needed
};
