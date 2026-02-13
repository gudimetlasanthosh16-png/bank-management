import React, { useState, useEffect } from 'react';
import { Users, CreditCard, History, Search, ShieldCheck, ArrowDownLeft, ArrowUpRight, Wallet, MapPin, Fingerprint, Home } from 'lucide-react';

export default function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const [usersRes, transRes] = await Promise.all([
                    fetch('http://localhost:5000/api/admin/users'),
                    fetch('http://localhost:5000/api/transactions')
                ]);
                const usersData = await usersRes.json();
                const transData = await transRes.json();
                setUsers(usersData);
                setTransactions(transData);
            } catch (err) {
                console.error('Admin fetch error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (u.villageName && u.villageName.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (loading) return (
        <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-main)', color: 'white' }}>
            <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid var(--p-indigo)', borderTopColor: 'transparent', borderRadius: '50%' }} />
        </div>
    );

    return (
        <div className="animate-fade" style={{ padding: '40px', maxWidth: '1600px', margin: '0 auto', minHeight: '100vh', background: 'var(--bg-main)', color: 'white' }}>
            <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="heading-lg" style={{ fontSize: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <ShieldCheck size={36} className="text-gradient" /> Administrative Control Panel
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Global Banking Oversight & Security Audit</p>
                </div>
                <div style={{ position: 'relative', width: '350px' }}>
                    <Search style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={20} />
                    <input
                        type="text"
                        placeholder="Search users, emails, or villages..."
                        className="fancy-input"
                        style={{ paddingLeft: '52px' }}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
                {/* Users Section */}
                <section className="glass-card animate-slide-up" style={{ padding: '24px', animationDelay: '0.1s' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                        <Users size={24} className="text-sky-400" />
                        <h2 className="heading-md">Registered Users ({users.length})</h2>
                    </div>
                    <div className="table-container" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-muted)', fontSize: '12px' }}>
                                    <th style={{ padding: '16px' }}>USER IDENTITY</th>
                                    <th style={{ padding: '16px' }}>ACCOUNT & AADHAAR</th>
                                    <th style={{ padding: '16px' }}>BANKING NODES</th>
                                    <th style={{ padding: '16px' }}>LOCATION</th>
                                    <th style={{ padding: '16px' }}>SECURITY</th>
                                    <th style={{ padding: '16px' }}>JOINED</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map(user => (
                                    <tr key={user._id} style={{ borderBottom: '1px solid var(--border-light)', fontSize: '13px' }}>
                                        <td style={{ padding: '16px' }}>
                                            <div style={{ fontWeight: 700, fontSize: '15px' }}>{user.name}</div>
                                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.email}</div>
                                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.phone}</div>
                                        </td>
                                        <td style={{ padding: '16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <CreditCard size={14} className="text-indigo-400" />
                                                <span style={{ fontWeight: 600 }}>{user.manualAccountNumber || 'N/A'}</span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                                                <Fingerprint size={14} className="text-amber-400" />
                                                <span style={{ fontSize: '12px' }}>{user.aadhaarNumber || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Wallet size={14} className="text-sky-400" />
                                                <span style={{ fontWeight: 600 }}>{user.bankName || 'SBI'}</span>
                                            </div>
                                            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Branch: {user.branch || 'Main'}</div>
                                        </td>
                                        <td style={{ padding: '16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Home size={14} className="text-emerald-400" />
                                                <span>{user.villageName || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '16px' }}>
                                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Secure PIN</div>
                                            <code style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', display: 'inline-block', marginTop: '4px' }}>{user.pin}</code>
                                        </td>
                                        <td style={{ padding: '16px', color: 'var(--text-muted)' }}>{new Date(user.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Transactions Section */}
                <section className="glass-card animate-slide-up" style={{ padding: '24px', animationDelay: '0.2s' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                        <History size={24} className="text-emerald-400" />
                        <h2 className="heading-md">Global Transaction Audit Log</h2>
                    </div>
                    <div className="table-container" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-light)', color: 'var(--text-muted)', fontSize: '13px' }}>
                                    <th style={{ padding: '16px' }}>ACCOUNT NUMBER</th>
                                    <th style={{ padding: '16px' }}>FLOW</th>
                                    <th style={{ padding: '16px' }}>AMOUNT (INR)</th>
                                    <th style={{ padding: '16px' }}>DESCRIPTION</th>
                                    <th style={{ padding: '16px' }}>TIMESTAMP</th>
                                    <th style={{ padding: '16px' }}>STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map(tx => (
                                    <tr key={tx._id} style={{ borderBottom: '1px solid var(--border-light)', fontSize: '14px' }}>
                                        <td style={{ padding: '16px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <CreditCard size={14} className="text-muted" />
                                                <span style={{ fontWeight: 600 }}>{tx.account?.accountNumber || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: '16px' }}>
                                            <span style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                color: tx.type === 'Deposit' ? 'var(--p-emerald)' : 'var(--p-rose)',
                                                fontWeight: 800,
                                                fontSize: '11px',
                                                textTransform: 'uppercase'
                                            }}>
                                                {tx.type === 'Deposit' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                                                {tx.type}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px', fontWeight: 700 }}>
                                            {tx.type === 'Deposit' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                                        </td>
                                        <td style={{ padding: '16px', color: 'var(--text-secondary)' }}>{tx.description}</td>
                                        <td style={{ padding: '16px', color: 'var(--text-muted)' }}>{new Date(tx.createdAt).toLocaleString()}</td>
                                        <td style={{ padding: '16px' }}>
                                            <span style={{ padding: '4px 8px', borderRadius: '100px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--p-emerald)', fontSize: '10px', fontWeight: 800 }}>SUCCESS</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    );
}
