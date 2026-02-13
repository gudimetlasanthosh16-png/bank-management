import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Account from './models/Account.js';
import Transaction from './models/Transaction.js';

dotenv.config();

const indianNames = [
    'Aarav', 'Aryan', 'Advait', 'Ananya', 'Aditi', 'Akshay', 'Amit', 'Anjali', 'Arjun', 'Ashwin',
    'Bhavya', 'Bharat', 'Chaitanya', 'Deepak', 'Divya', 'Esha', 'Gaurav', 'Gayatri', 'Harsh', 'Isha',
    'Jai', 'Kanishk', 'Kavya', 'Ketan', 'Kiran', 'Laksh', 'Madhav', 'Meera', 'Nikhil', 'Nisha',
    'Om', 'Parth', 'Pooja', 'Pranav', 'Rohan', 'Riya', 'Sameer', 'Sneha', 'Tushar', 'Uma',
    'Varun', 'Vidhya', 'Yash', 'Zoya', 'Abhishek', 'Bhuvan', 'Chirag', 'Darshan', 'Gitanjali', 'Himanshu'
];

const indianSurnames = [
    'Sharma', 'Verma', 'Gupta', 'Singh', 'Kumar', 'Patel', 'Reddy', 'Nair', 'Iyer', 'Jain',
    'Malhotra', 'Mehta', 'Chopra', 'Yadav', 'Rao', 'Deshmukh', 'Kulkarni', 'Joshi', 'Pandey', 'Mishra'
];

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur'];
const banks = ['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank', 'Bank of Baroda', 'Canara Bank', 'Union Bank', 'IndusInd Bank'];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Account.deleteMany({});
        await Transaction.deleteMany({});
        console.log('Cleared existing data.');

        const users = [];
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        console.log('Generating 100 users and accounts...');
        for (let i = 0; i < 100; i++) {
            const firstName = indianNames[Math.floor(Math.random() * indianNames.length)];
            const lastName = indianSurnames[Math.floor(Math.random() * indianSurnames.length)];
            const fullName = `${firstName} ${lastName}`;
            const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@bank.com`;
            const phone = `+91 ${Math.floor(6000000000 + Math.random() * 4000000000)}`;
            const dob = `${1970 + Math.floor(Math.random() * 35)}-${String(1 + Math.floor(Math.random() * 12)).padStart(2, '0')}-${String(1 + Math.floor(Math.random() * 28)).padStart(2, '0')}`;
            const pin = Math.floor(100000 + Math.random() * 900000).toString();
            const bankName = banks[Math.floor(Math.random() * banks.length)];
            const branch = cities[Math.floor(Math.random() * cities.length)];

            const user = await User.create({
                name: fullName,
                email,
                password: hashedPassword,
                phone,
                dob,
                pin,
                bankName,
                branch,
                manualAccountNumber: (1000000000 + Math.floor(Math.random() * 9000000000)).toString(),
                aadhaarNumber: (100000000000 + Math.floor(Math.random() * 900000000000)).toString(),
                villageName: cities[Math.floor(Math.random() * cities.length)]
            });

            const accountNumber = (1000000000 + Math.floor(Math.random() * 9000000000)).toString();
            const balance = Math.floor(5000 + Math.random() * 500000);
            const account = await Account.create({
                user: user._id,
                accountNumber,
                accountType: i % 2 === 0 ? 'Savings' : 'Current',
                balance
            });

            // Add an initial deposit transaction
            await Transaction.create({
                account: account._id,
                type: 'Deposit',
                amount: balance,
                description: 'Initial Opening Balance'
            });

            // Add 1-2 random recent transactions
            const txCount = 1 + Math.floor(Math.random() * 2);
            for (let j = 0; j < txCount; j++) {
                const isDeposit = Math.random() > 0.5;
                const txAmount = Math.floor(500 + Math.random() * 5000);
                await Transaction.create({
                    account: account._id,
                    type: isDeposit ? 'Deposit' : 'Withdrawal',
                    amount: txAmount,
                    description: isDeposit ? 'UPI Transfer In' : 'ATM Withdrawal'
                });
            }

            if (i % 10 === 0) console.log(`Created ${i} users...`);
        }

        console.log('Successfully seeded 100 users and transactions!');
        process.exit();
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedDatabase();
