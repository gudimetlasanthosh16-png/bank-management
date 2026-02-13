import React from 'react';

export default function CreateAccount() {
    return (
        <div className="card max-w-lg mx-auto">
            <h2 className="page-title" style={{ textAlign: 'left' }}>Open New Account</h2>
            <p className="page-subtitle" style={{ textAlign: 'left', marginBottom: '40px' }}>
                Select your account type and get started.
            </p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                    <label className="form-label">Account Type</label>
                    <select className="form-input">
                        <option>Savings Account</option>
                        <option>Current Account</option>
                        <option>Fixed Deposit</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Initial Deposit ($)</label>
                    <input type="number" className="form-input" placeholder="0.00" />
                </div>

                <div className="form-group">
                    <label className="form-label">Currency</label>
                    <input type="text" className="form-input" value="USD" disabled />
                </div>

                <button type="submit" className="btn">Create Account</button>
            </form>
        </div>
    );
}
