const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
    file_id: {
        type: String,
        unique: true,
        required: true
    },
    owner_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    file_name: {
        type: String,
        required: true
    },
    object_name: {
        type: String,
        required: true
    },
    encrypted_key: {
        type: String, // Base64 or string
        required: true
    },
    size: {
        type: Number,
        required: true
    },
    created_at: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('File', fileSchema);
