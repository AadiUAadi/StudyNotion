const mongoose = require('mongoose');
require('dotenv').config();

exports.connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/studynotion';

        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 3000,
        });

        console.log('Database connected successfully');
    } catch (error) {
        console.log('Database connection failed, continuing without DB for local dev');
        console.log(error.message);
    }
};

