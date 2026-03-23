const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    officer_id: {
        type: String,
        required: true,
        ref: 'User'
    },
    login_time: {
        type: Date,
        default: Date.now
    },
    logout_time: {
        type: Date,
        default: null
    },
    duration: {
        type: Number, // In minutes
        default: 0
    },
    status: {
        type: String,
        enum: ['active', 'closed'],
        default: 'active'
    }
});

module.exports = mongoose.model('Activity', activitySchema);
