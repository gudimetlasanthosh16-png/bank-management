import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CreditCard,
    ArrowUpRight,
    ArrowDownLeft,
    History,
    Plus,
    Wallet,
    MoreVertical,
    TrendingUp,
    ShieldCheck,
    LogOut
} from 'lucide-react';

const StatCard = ({ title, amount, icon: Icon, color }) => (
    <div className="glass p-6 space-y-4">
        <div className="flex justify-between items-center">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                <Icon size={24} />
            </div>
            <button className="text-gray-500 hover:text-white transition-colors">
                <MoreVertical size={20} />
            </button>
        </div>
        <div>
            <p className="text-gray-400 text-sm">{title}</p>
            <h3 className="text-3xl font-bold font-heading">{amount}</h3>
        </div>
    </div>
);

const TransactionItem = ({ type, amount, date, status }) => (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
        <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${type === 'Deposit' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                }`}>
                {type === 'Deposit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
            </div>
            <div>
                <h4 className="font-semibold">{type} Money</h4>
                <p className="text-xs text-gray-500">{date}</p>
            </div>
        </div>
        <div className="text-right">
            <p className={`font-bold ${type === 'Deposit' ? 'text-green-500' : 'text-red-500'}`}>
                {type === 'Deposit' ? '+' : '-'} ${amount}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{status}</p>
        </div>
    </div>
);

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('Overview');

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white flex">
            {/* Sidebar */}
            <aside className="w-20 md:w-64 border-r border-white/5 p-6 flex flex-col gap-8">
                <div className="flex items-center gap-3 px-2">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center">
                        <Wallet size={24} />
                    </div>
                    <span className="hidden md:block font-heading font-extrabold text-xl">Banking Portal</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {[
                        { name: 'Dashboard', icon: CreditCard },
                        { name: 'Transactions', icon: History },
                        { name: 'Security', icon: ShieldCheck },
                    ].map((item) => (
                        <button
                            key={item.name}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${activeTab === item.name ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'text-gray-500 hover:bg-white/5'
                                }`}
                        >
                            <item.icon size={22} />
                            <span className="hidden md:block font-medium">{item.name}</span>
                        </button>
                    ))}
                </nav>

                <button className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-500 hover:bg-red-500/10 hover:text-red-500 transition-all">
                    <LogOut size={22} />
                    <span className="hidden md:block font-medium">Logout</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10 overflow-y-auto">
                <div className="max-w-6xl mx-auto space-y-10">

                    {/* Header */}
                    <div className="flex flex-col md:row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-3xl font-extrabold font-heading">Hi, Santhosh!</h1>
                            <p className="text-gray-500">Welcome back to your financial control center.</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="btn-primary">
                                <Plus size={20} /> Create Account
                            </button>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Total Balance"
                            amount="$12,450.00"
                            icon={Wallet}
                            color="bg-indigo-500/10 text-indigo-400"
                        />
                        <StatCard
                            title="Total Deposits"
                            amount="$8,200.00"
                            icon={TrendingUp}
                            color="bg-green-500/10 text-green-500"
                        />
                        <StatCard
                            title="Total Withdrawals"
                            amount="$3,150.00"
                            icon={ArrowUpRight}
                            color="bg-red-500/10 text-red-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* Quick Actions & Accounts */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="glass p-8 space-y-6">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-bold font-heading">Active Accounts</h3>
                                    <button className="text-indigo-400 text-sm font-semibold hover:underline">View All</button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { type: 'Savings', number: '•••• 4582', balance: '$8,450' },
                                        { type: 'Business', number: '•••• 1290', balance: '$4,000' }
                                    ].map((acc) => (
                                        <div key={acc.number} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/20 transition-all cursor-pointer group">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                                    <CreditCard size={20} />
                                                </div>
                                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{acc.type}</span>
                                            </div>
                                            <p className="text-2xl font-bold mb-1">{acc.balance}</p>
                                            <p className="text-gray-500 text-sm">{acc.number}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Transaction Modal Simulation Section */}
                            <div className="glass p-8 space-y-6">
                                <h3 className="text-xl font-bold font-heading">Quick Transactions</h3>
                                <div className="flex flex-wrap gap-4">
                                    <button className="flex-1 glass py-4 px-6 flex items-center justify-center gap-3 hover:bg-white/5 transition-all">
                                        <ArrowDownLeft className="text-green-500" />
                                        <span className="font-bold">Deposit</span>
                                    </button>
                                    <button className="flex-1 glass py-4 px-6 flex items-center justify-center gap-3 hover:bg-white/5 transition-all">
                                        <ArrowUpRight className="text-red-500" />
                                        <span className="font-bold">Withdraw</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Recent Transactions */}
                        <div className="glass p-8 space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold font-heading">Recent</h3>
                                <History className="text-gray-500" size={20} />
                            </div>
                            <div className="space-y-3">
                                <TransactionItem type="Deposit" amount="1,200" date="2 hours ago" status="Completed" />
                                <TransactionItem type="Withdrawal" amount="450" date="Yesterday" status="Completed" />
                                <TransactionItem type="Deposit" amount="3,000" date="3 days ago" status="Completed" />
                                <TransactionItem type="Withdrawal" amount="120" date="5 days ago" status="Completed" />
                            </div>
                            <button className="w-full py-3 text-sm text-gray-400 hover:text-white transition-colors">
                                Show full statement
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
