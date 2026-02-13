import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Wallet } from 'lucide-react';

const Login = ({ onToggle }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold font-heading">Welcome Back</h2>
            <p className="text-gray-400">Access your secure banking dashboard</p>
        </div>

        <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input type="email" placeholder="santhosh@bank.com" className="input-field pl-12" />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Password</label>
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input type="password" placeholder="••••••••" className="input-field pl-12" />
                </div>
            </div>
        </div>

        <button className="btn-primary w-full py-4 text-lg">
            Sign In <ArrowRight size={20} />
        </button>

        <p className="text-center text-gray-400 text-sm">
            Don't have an account?{' '}
            <button onClick={onToggle} className="text-indigo-400 font-semibold hover:underline">
                Create Account
            </button>
        </p>
    </motion.div>
);

const Register = ({ onToggle }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="space-y-6"
    >
        <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold font-heading">Join Banking Portal</h2>
            <p className="text-gray-400">Start your journey to financial freedom</p>
        </div>

        <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Full Name</label>
                <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input type="text" placeholder="Santhosh Kumar" className="input-field pl-12" />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input type="email" placeholder="santhosh@bank.com" className="input-field pl-12" />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Password</label>
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input type="password" placeholder="Min. 8 characters" className="input-field pl-12" />
                </div>
            </div>
        </div>

        <button className="btn-primary w-full py-4 text-lg">
            Create Account <ArrowRight size={20} />
        </button>

        <p className="text-center text-gray-400 text-sm">
            Already have an account?{' '}
            <button onClick={onToggle} className="text-indigo-400 font-semibold hover:underline">
                Sign In
            </button>
        </p>
    </motion.div>
);

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative">
            <div className="glow-bg" />
            <div className="grid-bg" />

            <motion.div
                layout
                className="glass w-full max-w-md p-8 md:p-12 relative overflow-hidden"
            >
                <div className="flex justify-center mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-xl shadow-indigo-500/20">
                        <Wallet size={32} />
                    </div>
                </div>

                {isLogin ? (
                    <Login onToggle={() => setIsLogin(false)} />
                ) : (
                    <Register onToggle={() => setIsLogin(true)} />
                )}
            </motion.div>
        </div>
    );
}
