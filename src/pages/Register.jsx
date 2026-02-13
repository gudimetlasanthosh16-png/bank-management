import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Mail, Lock, User, Phone, Calendar, ArrowRight, Wallet, Sparkles, MapPin, CreditCard, Fingerprint } from 'lucide-react';

export default function Register() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        dob: '',
        password: '',
        pin: '',
        bankName: '',
        branch: '',
        accountNumber: '',
        aadhaarNumber: '',
        villageName: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('http://localhost:5000/api/users/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.fullName,
                    email: formData.email,
                    password: formData.password,
                    phone: formData.phone,
                    dob: formData.dob,
                    pin: formData.pin,
                    bankName: formData.bankName,
                    branch: formData.branch,
                    accountNumber: formData.accountNumber,
                    aadhaarNumber: formData.aadhaarNumber,
                    villageName: formData.villageName
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Registration failed');

            login(data);
            navigate('/dashboard');
        } catch (err) {
            console.error('Fetch error:', err);
            setError(err.message === 'Failed to fetch'
                ? 'Cannot connect to server. Please ensure backend is running.'
                : err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="app-glow" />
            <div className="grid-overlay" />

            <div className="auth-card animate-fade" style={{ maxWidth: '600px', padding: '40px' }}>
                <div className="auth-logo-box">
                    <ShieldCheck className="text-white" size={32} />
                </div>

                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h1 className="heading-lg">Banking Portal Registration</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                        Provide your 10 identity details to create your secure account.
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: 'rgba(244, 63, 94, 0.1)',
                        color: 'var(--p-rose)',
                        padding: '12px',
                        borderRadius: '12px',
                        fontSize: '13px',
                        marginBottom: '24px',
                        textAlign: 'center',
                        border: '1px solid rgba(244, 63, 94, 0.2)'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div className="input-group">
                            <span className="label-text">1. Full Name</span>
                            <div style={{ position: 'relative' }}>
                                <User style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="Santhosh"
                                    required
                                    style={{ paddingLeft: '48px' }}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <span className="label-text">2. Email Address</span>
                            <div style={{ position: 'relative' }}>
                                <Mail style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="email"
                                    className="fancy-input"
                                    placeholder="santhosh@bank.com"
                                    required
                                    style={{ paddingLeft: '48px' }}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div className="input-group">
                            <span className="label-text">3. Mobile Number</span>
                            <div style={{ position: 'relative' }}>
                                <Phone style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="+91..."
                                    required
                                    style={{ paddingLeft: '48px' }}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <span className="label-text">4. Date of Birth</span>
                            <div style={{ position: 'relative' }}>
                                <Calendar style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="date"
                                    className="fancy-input"
                                    required
                                    style={{ paddingLeft: '48px' }}
                                    onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div className="input-group">
                            <span className="label-text">5. Account Number</span>
                            <div style={{ position: 'relative' }}>
                                <CreditCard style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="1234567890"
                                    required
                                    style={{ paddingLeft: '48px' }}
                                    onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <span className="label-text">6. Aadhaar Number</span>
                            <div style={{ position: 'relative' }}>
                                <Fingerprint style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="0000 0000 0000"
                                    required
                                    maxLength="14"
                                    style={{ paddingLeft: '48px' }}
                                    onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                        <div className="input-group">
                            <span className="label-text">7. Village</span>
                            <div style={{ position: 'relative' }}>
                                <MapPin style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="Village"
                                    required
                                    style={{ paddingLeft: '40px' }}
                                    onChange={(e) => setFormData({ ...formData, villageName: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <span className="label-text">8. Bank</span>
                            <div style={{ position: 'relative' }}>
                                <Wallet style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="SBI/HDFC"
                                    required
                                    style={{ paddingLeft: '40px' }}
                                    onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <span className="label-text">9. Branch</span>
                            <div style={{ position: 'relative' }}>
                                <Sparkles style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="Branch"
                                    required
                                    style={{ paddingLeft: '40px' }}
                                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="input-group">
                        <span className="label-text">10. Security PIN (6 Digits)</span>
                        <div style={{ position: 'relative' }}>
                            <Lock style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                            <input
                                type="password"
                                className="fancy-input"
                                placeholder="••••••"
                                required
                                maxLength="6"
                                style={{ paddingLeft: '48px' }}
                                onChange={(e) => setFormData({ ...formData, pin: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <span className="label-text">Login Password</span>
                        <div style={{ position: 'relative' }}>
                            <ShieldCheck style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                            <input
                                type="password"
                                className="fancy-input"
                                placeholder="••••••••"
                                required
                                style={{ paddingLeft: '48px' }}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-gradient" disabled={loading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}>
                        {loading ? 'Initializing Portal...' : 'Create Secure Account'} <ArrowRight size={18} />
                    </button>
                </form>

                <div style={{ marginTop: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px' }}>
                    Already have an account? {' '}
                    <Link to="/login" className="text-gradient" style={{ fontWeight: 700, textDecoration: 'none' }}>Sign In</Link>
                </div>
            </div>
        </div>
    );
}
