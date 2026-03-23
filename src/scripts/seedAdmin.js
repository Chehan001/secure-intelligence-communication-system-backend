const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../modules/users/user.model');
require('dotenv').config();

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/secuer_portal';

const seedSuperAdmin = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log('Connected to MongoDB for seeding...');

        const existingAdmin = await User.findOne({ officer_id: 'SUPER-ADMIN' });
        if (existingAdmin) {
            console.log('Super Admin already exists.');
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash('Admin@123', 10);
        // Using a consistent mock face embedding vector (128d)
        const mockFaceEmbedding = Array(128).fill(0).map((_, i) => Math.sin(i * 0.5) * 0.5 + 0.5);

        const superAdmin = new User({
            officer_id: 'SUPER-ADMIN',
            password_hash: hashedPassword,
            role: 'admin',
            face_embedding: JSON.stringify(mockFaceEmbedding),
            clearance_level: 5
        });

        await superAdmin.save();
        console.log('--------------------------------------------------');
        console.log('SUPER ADMIN CREATED SUCCESSFULLY');
        console.log('Officer ID: SUPER-ADMIN');
        console.log('Password:   Admin@123');
        console.log('Face:       Default system biometric signature applied.');
        console.log('--------------------------------------------------');
        
        process.exit(0);
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

seedSuperAdmin();
