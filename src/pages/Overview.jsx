import React, { useState, useEffect } from 'react';
import {
    Plus,
    ShieldCheck,
    CreditCard,
    TrendingUp,
    ExternalLink,
    Loader2,
    ArrowUpRight,
    ArrowDownLeft,
    ChevronRight,
    History
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const TransactionPill = ({ title, date, amount, type, status }) => (
    <div className="transaction-pill animate-fade">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="icon-square" style={{
                background: type === 'Deposit' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                color: type === 'Deposit' ? 'var(--p-emerald)' : 'var(--p-rose)'
            }}>
                {type === 'Deposit' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
            </div>
            <div>
                <p style={{ fontWeight: 700, fontSize: '15px' }}>{title || (type + ' Money')}</p>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
            </div>
        </div>
        <div style={{ textAlign: 'right' }}>
            <p style={{
                fontWeight: 800,
                fontSize: '16px',
                fontFamily: 'var(--font-mono)',
                color: type === 'Deposit' ? 'var(--p-emerald)' : 'var(--text-primary)'
            }}>
                {type === 'Deposit' ? '+' : '-'} ₹{amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px', marginTop: '4px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--p-emerald)' }} />
                <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Completed</span>
            </div>
        </div>
    </div>
);

export default function Overview() {
    const { user } = useAuth();
    const [stats, setStats] = useState({ totalBalance: 0, deposits: 0, withdrawals: 0, accountCount: 0 });
    const [transactions, setTransactions] = useState([]);
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, transRes, accRes] = await Promise.all([
                    fetch('http://localhost:5000/api/stats'),
                    fetch('http://localhost:5000/api/transactions'),
                    fetch('http://localhost:5000/api/accounts')
                ]);
                const statsData = await statsRes.json();
                const transData = await transRes.json();
                const accData = await accRes.json();

                if (statsRes.status === 404 || accRes.status === 404) {
                    throw new Error('Session expired. Please log in again.');
                }

                setStats(statsData);
                setTransactions(Array.isArray(transData) ? transData : []);
                setAccounts(Array.isArray(accData) ? accData : []);
            } catch (err) {
                console.error('Data fetch error:', err);
                if (err.message.includes('Session')) {
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                }
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
                <Loader2 className="text-indigo-500 animate-spin" size={48} />
                <p style={{ marginTop: '20px', fontWeight: 600, color: 'var(--text-secondary)' }}>Decrypting secure portal...</p>
            </div>
        );
    }

    return (
        <div className="animate-fade" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '40px' }}>
            <div className="space-y-8">
                {/* Main Bank Card */}
                <div className="glass-card balance-card" style={{ padding: '40px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '60px' }}>
                        <div>
                            <p className="card-title" style={{ color: 'var(--p-indigo)' }}>TOTAL AVAILABLE ASSETS</p>
                            <h2 className="heading-xl" style={{ fontSize: '48px' }}>
                                ₹{stats.totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </h2>
                        </div>
                        <div className="icon-square" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                            <TrendingUp className="text-indigo-400" />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '40px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px 24px', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                            <p className="card-title" style={{ fontSize: '10px', marginBottom: '4px' }}>ACTIVE ACCOUNTS</p>
                            <p style={{ fontSize: '18px', fontWeight: 800 }}>{stats.accountCount} Portfolios</p>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px 24px', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                            <p className="card-title" style={{ fontSize: '10px', marginBottom: '4px' }}>MONTHLY VOLUME</p>
                            <p style={{ fontSize: '18px', fontWeight: 800 }}>+12.4%</p>
                        </div>
                    </div>
                </div>

                {/* Transactions Table */}
                <div className="glass-card" style={{ padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3 className="heading-lg" style={{ fontSize: '20px' }}>Recent Activity</h3>
                        <button style={{ color: 'var(--p-indigo)', padding: '8px 16px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.1)', border: 'none', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>
                            View Analytics
                        </button>
                    </div>

                    <div>
                        {transactions.length > 0 ? (
                            transactions.map((t) => (
                                <TransactionPill
                                    key={t._id}
                                    title={t.description}
                                    date={t.createdAt}
                                    amount={t.amount}
                                    type={t.type}
                                />
                            ))
                        ) : (
                            <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                                <History size={48} style={{ margin: '0 auto 16px', opacity: 0.1 }} />
                                <p>No transactions detected in your history.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <aside className="space-y-8">
                {/* Security Widget */}
                <div className="glass-card" style={{ background: 'var(--primary-gradient)', padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                        <ShieldCheck className="text-white" />
                        <span style={{ fontWeight: 800 }}>PORTAL SECURITY</span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', marginBottom: '20px' }}>
                        Your assets are protected by end-to-end encryption and 2FA.
                    </p>
                    <button style={{ width: '100%', background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: 700, cursor: 'pointer' }}>
                        Settings
                    </button>
                </div>

                {/* Account Cards */}
                <div className="glass-card">
                    <h3 className="card-title">MANAGED PORTFOLIOS</h3>
                    <div className="space-y-4 mt-6">
                        {accounts.map(acc => (
                            <div key={acc._id} style={{
                                padding: '20px',
                                borderRadius: '20px',
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid var(--border-light)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                cursor: 'pointer'
                            }}>
                                <div className="icon-square" style={{ background: 'var(--bg-app)', border: '1px solid var(--border-light)' }}>
                                    <CreditCard className="text-indigo-400" size={20} />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ fontSize: '13px', fontWeight: 700 }}>{acc.accountType} Account</p>
                                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>#{acc.accountNumber}</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ fontWeight: 800 }}>₹{acc.balance.toLocaleString()}</p>
                                    <ChevronRight size={14} className="text-slate-600" style={{ marginLeft: 'auto' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <button style={{ width: '100%', padding: '16px', marginTop: '24px', border: '1px dashed var(--border-light)', background: 'transparent', color: 'var(--text-secondary)', borderRadius: '16px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                        <Plus size={18} /> Add New Wallet
                    </button>
                </div>
            </aside>
        </div>
    );
}
