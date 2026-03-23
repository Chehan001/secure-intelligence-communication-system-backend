const userService = require('../users/user.service');
const Activity = require('../users/activity.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { jwtSecret, jwtExpiry } = require('../../config/security');

const login = async (officerId, password, faceEmbedding) => {
    const user = await userService.findByOfficerId(officerId);
    if (!user) throw new Error('Invalid credentials');

    const validPass = await bcrypt.compare(password, user.password_hash);
    if (!validPass) throw new Error('Invalid credentials');

    // Face Verification: Euclidean distance check
    if (!faceEmbedding) throw new Error('Face data required');
    const storedEmbedding = JSON.parse(user.face_embedding);
    const distance = Math.sqrt(
        faceEmbedding.reduce((sum, val, i) => sum + Math.pow(val - storedEmbedding[i], 2), 0)
    );
    if (distance > 0.6) throw new Error('Biometric verification failed');

    const token = jwt.sign(
        { id: user.id, role: user.role, clearance: user.clearance_level },
        jwtSecret,
        { expiresIn: jwtExpiry }
    );

    // Record login activity
    await new Activity({
        officer_id: officerId,
        status: 'active'
    }).save();

    return {
        token,
        role: user.role
    };
};

const register = async (officerId, password, faceEmbedding, role, clearance) => {
    return await userService.createUser(officerId, password, faceEmbedding, role, clearance);
};

module.exports = { login, register };
