# PRD: Banking Portal (Vite Core)

## 1. Project Overview
A comprehensive digital banking solution allowing users to register, manage multiple account types, and perform financial transactions (deposits/withdrawals) with real-time balance tracking.

## 2. Target Audience
- Individuals looking for a simple, secure way to manage personal finances.
- Banking administrators testing transaction logic.

## 3. Core Features

### Phase 1: Authentication & User Management
- **User Registration**: Secure sign-up with email and password.
- **Login/Logout**: JWT-based session management.
- **Profile View**: Display user details and linked accounts.

### Phase 2: Account Management
- **Account Creation**: Users can create Savings or Current accounts.
- **Account Number Generation**: Automatic generation of unique 10-digit account numbers.
- **Balance Overview**: Real-time display of total and per-account balances.

### Phase 3: Transaction Module
- **Deposit**: Securely add funds to a specific account.
- **Withdrawal**: Remove funds with strict validation (sufficient balance check).
- **Transaction History**: Chronological log of all credits and debits.
- **Transaction Validation**: Prevents negative balances and invalid amounts.

## 4. Technical Stack
- **Frontend**: React 19, Vite, Framer Motion (Animations), Lucide React (Icons), Vanilla CSS.
- **Backend**: Node.js, Express.js.
- **Persistence**: MongoDB with Mongoose ODM.
- **Security**: Bcrypt.js (Password hashing), JWT (Token-based auth).

## 5. UI/UX Requirements
- **Premium Dark Aesthetic**: Glassmorphism and slate/indigo color palette.
- **Responsive Design**: Fully functional on Mobile, Tablet, and Desktop.
- **Micro-interactions**: Success/Error animations for transactions.

## 6. Development Roadmap
1. [ ] Database Schema Definition (Users, Accounts, Transactions).
2. [ ] Backend API Implementation (Auth & Banking Logic).
3. [ ] Frontend Auth Flow (Login/Register).
4. [ ] Dashboard & Account Management UI.
5. [ ] Transaction Sheets (Deposit/Withdrawal).
6. [ ] Final Integration & Edge Case Testing.
