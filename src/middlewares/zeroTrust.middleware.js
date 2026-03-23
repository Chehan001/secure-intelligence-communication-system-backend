const logger = require('../utils/logger.util');

module.exports = (req, res, next) => {
    // Zero Trust: Validate everything. 
    // In a real scenario, check device fingerprint, verify IP against allowlist, check time of access.

    const context = {
        ip: req.ip,
        user: req.user ? req.user.id : 'anonymous',
        path: req.path,
        method: req.method,
        timestamp: new Date().toISOString()
    };

    logger.info('Zero Trust Check', context);

    // Example logic: Block non-local IPs for high security (optional)
    // if (req.ip !== '::1' && req.ip !== '127.0.0.1') return res.status(403).send('Untrusted Source');

    next();
};
