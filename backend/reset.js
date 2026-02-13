import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Account from './models/Account.js';
import Transaction from './models/Transaction.js';

dotenv.config();

const clearDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB reset...');

        await User.deleteMany({});
        await Account.deleteMany({});
        await Transaction.deleteMany({});

        console.log('Database successfully cleared. All user data and transactions have been removed.');
        process.exit();
    } catch (error) {
        console.error('Reset error:', error);
        process.exit(1);
    }
};

clearDatabase();
