# 🏦 Bankly — Professional Bank Account Management System

A premium, modern, full-featured banking dashboard built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.
Beautiful dark professional UI with complete CRUD operations across all banking features.

![Bankly Banner](https://img.shields.io/badge/Bankly-Premium%20Banking-1E40AF?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

---

## ✨ Features

### 🏠 **Account Management (Full CRUD)**
- Create new bank accounts with initial deposit
- Update name and email via prompt
- Delete accounts with confirmation
- Automatic account number generation
- View full account details

### 💰 **Deposit & Withdraw**
- Smooth deposit/withdraw forms with validation
- Real-time balance updates
- Insufficient funds protection
- Transaction history logging

### 💳 **Cards Management**
- Issue new premium cards (Visa Platinum, Mastercard Black, Amex Gold)
- Auto-generated card numbers with masking
- Card balance tracking
- Delete cards anytime

### 💸 **Loan System**
- Apply for Personal, Home, or Car loans
- Interest rate calculation (7.5% APR)
- Track active loans
- Close loans when paid off

### 📋 **IRS / Tax Center**
- Tax summary view
- Income & taxes paid calculation

### 🔄 **EFT — Electronic Funds Transfer**
- Send funds to any recipient
- Full transfer history
- Automatic balance deduction
- Delete EFT records

### 📈 **Shares & Investments**
- Buy shares (AAPL, TSLA, etc.) with live price calculation
- Sell shares to receive proceeds back
- Portfolio tracking with quantity & price

### 🌍 **Money Exchange — 6 Currencies**
| Currency | Code | Rate to USD |
|----------|------|-------------|
| US Dollar | USD | 1.00 |
| Euro | EUR | 0.92 |
| British Pound | GBP | 0.78 |
| Japanese Yen | JPY | 153.40 |
| Indian Rupee | INR | 83.70 |
| **Pakistan Rupee** 🇵🇰 | **PKR** | **278.50** |

### 🔑 **Change Password**
- Secure password update flow
- Confirmation validation

### 👤 **Your Profile (Auto-Populated)**
- Best-in-class profile form
- Fields: Full Name, Email, Phone, Address
- **Auto Fill from Account** button — instantly populates from selected account
- Save changes back to your account

### ⬅ **Logout**
- Clean logout with confirmation

---

## 💵 Total Amount Display

The top navigation bar shows the **TOTAL AMOUNT** across all accounts in real time:
```
┌────────────────┐
│  TOTAL AMOUNT  │
│   $125,650.00  │
└────────────────┘
```
Updates instantly when you deposit, withdraw, transfer, or trade shares.

---

## 🎨 Design

### Dark Professional Color Palette
| Element | Color | Hex |
|---------|-------|-----|
| Background | Deep Navy | `#0F172A` |
| Top Bar | Darkest Navy | `#020617` |
| Cards / Sidebar | Dark Slate | `#1E293B` |
| Borders | Slate | `#334155` |
| Primary Text | White | `#F8FAFC` |
| Secondary Text | Light Gray | `#CBD5E1` |
| Accent | Bright Blue | `#3B82F6` |

### Professional UI Elements
- ✅ Clean **SVG icons** (no colorful emojis)
- ✅ **Dark black** Bankly logo with white badge
- ✅ Professional **sidebar** with section separators
- ✅ Beautiful **rounded cards** with subtle borders
- ✅ **Smooth transitions** on all interactive elements
- ✅ Custom dark-themed **scrollbars**
- ✅ **Toast notifications** for all actions
- ✅ Fully **responsive** layout

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to the directory
cd bankly

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

### Open in Browser
```
http://localhost:5173
```

---

## 📂 Project Structure

```
bankly/
├── src/
│   ├── App.tsx           # Main application component (all features)
│   ├── main.tsx          # Entry point
│   └── index.css         # Tailwind styles + custom CSS
├── public/
│   └── images/           # Static assets
├── index.html            # HTML entry
├── package.json
└── README.md
```

---

## 💾 Data Persistence

All data is automatically saved to `localStorage`:
- Accounts
- Cards
- Loans
- Shares
- EFT records
- Money exchanges
- Profile data

Your data persists across browser refreshes.

---

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite 7** | Build tool |
| **Tailwind CSS 4** | Styling |
| **localStorage API** | Data persistence |

---

## 🔐 Validation Rules

| Field | Rule |
|-------|------|
| Account Name | Min 3 characters |
| Email | Valid email format |
| Initial Deposit | Min $100 |
| Loan Amount | Min $1,000 |
| Withdrawal | Cannot exceed balance |
| EFT Amount | Cannot exceed balance |
| Share Purchase | Cannot exceed balance |

---

## ⚡ Key Highlights

🌟 **Full CRUD across 9 banking sections**
🌟 **Real-time TOTAL AMOUNT display**
🌟 **Auto-populated Profile from account data**
🌟 **6 currencies including Pakistan Rupee (PKR)**
🌟 **Beautiful dark professional UI**
🌟 **Clean SVG icons (no emojis)**
🌟 **Persistent data with localStorage**
🌟 **Production-ready & fully functional**

---

## 📜 License

MIT License — Free to use and modify.

---

## 👨‍💻 Author

**Bankly Banking System**
A premium banking dashboard for modern users.

---

## 🌟 Show Your Support

If you like this project, please give it a ⭐ on GitHub!

```
✨ Built with ❤️ using React + TypeScript + Tailwind CSS ✨
```
