import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Mail, Lock, Phone, Calendar, Fingerprint, ArrowRight, Wallet, MapPin, CreditCard } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        phone: '',
        dob: '',
        verifyPin: '',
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
            const res = await fetch('http://localhost:5000/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    phone: formData.phone,
                    dob: formData.dob,
                    pin: formData.verifyPin,
                    bankName: formData.bankName,
                    branch: formData.branch,
                    accountNumber: formData.accountNumber,
                    aadhaarNumber: formData.aadhaarNumber,
                    villageName: formData.villageName
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Login failed');

            login(data);
            navigate('/dashboard');
        } catch (err) {
            console.error('Login error:', err);
            setError(err.message === 'Failed to fetch'
                ? 'Backend offline. Run the server on port 5000.'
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
                    <Fingerprint className="text-white" size={32} />
                </div>

                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h1 className="heading-lg">Portal Access</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '8px' }}>
                        Verify your identity details to enter.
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
                            <span className="label-text">1. Email Address</span>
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

                        <div className="input-group">
                            <span className="label-text">2. Password</span>
                            <div style={{ position: 'relative' }}>
                                <Lock style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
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
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div className="input-group">
                            <span className="label-text">3. Mobile</span>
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
                                    placeholder="A/C No"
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
                                    placeholder="Aadhaar"
                                    required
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
                                <MapPin style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} size={16} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="Village"
                                    required
                                    style={{ paddingLeft: '36px' }}
                                    onChange={(e) => setFormData({ ...formData, villageName: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <span className="label-text">8. Bank</span>
                            <div style={{ position: 'relative' }}>
                                <Wallet style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} size={16} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="Bank"
                                    required
                                    style={{ paddingLeft: '36px' }}
                                    onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <span className="label-text">9. Branch</span>
                            <div style={{ position: 'relative' }}>
                                <ShieldCheck style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} size={16} />
                                <input
                                    type="text"
                                    className="fancy-input"
                                    placeholder="Branch"
                                    required
                                    style={{ paddingLeft: '36px' }}
                                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="input-group">
                        <span className="label-text">10. Account Verification PIN</span>
                        <div style={{ position: 'relative' }}>
                            <ShieldCheck style={{ position: 'absolute', left: '16px', top: '14px', color: 'var(--text-muted)' }} size={18} />
                            <input
                                type="password"
                                className="fancy-input"
                                placeholder="6-Digit PIN"
                                required
                                maxLength="6"
                                style={{ paddingLeft: '48px' }}
                                onChange={(e) => setFormData({ ...formData, verifyPin: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-gradient" disabled={loading} style={{ marginTop: '12px' }}>
                        {loading ? 'Verifying Identity...' : 'Access My Portal'} <ArrowRight size={18} />
                    </button>
                </form>

                <div style={{ marginTop: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px' }}>
                    Don't have an account? {' '}
                    <Link to="/register" className="text-gradient" style={{ fontWeight: 700, textDecoration: 'none' }}>Create One Now</Link>
                </div>
            </div>
        </div>
    );
}
