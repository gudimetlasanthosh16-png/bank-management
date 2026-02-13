import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    BarChart3,
    ArrowUpRight,
    ArrowDownLeft,
    PlusCircle,
    LogOut,
    Wallet,
    Settings,
    Bell,
    Search
} from 'lucide-react';

export default function Layout() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="dashboard-layout">
            <div className="app-glow" />
            <div className="grid-overlay" />

            {/* Modern Fixed Sidebar */}
            <aside className="sidebar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px', padding: '0 8px' }}>
                    <div className="auth-logo-box" style={{ width: '40px', height: '40px', margin: 0, borderRadius: '12px' }}>
                        <Wallet size={20} className="text-white" />
                    </div>
                    <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 }}>Banking Portal</span>
                </div>

                <nav style={{ flex: 1 }}>
                    <p style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', padding: '0 16px', marginBottom: '16px' }}>MAIN MENU</p>
                    <NavLink to="/dashboard" end className="nav-pill">
                        <BarChart3 size={20} /> Overview
                    </NavLink>
                    <NavLink to="/dashboard/create" className="nav-pill">
                        <PlusCircle size={20} /> Open Account
                    </NavLink>
                    <NavLink to="/dashboard/deposit" className="nav-pill">
                        <ArrowDownLeft size={20} /> Deposit
                    </NavLink>
                    <NavLink to="/dashboard/withdraw" className="nav-pill">
                        <ArrowUpRight size={20} /> Withdraw
                    </NavLink>

                    <p style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', padding: '0 16px', margin: '32px 0 16px' }}>PREFERENCES</p>
                    <NavLink to="/dashboard/settings" className="nav-pill">
                        <Settings size={20} /> Settings
                    </NavLink>
                </nav>

                <div style={{ paddingTop: '24px', borderTop: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px', marginBottom: '24px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--bg-input)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', border: '1px solid var(--border-light)' }}>
                            {user?.name?.[0]}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: '14px', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
                            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Premium Member</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="nav-pill"
                        style={{ width: '100%', cursor: 'pointer', background: 'transparent', border: 'none', color: 'var(--p-rose)' }}
                    >
                        <LogOut size={20} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content with Top Nav */}
            <main className="main-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search style={{ position: 'absolute', left: '16px', top: '12px', color: 'var(--text-muted)' }} size={16} />
                        <input
                            type="text"
                            placeholder="Search transactions..."
                            className="fancy-input"
                            style={{ padding: '10px 10px 10px 44px', fontSize: '13px', borderRadius: '8px' }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <button style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--bg-card)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                            <Bell size={18} />
                        </button>
                        <div style={{ height: '24px', width: '1px', background: 'var(--border-light)' }} />
                        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                </div>

                <Outlet />
            </main>
        </div>
    );
}
