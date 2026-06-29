import React, { useState, useEffect } from 'react';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  date: string;
  description: string;
}

interface Account {
  id: string;
  name: string;
  email: string;
  phone: string;
  accountNumber: string;
  balance: number;
  photo?: string;       // Account photo (base64 data URL)
  createdAt: string;
  transactions: Transaction[];
}

interface Card {
  id: string;
  number: string;
  type: string;
  expiry: string;
  balance: number;
}

interface Loan {
  id: string;
  amount: number;
  type: string;
  interest: number;
  dueDate: string;
  status: string;
}

interface Share {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  price: number;
}

interface EFT {
  id: string;
  to: string;
  amount: number;
  date: string;
}

interface Exchange {
  id: string;
  from: string;
  to: string;
  amount: number;
  result: number;
  date: string;
}

interface Profile {
  name: string;
  email: string;
  phone: string;
  address: string;
}

const App: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);
  const [sidebarTab, setSidebarTab] = useState<string>('account');

  const [createForm, setCreateForm] = useState({ name: '', email: '', phone: '', initialDeposit: '', photo: '' });
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // CRUD
  const [cards, setCards] = useState<Card[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [shares, setShares] = useState<Share[]>([]);
  const [efts, setEfts] = useState<EFT[]>([]);
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [profile, setProfile] = useState<Profile>({ name: '', email: '', phone: '', address: '' });

  const [loanForm, setLoanForm] = useState({ amount: '', type: 'Personal', interest: '7.5' });
  const [eftForm, setEftForm] = useState({ to: '', amount: '' });
  const [shareForm, setShareForm] = useState({ symbol: 'AAPL', quantity: '5' });
  const [exchangeForm, setExchangeForm] = useState({ from: 'USD', to: 'EUR', amount: '1000' });
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });

  // (No theme toggle - using fixed professional palette)
  
  // Mobile sidebar toggle
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Search functionality
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // ==================== DARK PROFESSIONAL COLOR PALETTE - ALL WORDS PERFECTLY VISIBLE ====================
  const colors = {
    bg: '#0F172A',           // Deep navy main background (OLD)
    bgSecondary: '#1E293B',  // Secondary darker background
    card: '#1E293B',         // Dark card background
    cardBorder: '#334155',   // Visible border
    text: '#F8FAFC',         // Bright white text
    textSecondary: '#CBD5E1', // Light gray text
    sidebar: '#1E293B',      // Dark sidebar (OLD)
    sidebarBorder: '#334155', // Sidebar border
    topbar: '#000000',       // Navigation BLACK (kept as requested)
    accent: '#3B82F6',       // Bright blue accent
    inputBg: '#0F172A',      // Dark input bg
    inputBorder: '#334155',  // Input border
    hover: '#334155',        // Hover state
  };

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem('banklyPro');
    if (saved) {
      const data = JSON.parse(saved);
      setAccounts(data.accounts || []);
      setCards(data.cards || []);
      setLoans(data.loans || []);
      setShares(data.shares || []);
      setEfts(data.efts || []);
      setExchanges(data.exchanges || []);
      setProfile(data.profile || { name: '', email: '', phone: '', address: '' });
      if (data.accounts?.length > 0) setSelectedAccountId(data.accounts[0].id);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('banklyPro', JSON.stringify({
      accounts, cards, loans, shares, efts, exchanges, profile
    }));
  }, [accounts, cards, loans, shares, efts, exchanges, profile]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 2200);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => setToast({ message, type });

  const selectedAccount = accounts.find(a => a.id === selectedAccountId);
  // getShortName removed (no longer used)
  const generateAccountNumber = () => Array.from({ length: 4 }, () => Math.floor(1000 + Math.random() * 9000)).join('-');
  const formatCurrency = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  // ==================== PERFECT BANKLY LOGO WITH DOT ====================
  const SmallLogo = () => (
    <div className="flex items-center gap-2.5">
      <div className="relative w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
        {/* Top-left red dot */}
        <span className="absolute top-[-3px] left-[-3px] w-[10px] h-[10px] bg-red-500 rounded-full border-2 border-black"></span>
        <span className="text-[#0F172A] text-[15px] font-extrabold tracking-tighter">B</span>
      </div>
      <span className="font-bold text-xl tracking-[-0.8px] text-white">Bankly</span>
    </div>
  );

  // ==================== CLEAN SVG ICONS ====================
  const SidebarIcon = ({ name, active }: { name: string; active: boolean }) => {
    const iconColor = active ? '#FFFFFF' : colors.textSecondary;
    const props = {
      width: 18,
      height: 18,
      fill: 'none',
      stroke: iconColor,
      strokeWidth: 2,
      strokeLinecap: 'round' as const,
      strokeLinejoin: 'round' as const,
    };

    switch (name) {
      case 'account':
        return <svg viewBox="0 0 24 24" {...props}><path d="M3 12L12 3l9 9"/><path d="M5 10v10h14V10"/></svg>;
      case 'cards':
        return <svg viewBox="0 0 24 24" {...props}><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>;
      case 'loan':
        return <svg viewBox="0 0 24 24" {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 10c0-1.1.9-2 2-2h2a2 2 0 010 4h-2a2 2 0 000 4h3"/></svg>;
      case 'irs':
        return <svg viewBox="0 0 24 24" {...props}><rect x="5" y="3" width="14" height="18" rx="2"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></svg>;
      case 'eft':
        return <svg viewBox="0 0 24 24" {...props}><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>;
      case 'shares':
        return <svg viewBox="0 0 24 24" {...props}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>;
      case 'exchange':
        return <svg viewBox="0 0 24 24" {...props}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15 15 0 014 10 15 15 0 01-4 10 15 15 0 01-4-10 15 15 0 014-10z"/></svg>;
      case 'password':
        return <svg viewBox="0 0 24 24" {...props}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
      case 'profile':
        return <svg viewBox="0 0 24 24" {...props}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
      case 'logout':
        return <svg viewBox="0 0 24 24" {...props}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
      default:
        return null;
    }
  };

  // ==================== SIDEBAR ITEM ====================
  const SidebarItem = ({ iconName, label, tab }: { iconName: string; label: string; tab: string }) => {
    const active = sidebarTab === tab;
    return (
      <div
        onClick={() => setSidebarTab(tab)}
        className="flex items-center gap-3 px-4 py-[10px] mx-1 rounded-xl cursor-pointer text-sm font-medium transition-all"
        style={{
          background: active ? colors.accent : 'transparent',
          color: active ? '#FFFFFF' : colors.textSecondary
        }}
        onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = colors.hover; }}
        onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = 'transparent'; }}
      >
        <span className="w-5 flex items-center justify-center"><SidebarIcon name={iconName} active={active} /></span>
        <span>{label}</span>
      </div>
    );
  };

  // ==================== CRUD ====================
  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!createForm.name.trim() || !createForm.email.trim() || !createForm.phone.trim() || !createForm.initialDeposit) {
      showToast('Please fill all fields', 'error'); return;
    }
    const dep = parseFloat(createForm.initialDeposit);
    if (dep < 100) { showToast('Minimum $100', 'error'); return; }

    const newAcc: Account = {
      id: 'acc_' + Date.now().toString(36),
      name: createForm.name.trim(),
      email: createForm.email.trim().toLowerCase(),
      phone: createForm.phone.trim(),
      accountNumber: generateAccountNumber(),
      balance: dep,
      photo: createForm.photo,
      createdAt: new Date().toISOString(),
      transactions: [{ id: 'tx_' + Date.now(), type: 'deposit', amount: dep, date: new Date().toISOString(), description: 'Opening deposit' }]
    };

    setAccounts([...accounts, newAcc]);
    setSelectedAccountId(newAcc.id);
    setProfile({ name: newAcc.name, email: newAcc.email, phone: newAcc.phone, address: 'New York, USA' });
    setCreateForm({ name: '', email: '', phone: '', initialDeposit: '', photo: '' });
    setSidebarTab('account');
    showToast('Account created');
  };

  // Photo upload handler
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Photo must be less than 2MB', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      setCreateForm({ ...createForm, photo: event.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  // Account avatar component (uses photo if available, else initial)
  const AccountAvatar = ({ account, size = 36 }: { account: Account; size?: number }) => {
    if (account.photo) {
      return (
        <img 
          src={account.photo} 
          alt={account.name}
          className="rounded-full object-cover"
          style={{ width: size, height: size }}
        />
      );
    }
    return (
      <div 
        className="rounded-full flex items-center justify-center text-white font-bold"
        style={{ width: size, height: size, background: colors.accent, fontSize: size * 0.4 }}
      >
        {account.name.charAt(0).toUpperCase()}
      </div>
    );
  };

  const updateAccount = (id: string) => {
    const acc = accounts.find(a => a.id === id);
    if (!acc) return;
    const newName = prompt('New name:', acc.name);
    const newEmail = prompt('New email:', acc.email);
    if (newName && newEmail) {
      setAccounts(accounts.map(a => a.id === id ? { ...a, name: newName, email: newEmail } : a));
      showToast('Account updated');
    }
  };

  const deleteAccount = (id: string) => {
    if (!confirm('Delete this account?')) return;
    const remaining = accounts.filter(a => a.id !== id);
    setAccounts(remaining);
    setSelectedAccountId(remaining[0]?.id || null);
    showToast('Account deleted');
  };

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAccount) return;
    const amt = parseFloat(depositAmount);
    if (!amt || amt <= 0) return showToast('Enter valid amount', 'error');

    await new Promise(r => setTimeout(r, 220));
    const tx: Transaction = { id: 'tx_' + Date.now(), type: 'deposit', amount: amt, date: new Date().toISOString(), description: 'Deposit' };
    setAccounts(accounts.map(acc => acc.id === selectedAccount.id ? { ...acc, balance: acc.balance + amt, transactions: [tx, ...acc.transactions] } : acc));
    setDepositAmount('');
    showToast('Deposit successful');
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAccount) return;
    const amt = parseFloat(withdrawAmount);
    if (!amt || amt <= 0) return showToast('Enter valid amount', 'error');
    if (amt > selectedAccount.balance) return showToast('Insufficient funds', 'error');

    await new Promise(r => setTimeout(r, 220));
    const tx: Transaction = { id: 'tx_' + Date.now(), type: 'withdrawal', amount: amt, date: new Date().toISOString(), description: 'Withdrawal' };
    setAccounts(accounts.map(acc => acc.id === selectedAccount.id ? { ...acc, balance: acc.balance - amt, transactions: [tx, ...acc.transactions] } : acc));
    setWithdrawAmount('');
    showToast('Withdrawal successful');
  };

  const createCard = () => {
    if (!selectedAccount) { showToast('Please create or select an account first', 'error'); return; }
    const newCard: Card = {
      id: 'c' + Date.now(),
      number: `**** **** **** ${Math.floor(1000 + Math.random() * 9000)}`,
      type: ['Visa Platinum', 'Mastercard Black', 'Amex Gold'][Math.floor(Math.random() * 3)],
      expiry: `${String(Math.floor(Math.random() * 5) + 25).padStart(2, '0')}/${26 + Math.floor(Math.random() * 3)}`,
      balance: selectedAccount.balance   // Use the selected account's balance
    };
    setCards([...cards, newCard]);
    showToast('Card created with your account balance');
  };
  const deleteCard = (id: string) => { setCards(cards.filter(c => c.id !== id)); showToast('Card deleted'); };

  const createLoan = () => {
    const amount = parseFloat(loanForm.amount);
    if (!amount || amount < 1000) { showToast('Minimum $1,000', 'error'); return; }
    const newLoan: Loan = {
      id: 'l' + Date.now(), amount, type: loanForm.type,
      interest: parseFloat(loanForm.interest),
      dueDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'Active'
    };
    setLoans([...loans, newLoan]);
    showToast('Loan created');
    setLoanForm({ amount: '', type: 'Personal', interest: '7.5' });
  };
  const deleteLoan = (id: string) => { setLoans(loans.filter(l => l.id !== id)); showToast('Loan closed'); };

  const createEFT = () => {
    if (!eftForm.to || !eftForm.amount || !selectedAccount) return showToast('Fill all fields', 'error');
    const amt = parseFloat(eftForm.amount);
    if (amt > selectedAccount.balance) return showToast('Insufficient funds', 'error');

    const newEft: EFT = { id: 'eft' + Date.now(), to: eftForm.to, amount: amt, date: new Date().toISOString() };
    setEfts([newEft, ...efts]);

    const tx: Transaction = { id: 'tx_' + Date.now(), type: 'withdrawal', amount: amt, date: new Date().toISOString(), description: `EFT to ${eftForm.to}` };
    setAccounts(accounts.map(acc => acc.id === selectedAccount.id ? { ...acc, balance: acc.balance - amt, transactions: [tx, ...acc.transactions] } : acc));
    setEftForm({ to: '', amount: '' });
    showToast('EFT sent');
  };
  const deleteEFT = (id: string) => { setEfts(efts.filter(e => e.id !== id)); showToast('EFT deleted'); };

  const createShare = () => {
    const qty = parseInt(shareForm.quantity);
    if (!qty || qty < 1 || !selectedAccount) return showToast('Enter valid quantity', 'error');
    
    // Default share prices
    const defaultPrices: { [key: string]: number } = {
      AAPL: 228.5, TSLA: 342.8, MSFT: 425.6, GOOGL: 178.2, 
      AMZN: 215.4, META: 590.3, NVDA: 142.7
    };
    
    const price = shares.find(s => s.symbol === shareForm.symbol)?.price || defaultPrices[shareForm.symbol] || 225;
    const cost = price * qty;
    if (cost > selectedAccount.balance) return showToast('Insufficient funds', 'error');

    const existing = shares.findIndex(s => s.symbol === shareForm.symbol);
    if (existing !== -1) {
      const updated = [...shares];
      updated[existing].quantity += qty;
      setShares(updated);
    } else {
      setShares([...shares, { id: 's' + Date.now(), symbol: shareForm.symbol, name: shareForm.symbol, quantity: qty, price }]);
    }

    const tx: Transaction = { id: 'tx_' + Date.now(), type: 'withdrawal', amount: cost, date: new Date().toISOString(), description: `Bought ${qty} ${shareForm.symbol}` };
    setAccounts(accounts.map(acc => acc.id === selectedAccount.id ? { ...acc, balance: acc.balance - cost, transactions: [tx, ...acc.transactions] } : acc));
    showToast('Shares purchased');
  };

  const sellShare = (id: string) => {
    const share = shares.find(s => s.id === id);
    if (!share || !selectedAccount) return;
    const proceeds = share.price * share.quantity;
    const tx: Transaction = { id: 'tx_' + Date.now(), type: 'deposit', amount: proceeds, date: new Date().toISOString(), description: `Sold ${share.symbol}` };
    setAccounts(accounts.map(acc => acc.id === selectedAccount.id ? { ...acc, balance: acc.balance + proceeds, transactions: [tx, ...acc.transactions] } : acc));
    setShares(shares.filter(s => s.id !== id));
    showToast('Shares sold');
  };

  const exchangeRates: any = { USD: 1, EUR: 0.92, GBP: 0.78, JPY: 153.4, INR: 83.7, PKR: 278.5 };

  const doExchange = () => {
    const amt = parseFloat(exchangeForm.amount);
    if (!amt || !selectedAccount) return showToast('Enter amount', 'error');
    const result = amt * (exchangeRates[exchangeForm.to] / exchangeRates[exchangeForm.from]);

    const newEx: Exchange = {
      id: 'ex' + Date.now(), from: exchangeForm.from, to: exchangeForm.to,
      amount: amt, result: parseFloat(result.toFixed(2)), date: new Date().toISOString()
    };
    setExchanges([newEx, ...exchanges]);
    showToast(`Converted to ${result.toFixed(2)} ${exchangeForm.to}`);
  };
  const deleteExchange = (id: string) => { setExchanges(exchanges.filter(e => e.id !== id)); showToast('Exchange deleted'); };

  const updatePassword = () => {
    if (!passwordForm.current || !passwordForm.new || passwordForm.new !== passwordForm.confirm) {
      showToast('Please fill correctly', 'error'); return;
    }
    showToast('Password updated');
    setPasswordForm({ current: '', new: '', confirm: '' });
  };

  const saveProfile = () => {
    if (!selectedAccount) return;
    setAccounts(accounts.map(acc => acc.id === selectedAccount.id ? { ...acc, name: profile.name, email: profile.email } : acc));
    showToast('Profile saved');
  };

  const autoFillProfile = () => {
    if (!selectedAccount) return;
    setProfile({
      name: selectedAccount.name,
      email: selectedAccount.email,
      phone: '+1 (555) 123-4567',
      address: 'New York, USA'
    });
    showToast('Auto-filled');
  };

  const handleLogout = () => {
    setSelectedAccountId(null);
    setSidebarTab('account');
    showToast('Logged out');
  };

  // Shared styles
  const cardStyle = { background: colors.card, border: `1px solid ${colors.cardBorder}`, color: colors.text };
  const inputStyle = { background: colors.inputBg, border: `1px solid ${colors.inputBorder}`, color: colors.text };

  const renderContent = () => {
    switch (sidebarTab) {
      case 'allaccounts':
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold">All Accounts</h2>
                <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>{accounts.length} account{accounts.length !== 1 ? 's' : ''} stored</p>
              </div>
              <button 
                onClick={() => setSidebarTab('account')}
                className="px-4 py-2 text-sm rounded-lg font-semibold text-white"
                style={{ background: colors.accent }}
              >
                + CREATE NEW
              </button>
            </div>

            {accounts.length === 0 ? (
              <div className="rounded-2xl p-12 text-center" style={cardStyle}>
                <div className="text-6xl mb-3 opacity-30">📋</div>
                <div className="text-lg font-semibold mb-2">No Accounts Yet</div>
                <div className="text-sm mb-6" style={{ color: colors.textSecondary }}>Create your first account to get started</div>
                <button 
                  onClick={() => setSidebarTab('account')}
                  className="px-6 py-3 text-sm rounded-xl font-semibold text-white"
                  style={{ background: colors.accent }}
                >
                  CREATE ACCOUNT
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {accounts.map(acc => {
                  const isActive = acc.id === selectedAccountId;
                  return (
                    <div
                      key={acc.id}
                      className="rounded-xl p-5 transition-all"
                      style={{ 
                        background: isActive ? colors.accent + '20' : 'rgba(255,255,255,0.02)',
                        border: `1px solid ${isActive ? colors.accent : colors.cardBorder}`
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <AccountAvatar account={acc} size={44} />
                        <div className="flex-1 min-w-0">
                          <div className="text-base font-semibold truncate">{acc.name}</div>
                          <div className="text-xs truncate" style={{ color: colors.textSecondary }}>{acc.email}</div>
                        </div>
                        {isActive && (
                          <span className="text-[9px] px-2 py-0.5 rounded-full text-white font-bold" style={{ background: colors.accent }}>ACTIVE</span>
                        )}
                      </div>
                      <div className="font-mono text-[11px] mb-3" style={{ color: colors.textSecondary }}>
                        {acc.accountNumber}
                      </div>
                      <div className="mb-4">
                        <div className="text-[10px] uppercase tracking-widest" style={{ color: colors.textSecondary }}>Balance</div>
                        <div className="text-2xl font-bold tabular-nums">{formatCurrency(acc.balance)}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setSelectedAccountId(acc.id); setSidebarTab('account'); }}
                          className="flex-1 px-3 py-2 text-xs rounded-lg font-semibold text-white"
                          style={{ background: colors.accent }}
                        >
                          OPEN
                        </button>
                        <button
                          onClick={() => updateAccount(acc.id)}
                          className="px-3 py-2 text-xs rounded-lg font-medium"
                          style={{ background: colors.hover, color: colors.text }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteAccount(acc.id)}
                          className="px-3 py-2 text-xs rounded-lg font-medium bg-red-100 text-red-600 hover:bg-red-200"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );

      case 'cards':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-5">Cards</h2>
            
            {/* Total Balance Summary */}
            {selectedAccount && (
              <div className="rounded-2xl p-5 mb-5" style={cardStyle}>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-xs uppercase tracking-widest" style={{ color: colors.textSecondary }}>Account Balance (Available for Cards)</div>
                    <div className="text-3xl font-bold tabular-nums mt-1">{formatCurrency(selectedAccount.balance)}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs uppercase tracking-widest" style={{ color: colors.textSecondary }}>Cards Issued</div>
                    <div className="text-3xl font-bold">{cards.length}</div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-5 mb-6">
              {cards.map(card => (
                <div key={card.id} className="bg-gradient-to-br from-[#0F172A] to-[#1E2937] text-white p-6 rounded-2xl">
                  <div className="text-sm opacity-70">{card.type}</div>
                  <div className="text-2xl font-mono tracking-[3px] mt-1">{card.number}</div>
                  <div className="mt-8 flex justify-between items-end">
                    <div>
                      <div className="text-xs opacity-70">BALANCE</div>
                      <div className="text-2xl font-semibold tabular-nums">
                        {selectedAccount ? formatCurrency(selectedAccount.balance) : formatCurrency(card.balance)}
                      </div>
                    </div>
                    <button onClick={() => deleteCard(card.id)} className="text-xs px-4 py-1.5 bg-red-500/80 hover:bg-red-500 rounded transition">Delete</button>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={createCard} 
              disabled={!selectedAccount}
              className="px-6 py-3 text-white rounded-2xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed" 
              style={{ background: colors.accent }}
            >
              + CREATE NEW CARD
            </button>
          </div>
        );

      case 'loan':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-5">Loans</h2>
            <div className="rounded-2xl p-6 mb-6 max-w-md" style={cardStyle}>
              <div className="font-semibold mb-3">Create Loan</div>
              <input type="number" placeholder="Amount" value={loanForm.amount} onChange={e => setLoanForm({ ...loanForm, amount: e.target.value })} className="w-full px-4 py-2 rounded-xl mb-2 outline-none" style={inputStyle} />
              <select value={loanForm.type} onChange={e => setLoanForm({ ...loanForm, type: e.target.value })} className="w-full px-4 py-2 rounded-xl mb-2 outline-none" style={inputStyle}>
                <option>Personal</option><option>Home</option><option>Car</option>
              </select>
              <button onClick={createLoan} className="w-full py-2.5 text-white rounded-xl font-semibold" style={{ background: colors.accent }}>CREATE LOAN</button>
            </div>
            <div className="rounded-2xl p-6" style={cardStyle}>
              {loans.length > 0 ? loans.map(loan => (
                <div key={loan.id} className="flex justify-between py-3 border-b last:border-0" style={{ borderColor: colors.cardBorder }}>
                  <div>{loan.type} — {formatCurrency(loan.amount)}</div>
                  <button onClick={() => deleteLoan(loan.id)} className="text-xs text-red-500">Delete</button>
                </div>
              )) : <div className="text-sm opacity-60">No loans yet</div>}
            </div>
          </div>
        );

      case 'eft':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-5">EFT Transfers</h2>
            <div className="rounded-2xl p-6 mb-6 max-w-md" style={cardStyle}>
              <input placeholder="Recipient" value={eftForm.to} onChange={e => setEftForm({ ...eftForm, to: e.target.value })} className="w-full px-4 py-2 rounded-xl mb-2 outline-none" style={inputStyle} />
              <input type="number" placeholder="Amount" value={eftForm.amount} onChange={e => setEftForm({ ...eftForm, amount: e.target.value })} className="w-full px-4 py-2 rounded-xl mb-3 outline-none" style={inputStyle} />
              <button onClick={createEFT} className="w-full py-2.5 text-white rounded-xl font-semibold" style={{ background: colors.accent }}>SEND EFT</button>
            </div>
            <div className="rounded-2xl p-5" style={cardStyle}>
              {efts.length > 0 ? efts.map(e => (
                <div key={e.id} className="flex justify-between py-2 border-b last:border-0" style={{ borderColor: colors.cardBorder }}>
                  <div>{e.to} — {formatCurrency(e.amount)}</div>
                  <button onClick={() => deleteEFT(e.id)} className="text-red-500 text-xs">Delete</button>
                </div>
              )) : <div className="text-sm opacity-60">No EFTs</div>}
            </div>
          </div>
        );

      case 'shares':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-5">Shares</h2>
            <div className="rounded-2xl p-5 mb-6" style={cardStyle}>
              {shares.length > 0 ? shares.map(s => (
                <div key={s.id} className="flex justify-between py-2 border-b last:border-0" style={{ borderColor: colors.cardBorder }}>
                  <div>{s.symbol} × {s.quantity}</div>
                  <button onClick={() => sellShare(s.id)} className="text-red-500 text-xs">Sell</button>
                </div>
              )) : <div className="text-sm opacity-60">No shares</div>}
            </div>
            <div className="rounded-2xl p-5 max-w-md" style={cardStyle}>
              <div className="font-semibold mb-3 text-sm">Buy Shares</div>
              <div className="flex gap-2">
                <select value={shareForm.symbol} onChange={e => setShareForm({ ...shareForm, symbol: e.target.value })} className="px-3 py-2 rounded-xl outline-none" style={inputStyle}>
                  <option value="AAPL">AAPL</option>
                  <option value="TSLA">TSLA</option>
                  <option value="MSFT">MSFT</option>
                  <option value="GOOGL">GOOGL</option>
                  <option value="AMZN">AMZN</option>
                  <option value="META">META</option>
                  <option value="NVDA">NVDA</option>
                </select>
                <input type="number" value={shareForm.quantity} onChange={e => setShareForm({ ...shareForm, quantity: e.target.value })} placeholder="Qty" className="px-3 py-2 w-24 rounded-xl outline-none" style={inputStyle} />
                <button onClick={createShare} className="px-5 py-2 text-white rounded-xl font-semibold" style={{ background: colors.accent }}>BUY</button>
              </div>
            </div>
          </div>
        );

      case 'exchange':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-5">Money Exchange</h2>
            
            <div className="rounded-2xl p-6 max-w-md" style={cardStyle}>
              {/* From/To Currency Selectors */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-[10px] font-semibold tracking-widest mb-1.5 block" style={{ color: colors.textSecondary }}>FROM</label>
                  <select value={exchangeForm.from} onChange={e => setExchangeForm({ ...exchangeForm, from: e.target.value })} className="w-full px-4 py-2.5 rounded-xl outline-none" style={inputStyle}>
                    {Object.keys(exchangeRates).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-semibold tracking-widest mb-1.5 block" style={{ color: colors.textSecondary }}>TO</label>
                  <select value={exchangeForm.to} onChange={e => setExchangeForm({ ...exchangeForm, to: e.target.value })} className="w-full px-4 py-2.5 rounded-xl outline-none" style={inputStyle}>
                    {Object.keys(exchangeRates).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Amount Input */}
              <div className="mb-4">
                <label className="text-[10px] font-semibold tracking-widest mb-1.5 block" style={{ color: colors.textSecondary }}>AMOUNT</label>
                <input 
                  type="number" 
                  value={exchangeForm.amount} 
                  onChange={e => setExchangeForm({ ...exchangeForm, amount: e.target.value })} 
                  placeholder="1000"
                  className="w-full px-4 py-3 rounded-xl outline-none text-lg font-semibold" 
                  style={inputStyle} 
                />
              </div>

              {/* LIVE Converted Amount Display */}
              <div className="p-4 rounded-xl mb-4" style={{ background: colors.accent + '20', border: `1px solid ${colors.accent}40` }}>
                <div className="text-[10px] font-semibold tracking-widest mb-1" style={{ color: colors.textSecondary }}>
                  YOU WILL GET ({exchangeForm.to})
                </div>
                <div className="text-3xl font-bold tabular-nums" style={{ color: colors.text }}>
                  {(() => {
                    const amt = parseFloat(exchangeForm.amount) || 0;
                    const result = amt * (exchangeRates[exchangeForm.to] / exchangeRates[exchangeForm.from]);
                    return `${result.toFixed(2)} ${exchangeForm.to}`;
                  })()}
                </div>
                <div className="text-[11px] mt-2" style={{ color: colors.textSecondary }}>
                  Live Rate: 1 {exchangeForm.from} = {(exchangeRates[exchangeForm.to] / exchangeRates[exchangeForm.from]).toFixed(4)} {exchangeForm.to}
                </div>
              </div>

              <button onClick={doExchange} className="w-full py-3 text-white rounded-xl font-semibold" style={{ background: colors.accent }}>CONFIRM EXCHANGE</button>
            </div>

            {/* Exchange History */}
            <div className="mt-6 rounded-2xl p-5 max-w-md" style={cardStyle}>
              <div className="font-semibold mb-3 text-sm">Exchange History</div>
              {exchanges.length > 0 ? exchanges.map(ex => (
                <div key={ex.id} className="flex justify-between py-2 border-b text-sm last:border-0" style={{ borderColor: colors.cardBorder }}>
                  <div>{ex.amount} {ex.from} → <span className="font-semibold">{ex.result} {ex.to}</span></div>
                  <button onClick={() => deleteExchange(ex.id)} className="text-red-500 text-xs">Delete</button>
                </div>
              )) : <div className="text-sm opacity-60">No exchanges yet</div>}
            </div>
          </div>
        );

      case 'password':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-5">Change Password</h2>
            <div className="rounded-2xl p-6 max-w-md space-y-3" style={cardStyle}>
              <input type="password" placeholder="Current Password" value={passwordForm.current} onChange={e => setPasswordForm({ ...passwordForm, current: e.target.value })} className="w-full px-4 py-3 rounded-xl outline-none" style={inputStyle} />
              <input type="password" placeholder="New Password" value={passwordForm.new} onChange={e => setPasswordForm({ ...passwordForm, new: e.target.value })} className="w-full px-4 py-3 rounded-xl outline-none" style={inputStyle} />
              <input type="password" placeholder="Confirm New Password" value={passwordForm.confirm} onChange={e => setPasswordForm({ ...passwordForm, confirm: e.target.value })} className="w-full px-4 py-3 rounded-xl outline-none" style={inputStyle} />
              <button onClick={updatePassword} className="w-full py-3 text-white rounded-2xl font-semibold" style={{ background: colors.accent }}>UPDATE PASSWORD</button>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div>
            <h2 className="text-2xl font-semibold mb-5">Your Profile</h2>
            <div className="rounded-2xl p-8 max-w-md" style={cardStyle}>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold tracking-widest mb-1.5" style={{ color: colors.textSecondary }}>FULL NAME</label>
                  <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} className="w-full px-5 py-3.5 rounded-2xl text-base outline-none" style={inputStyle} />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-widest mb-1.5" style={{ color: colors.textSecondary }}>EMAIL ADDRESS</label>
                  <input value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} className="w-full px-5 py-3.5 rounded-2xl text-base outline-none" style={inputStyle} />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-widest mb-1.5" style={{ color: colors.textSecondary }}>PHONE NUMBER</label>
                  <input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} className="w-full px-5 py-3.5 rounded-2xl text-base outline-none" style={inputStyle} />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-widest mb-1.5" style={{ color: colors.textSecondary }}>ADDRESS</label>
                  <input value={profile.address} onChange={e => setProfile({ ...profile, address: e.target.value })} className="w-full px-5 py-3.5 rounded-2xl text-base outline-none" style={inputStyle} />
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <button onClick={saveProfile} className="flex-1 py-3 text-white rounded-2xl font-semibold text-sm" style={{ background: colors.accent }}>SAVE PROFILE</button>
                <button onClick={autoFillProfile} className="flex-1 py-3 rounded-2xl font-semibold text-sm" style={{ border: `1px solid ${colors.cardBorder}`, color: colors.text }}>AUTO FILL FROM ACCOUNT</button>
              </div>
            </div>
          </div>
        );

      case 'logout':
        return (
          <div className="max-w-md rounded-2xl p-8 text-center" style={cardStyle}>
            <h2 className="text-2xl font-semibold mb-3">Logout</h2>
            <button onClick={handleLogout} className="px-8 py-3 bg-red-600 text-white rounded-2xl font-semibold">Logout Now</button>
          </div>
        );

      default:
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Account Summary</h2>
              {selectedAccount && (
                <div className="flex gap-2">
                  <button onClick={() => document.getElementById('deposit-form')?.scrollIntoView({ behavior: 'smooth' })} className="px-6 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold">DEPOSIT</button>
                  <button onClick={() => document.getElementById('withdraw-form')?.scrollIntoView({ behavior: 'smooth' })} className="px-6 py-2 bg-rose-600 text-white rounded-xl text-sm font-semibold">WITHDRAW</button>
                </div>
              )}
            </div>

            {selectedAccount && (
              <div className="grid md:grid-cols-2 gap-5 mb-6">
                <div id="deposit-form" className="rounded-2xl p-5" style={cardStyle}>
                  <div className="font-semibold mb-3">Deposit Funds</div>
                  <form onSubmit={handleDeposit}>
                    <input type="number" value={depositAmount} onChange={e => setDepositAmount(e.target.value)} placeholder="25000" className="w-full px-4 py-3 text-2xl font-semibold rounded-2xl mb-3 outline-none" style={inputStyle} />
                    <button type="submit" className="w-full py-2.5 bg-emerald-600 text-white rounded-xl font-semibold text-sm">DEPOSIT</button>
                  </form>
                </div>
                <div id="withdraw-form" className="rounded-2xl p-5" style={cardStyle}>
                  <div className="font-semibold mb-3">Withdraw Funds</div>
                  <form onSubmit={handleWithdraw}>
                    <input type="number" value={withdrawAmount} onChange={e => setWithdrawAmount(e.target.value)} placeholder="10000" className="w-full px-4 py-3 text-2xl font-semibold rounded-2xl mb-3 outline-none" style={inputStyle} />
                    <button type="submit" className="w-full py-2.5 bg-rose-600 text-white rounded-xl font-semibold text-sm">WITHDRAW</button>
                  </form>
                </div>
              </div>
            )}

            {selectedAccount && (
              <div className="rounded-[20px] px-6 py-6 max-w-[620px]" style={cardStyle}>
                <div className="flex items-center gap-4 mb-5">
                  <AccountAvatar account={selectedAccount} size={64} />
                  <div>
                    <div className="font-semibold text-[17px]">Account Details</div>
                    <div className="text-xs" style={{ color: colors.textSecondary }}>{selectedAccount.email}</div>
                  </div>
                </div>
                
                {/* Line by line layout */}
                <div className="space-y-3 mb-7 text-[14.5px]">
                  <div className="flex items-center">
                    <span className="w-28 inline-block" style={{ color: colors.textSecondary }}>Name:</span>
                    <span className="font-medium">{selectedAccount.name}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-28 inline-block" style={{ color: colors.textSecondary }}>Email:</span>
                    <span className="font-medium">{selectedAccount.email}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-28 inline-block" style={{ color: colors.textSecondary }}>Phone:</span>
                    <span className="font-medium">{selectedAccount.phone || 'Not provided'}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-28 inline-block" style={{ color: colors.textSecondary }}>Account #:</span>
                    <span className="font-medium font-mono tracking-[0.5px]">{selectedAccount.accountNumber}</span>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <button onClick={() => updateAccount(selectedAccount.id)} className="px-6 py-[6px] rounded-[14px] text-sm font-medium" style={{ background: colors.hover, color: colors.text }}>Update</button>
                  <button onClick={() => deleteAccount(selectedAccount.id)} className="px-6 py-[6px] bg-red-100 hover:bg-red-200 text-red-600 rounded-[14px] text-sm font-medium">Delete</button>
                </div>
              </div>
            )}

            {/* CREATE NEW ACCOUNT - Always Visible */}
            <div id="create-account-form" className="mt-6 rounded-2xl p-6 max-w-md" style={cardStyle}>
              <div className="font-semibold mb-4">Create New Account</div>
              <form onSubmit={handleCreateAccount} className="space-y-3">
                
                {/* PHOTO UPLOAD */}
                <div>
                  <label className="text-[11px] font-semibold tracking-widest" style={{ color: colors.textSecondary }}>ACCOUNT PHOTO</label>
                  <div className="mt-2 flex items-center gap-4">
                    {/* Photo Preview */}
                    <div className="relative w-20 h-20 rounded-full overflow-hidden flex items-center justify-center" style={{ background: colors.accent, border: `2px solid ${colors.cardBorder}` }}>
                      {createForm.photo ? (
                        <img src={createForm.photo} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                          <circle cx="12" cy="7" r="4"/>
                        </svg>
                      )}
                    </div>
                    
                    {/* Upload Button */}
                    <div className="flex-1">
                      <label className="cursor-pointer block">
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                        <div className="px-4 py-2 rounded-lg text-xs font-semibold text-center transition" style={{ background: colors.hover, color: colors.text }}>
                          📷 {createForm.photo ? 'Change Photo' : 'Upload Photo'}
                        </div>
                      </label>
                      {createForm.photo && (
                        <button
                          type="button"
                          onClick={() => setCreateForm({ ...createForm, photo: '' })}
                          className="mt-2 w-full px-4 py-1.5 rounded-lg text-xs font-medium bg-red-100 text-red-600 hover:bg-red-200"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-[10px] mt-2" style={{ color: colors.textSecondary }}>Max 2MB. JPG, PNG, GIF supported.</p>
                </div>

                <div>
                  <label className="text-[11px] font-semibold tracking-widest" style={{ color: colors.textSecondary }}>FULL NAME</label>
                  <input type="text" placeholder="Name" value={createForm.name} onChange={e => setCreateForm({ ...createForm, name: e.target.value })} className="mt-1 px-4 py-2.5 rounded-xl w-full text-sm outline-none" style={inputStyle} />
                </div>
                <div>
                  <label className="text-[11px] font-semibold tracking-widest" style={{ color: colors.textSecondary }}>EMAIL ADDRESS</label>
                  <input type="email" placeholder="Email" value={createForm.email} onChange={e => setCreateForm({ ...createForm, email: e.target.value })} className="mt-1 px-4 py-2.5 rounded-xl w-full text-sm outline-none" style={inputStyle} />
                </div>
                <div>
                  <label className="text-[11px] font-semibold tracking-widest" style={{ color: colors.textSecondary }}>PHONE NUMBER</label>
                  <input type="tel" placeholder="Phone" value={createForm.phone} onChange={e => setCreateForm({ ...createForm, phone: e.target.value })} className="mt-1 px-4 py-2.5 rounded-xl w-full text-sm outline-none" style={inputStyle} />
                </div>
                <div>
                  <label className="text-[11px] font-semibold tracking-widest" style={{ color: colors.textSecondary }}>INITIAL DEPOSIT</label>
                  <div className="relative mt-1">
                    <span className="absolute left-4 top-2.5">$</span>
                    <input type="number" placeholder="25000" value={createForm.initialDeposit} onChange={e => setCreateForm({ ...createForm, initialDeposit: e.target.value })} className="px-9 py-2.5 rounded-xl w-full text-sm outline-none" style={inputStyle} />
                  </div>
                </div>
                <button type="submit" className="w-full mt-2 text-white py-3 rounded-xl text-sm font-semibold" style={{ background: colors.accent }}>CREATE ACCOUNT</button>
              </form>
            </div>
          </div>
        );
    }
  };

  // Sidebar item with auto-close on mobile
  const handleSidebarClick = (tab: string) => {
    setSidebarTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen font-sans transition-colors duration-300 relative" style={{ background: 'rgba(15, 23, 42, 0.85)', color: colors.text, backdropFilter: 'blur(2px)' }}>
      {/* Top Bar */}
      <div className="text-white px-6 py-3 flex items-center justify-between responsive-topbar" style={{ background: colors.topbar }}>
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="mobile-menu-btn hidden items-center justify-center w-9 h-9 rounded-lg hover:bg-white/10 transition"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <SmallLogo />
        </div>
        
        <div className="flex-1 max-w-md mx-6 responsive-search relative">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input 
              type="text" 
              placeholder="Search" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(e.target.value.length > 0);
              }}
              onFocus={() => setShowSearchResults(searchQuery.length > 0)}
              onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
              className="w-full bg-[#1A1A1A] border border-[#2A2A2A] pl-9 pr-4 py-2 rounded-xl text-sm text-white outline-none placeholder:text-white/40 focus:border-[#3B82F6]" 
            />
          </div>

          {/* Search Results Dropdown */}
          {showSearchResults && (
            <div className="absolute top-full left-0 right-0 mt-2 rounded-xl shadow-2xl z-50 overflow-hidden" style={{ background: colors.card, border: `1px solid ${colors.cardBorder}` }}>
              {(() => {
                const q = searchQuery.toLowerCase();
                const results = accounts.filter(acc => 
                  acc.name.toLowerCase().includes(q) ||
                  acc.email.toLowerCase().includes(q) ||
                  acc.accountNumber.includes(q)
                );

                if (results.length === 0) {
                  return (
                    <div className="px-4 py-3 text-sm" style={{ color: colors.textSecondary }}>
                      No accounts found matching "{searchQuery}"
                    </div>
                  );
                }

                return (
                  <div className="max-h-[400px] overflow-y-auto">
                    <div className="px-4 py-2 text-[10px] font-semibold tracking-widest" style={{ color: colors.textSecondary, borderBottom: `1px solid ${colors.cardBorder}` }}>
                      {results.length} ACCOUNT{results.length !== 1 ? 'S' : ''} FOUND
                    </div>
                    {results.map(acc => (
                      <div
                        key={acc.id}
                        onClick={() => {
                          setSelectedAccountId(acc.id);
                          setSidebarTab('account');
                          setSearchQuery('');
                          setShowSearchResults(false);
                        }}
                        className="px-4 py-3 cursor-pointer hover:bg-white/5 transition flex items-center justify-between"
                        style={{ borderBottom: `1px solid ${colors.cardBorder}` }}
                      >
                        <div className="flex items-center gap-3">
                          <AccountAvatar account={acc} size={36} />
                          <div>
                            <div className="text-sm font-semibold" style={{ color: colors.text }}>{acc.name}</div>
                            <div className="text-xs" style={{ color: colors.textSecondary }}>{acc.email}</div>
                            <div className="text-[10px] font-mono mt-0.5" style={{ color: colors.textSecondary }}>{acc.accountNumber}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs" style={{ color: colors.textSecondary }}>BALANCE</div>
                          <div className="text-sm font-bold tabular-nums" style={{ color: colors.text }}>{formatCurrency(acc.balance)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          {/* TOTAL AMOUNT - Shows Selected Account Balance Only */}
          <div className="px-3 sm:px-4 py-1.5 rounded-xl border responsive-total" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}>
            <div className="text-[10px] tracking-[2px] text-white/50 font-medium total-label">TOTAL AMOUNT</div>
            <div className="text-sm sm:text-base font-bold tabular-nums text-white total-amount">
              {selectedAccount ? formatCurrency(selectedAccount.balance) : '$0.00'}
            </div>
          </div>

          {/* Account Photo Only */}
          {selectedAccount && (
            <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center border-2 border-white/20" style={{ background: colors.accent }}>
              {selectedAccount.photo ? (
                <img 
                  src={selectedAccount.photo} 
                  alt={selectedAccount.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white text-sm font-bold">
                  {selectedAccount.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex relative">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Professional Sidebar */}
        <div 
          className={`w-60 px-3 py-5 text-sm min-h-[calc(100vh-56px)] transition-colors duration-300 responsive-sidebar ${sidebarOpen ? 'open' : ''}`}
          style={{ background: colors.sidebar, borderRight: `1px solid ${colors.sidebarBorder}` }}
        >
          <div className="px-4 mb-2 text-[10px] font-semibold tracking-[1.5px]" style={{ color: colors.textSecondary }}>MAIN MENU</div>

          <div onClick={() => handleSidebarClick('account')}><SidebarItem iconName="account" label="Account" tab="account" /></div>
          <div onClick={() => handleSidebarClick('allaccounts')}><SidebarItem iconName="profile" label="All Accounts" tab="allaccounts" /></div>
          <div onClick={() => handleSidebarClick('cards')}><SidebarItem iconName="cards" label="Cards" tab="cards" /></div>
          <div onClick={() => handleSidebarClick('loan')}><SidebarItem iconName="loan" label="Loan" tab="loan" /></div>
          <div onClick={() => handleSidebarClick('irs')}><SidebarItem iconName="irs" label="IRS" tab="irs" /></div>
          <div onClick={() => handleSidebarClick('eft')}><SidebarItem iconName="eft" label="EFT" tab="eft" /></div>
          <div onClick={() => handleSidebarClick('shares')}><SidebarItem iconName="shares" label="Shares" tab="shares" /></div>
          <div onClick={() => handleSidebarClick('exchange')}><SidebarItem iconName="exchange" label="Money Exchange" tab="exchange" /></div>

          <div className="my-4 mx-2" style={{ borderTop: `1px solid ${colors.cardBorder}` }} />

          <div onClick={() => handleSidebarClick('password')}><SidebarItem iconName="password" label="Change Password" tab="password" /></div>
          <div onClick={() => handleSidebarClick('profile')}><SidebarItem iconName="profile" label="Your Profile" tab="profile" /></div>

          <div className="my-4 mx-2" style={{ borderTop: `1px solid ${colors.cardBorder}` }} />

          <div onClick={() => handleSidebarClick('logout')}><SidebarItem iconName="logout" label="Logout" tab="logout" /></div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-7 responsive-main">{renderContent()}</div>
      </div>

      {toast && (
        <div className={`fixed top-6 right-6 px-6 py-3 rounded-2xl text-sm font-medium text-white shadow-xl ${toast.type === 'success' ? 'bg-[#0F172A]' : 'bg-red-600'}`}>
          {toast.message}
        </div>
      )}

      {/* ==================== FOOTER ==================== */}
      <footer 
        className="px-8 py-5 flex items-center justify-between text-sm responsive-footer"
        style={{ 
          borderTop: `1px solid ${colors.cardBorder}`,
          background: colors.topbar,
          color: colors.textSecondary
        }}
      >
        {/* LEFT: Copyright */}
        <div className="text-xs font-medium" style={{ color: colors.textSecondary }}>
          © 2026 Taimour Sultan. All rights reserved.
        </div>

        {/* RIGHT: All Social Icons */}
        <div className="flex items-center gap-2">
          {/* WhatsApp */}
          <a 
            href="https://wa.me/923490799233" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-white/10 transition group"
            title="WhatsApp: +92 349 0799233"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#25D366] group-hover:scale-110 transition">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </a>

          {/* GitHub */}
          <a 
            href="https://github.com/taimoursultan7" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-white/10 transition group"
            title="GitHub"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white group-hover:scale-110 transition">
              <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a 
            href="https://www.linkedin.com/in/taimour-sultan-/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-white/10 transition group"
            title="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#0A66C2] group-hover:scale-110 transition">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;
