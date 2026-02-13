import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowDownLeft, Wallet, Info, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function Deposit() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [accounts, setAccounts] = useState([]);
    const [formData, setFormData] = useState({ accountId: '', amount: '', description: 'Balance Refill' });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', msg: '' });

    useEffect(() => {
        fetch('http://localhost:5000/api/accounts')
            .then(res => res.json())
            .then(data => {
                setAccounts(data);
                if (data.length > 0) setFormData(prev => ({ ...prev, accountId: data[0]._id }));
            });
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', msg: '' });

        try {
            const res = await fetch('http://localhost:5000/api/transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, type: 'Deposit', amount: Number(formData.amount) }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);

            setStatus({ type: 'success', msg: 'Funds successfully securely deposited into your portal.' });
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (err) {
            setStatus({ type: 'error', msg: err.message });
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade" style={{ display: 'flex', justifyContent: 'center', paddingTop: '40px' }}>
            <div className="glass-card" style={{ maxWidth: '480px', width: '100%' }}>
                <div className="animate-slide-up" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                    <div className="icon-square animate-pulse-soft" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--p-emerald)' }}>
                        <ArrowDownLeft size={24} />
                    </div>
                    <div>
                        <h2 className="heading-lg" style={{ fontSize: '24px' }}>Deposit Funds</h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Add liquidity to your managed portfolios.</p>
                    </div>
                </div>

                {status.msg && (
                    <div style={{
                        padding: '16px',
                        background: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                        color: status.type === 'success' ? 'var(--p-emerald)' : 'var(--p-rose)',
                        borderRadius: '16px',
                        marginBottom: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '14px',
                        fontWeight: 600,
                        border: `1px solid ${status.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)'}`
                    }}>
                        {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                        {status.msg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="input-group" style={{ animationDelay: '0.1s' }}>
                        <label className="label-text">Select Destination Wallet</label>
                        <div style={{ position: 'relative' }}>
                            <Wallet style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                            <select
                                className="fancy-input"
                                style={{ paddingLeft: '48px', appearance: 'none', cursor: 'pointer' }}
                                value={formData.accountId}
                                onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
                                required
                            >
                                <option value="" disabled>{accounts.length > 0 ? 'Choose Account' : 'No accounts found'}</option>
                                {accounts.map(acc => (
                                    <option key={acc._id} value={acc._id}>
                                        {acc.accountType} Account ({acc.accountNumber})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Info size={12} /> Transfers are instantaneous
                        </p>
                    </div>

                    <div className="input-group" style={{ animationDelay: '0.2s' }}>
                        <label className="label-text">Deposit Amount (₹ INR)</label>
                        <input
                            type="number"
                            className="fancy-input"
                            placeholder="₹ 0.00"
                            required
                            min="1"
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        />
                    </div>

                    <div className="input-group" style={{ animationDelay: '0.3s' }}>
                        <label className="label-text">Reference/Description</label>
                        <input
                            type="text"
                            className="fancy-input"
                            placeholder="e.g. Monthly Savings"
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="btn-gradient" disabled={loading || accounts.length === 0}>
                        {loading ? <Loader2 className="animate-spin mx-auto" size={20} /> : accounts.length === 0 ? 'Create an Account First' : 'Confirm Secure Deposit'}
                    </button>
                </form>
            </div>
        </div>
    );
}
