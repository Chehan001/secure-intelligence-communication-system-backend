const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    officer_id: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password_hash: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'officer', 'analyst'],
        default: 'officer'
    },
    face_embedding: {
        type: String, // Stored as JSON string or array
        default: null
    },
    clearance_level: {
        type: Number,
        default: 1
    },
    created_at: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('User', userSchema);
