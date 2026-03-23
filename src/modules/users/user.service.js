const User = require('./user.model');
const bcrypt = require('bcryptjs');

const findByOfficerId = async (officerId) => {
    return await User.findOne({ officer_id: officerId });
};

const createUser = async (officerId, password, faceEmbedding, role = 'officer', clearance = 1) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
        officer_id: officerId,
        password_hash: hashedPassword,
        face_embedding: JSON.stringify(faceEmbedding),
        role,
        clearance_level: clearance
    });
    return await user.save();
};

module.exports = { findByOfficerId, createUser };
