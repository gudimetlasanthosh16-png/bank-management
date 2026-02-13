import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Todo from './models/Todo.js';
import User from './models/User.js';
import Account from './models/Account.js';
import Transaction from './models/Transaction.js';

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the Backend API (MongoDB Edition)',
        status: 'Running',
        server: 'Express',
        developer: 'Santhosh'
    });
});

// Todo Routes
app.get('/api/todos', async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/todos', async (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required' });

    try {
        const newTodo = await Todo.create({ text });
        res.status(201).json(newTodo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.patch('/api/todos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const todo = await Todo.findByIdAndUpdate(id, req.body, { new: true });
        res.json(todo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/todos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await Todo.findByIdAndDelete(id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Auth Routes
app.post('/api/users/register', async (req, res) => {
    try {
        const { name, email, password, phone, dob, pin, bankName, branch, accountNumber, aadhaarNumber, villageName } = req.body;

        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ error: 'User already exists' });

        user = await User.create({
            name, email, password, phone, dob, pin, bankName, branch,
            manualAccountNumber: accountNumber,
            aadhaarNumber,
            villageName
        });

        await Account.create({
            user: user._id,
            accountNumber: accountNumber || Math.floor(1000000000 + Math.random() * 9000000000).toString(),
            accountType: 'Savings',
            balance: 0
        });

        res.status(201).json({ id: user._id, name: user.name, email: user.email });
    } catch (err) {
        console.error('Registration error:', err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/users/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        res.json({ id: user._id, name: user.name, email: user.email });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Banking Routes
app.post('/api/accounts', async (req, res) => {
    try {
        const { userId, accountType, initialDeposit } = req.body;
        const accountNumber = Math.floor(1000000000 + Math.random() * 9000000000).toString();
        const account = await Account.create({
            user: userId,
            accountNumber,
            accountType,
            balance: Number(initialDeposit) || 0
        });

        if (Number(initialDeposit) > 0) {
            await Transaction.create({
                account: account._id,
                type: 'Deposit',
                amount: Number(initialDeposit),
                description: 'Initial Deposit'
            });
        }

        res.status(201).json(account);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/transactions', async (req, res) => {
    try {
        const { accountId, type, amount, description } = req.body;

        if (!accountId) {
            return res.status(400).json({ error: 'Please select an account first.' });
        }

        // Check if accountId is a valid MongoDB ObjectId
        if (!accountId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid account ID selected.' });
        }

        const account = await Account.findById(accountId);
        if (!account) return res.status(404).json({ error: 'Account not found in database.' });

        if (type === 'Withdrawal' && account.balance < amount) {
            return res.status(400).json({ error: 'Insufficient funds' });
        }

        const transaction = await Transaction.create({
            account: accountId,
            type,
            amount,
            description
        });

        account.balance = type === 'Deposit' ? account.balance + amount : account.balance - amount;
        await account.save();

        res.status(201).json(transaction);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/accounts', async (req, res) => {
    try {
        const accounts = await Account.find();
        res.json(accounts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/transactions', async (req, res) => {
    try {
        const transactions = await Transaction.find().populate('account').sort({ createdAt: -1 });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/admin/users', async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/stats', async (req, res) => {
    try {
        const accounts = await Account.find();
        const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);
        const transactions = await Transaction.find();

        const deposits = transactions
            .filter(t => t.type === 'Deposit')
            .reduce((acc, curr) => acc + curr.amount, 0);

        const withdrawals = transactions
            .filter(t => t.type === 'Withdrawal')
            .reduce((acc, curr) => acc + curr.amount, 0);

        res.json({
            totalBalance,
            deposits,
            withdrawals,
            accountCount: accounts.length
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Server-Side Admin Page (for demo)
app.get('/admin', async (req, res) => {
    try {
        const users = await User.find();
        const transactions = await Transaction.find().populate('account');

        let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Server Admin Audit</title>
            <style>
                body { font-family: sans-serif; background: #0f172a; color: #f8fafc; padding: 40px; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 40px; background: #1e293b; border-radius: 8px; overflow: hidden; }
                th, td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #334155; }
                th { background: #334155; color: #38bdf8; text-transform: uppercase; font-size: 11px; }
                h1, h2 { color: #38bdf8; }
                .chip { padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; }
                .deposit { background: #064e3b; color: #34d399; }
                .withdraw { background: #7f1d1d; color: #f87171; }
            </style>
        </head>
        <body>
            <h1>🏦 Banking System Server Audit (₹ INR)</h1>
            
            <h2>Users Registry</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>A/C No</th>
                        <th>Aadhaar</th>
                        <th>Village</th>
                        <th>Bank / Branch</th>
                        <th>PIN</th>
                    </tr>
                </thead>
                <tbody>
                    ${users.map(u => `
                        <tr>
                            <td><b>${u.name}</b><br><small>${u.email}</small></td>
                            <td><code>${u.manualAccountNumber || 'N/A'}</code></td>
                            <td>${u.aadhaarNumber || 'N/A'}</td>
                            <td>${u.villageName || 'N/A'}</td>
                            <td>${u.bankName || 'SBI'} (${u.branch || 'Main'})</td>
                            <td><code>${u.pin}</code></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <h2>Global Transaction Log</h2>
            <table>
                <thead>
                    <tr>
                        <th>Account</th>
                        <th>Type</th>
                        <th>Amount</th>
                        <th>Description</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    ${transactions.map(t => `
                        <tr>
                            <td>${t.account?.accountNumber || 'N/A'}</td>
                            <td><span class="chip ${t.type.toLowerCase()}">${t.type}</span></td>
                            <td><b>₹${t.amount}</b></td>
                            <td>${t.description}</td>
                            <td>${new Date(t.createdAt).toLocaleString()}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </body>
        </html>
        `;
        res.send(html);
    } catch (err) {
        res.status(500).send("Error loading admin audit: " + err.message);
    }
});

// Health Check Route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString(), database: 'MongoDB' });
});

app.listen(PORT, () => {
    console.log(`\x1b[36m%s\x1b[0m`, `-----------------------------------------`);
    console.log(`\x1b[32m%s\x1b[0m`, `🚀 Server is running on: http://localhost:${PORT}`);
    console.log(`\x1b[35m%s\x1b[0m`, `📡 Endpoints: / and /api/health`);
    console.log(`\x1b[36m%s\x1b[0m`, `-----------------------------------------`);
});
