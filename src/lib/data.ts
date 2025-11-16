export type User = {
  id: string;
  name: string;
  email: string;
  avatarId: string;
  balance: number;
  status: "Active" | "Inactive" | "Pending";
};

// This data is now for placeholder/demo purposes.
// The user management table fetches live data from Firestore.
export const users: User[] = [
  { id: "USR001", name: "John Doe", email: "john.d@example.com", avatarId: "user-avatar-1", balance: 75230.50, status: "Active" },
  { id: "USR002", name: "Jane Smith", email: "jane.s@example.com", avatarId: "user-avatar-2", balance: 120450.75, status: "Active" },
  { id: "USR003", name: "Alex Johnson", email: "alex.j@example.com", avatarId: "user-avatar-3", balance: 12500.00, status: "Inactive" },
  { id: "USR004", name: "Emily White", email: "emily.w@example.com", avatarId: "user-avatar-4", balance: 345000.00, status: "Active" },
  { id: "USR005", name: "Michael Brown", email: "michael.b@example.com", avatarId: "user-avatar-5", balance: 8900.20, status: "Pending" },
  { id: "USR006", name: "Sarah Davis", email: "sarah.d@example.com", avatarId: "user-avatar-6", balance: 42300.00, status: "Active" },
  { id: "USR007", name: "David Wilson", email: "david.w@example.com", avatarId: "user-avatar-7", balance: 99800.80, status: "Active" },
  { id: "USR008", name: "Laura Taylor", email: "laura.t@example.com", avatarId: "user-avatar-8", balance: 500.00, status: "Inactive" },
];

export const balanceHistory = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    date: date.toISOString().split('T')[0],
    balance: 100000 + (Math.sin(i / 5) * 10000) + (Math.random() * 5000),
  };
});

export const recentTransactions = [
  { id: "TRN001", name: "Deposit", email: "Stripe", avatarId: "corp-logo-1", amount: 2000, type: "deposit" },
  { id: "TRN002", name: "Withdrawal", email: "Bank Transfer", avatarId: "corp-logo-2", amount: 500, type: "withdrawal" },
  { id: "TRN003", name: "John Doe", email: "john.d@example.com", avatarId: "user-avatar-1", amount: 150, type: "withdrawal" },
  { id: "TRN004", name: "Jane Smith", email: "jane.s@example.com", avatarId: "user-avatar-2", amount: 1000, type: "deposit" },
];

export const portfolioAssets = [
  { id: "BTC", name: "Bitcoin", ticker: "BTC", category: "Crypto", value: 35693.82, allocation: 40, change: 2.5, icon: "Bitcoin" },
  { id: "ETH", name: "Ethereum", ticker: "ETH", category: "Crypto", value: 22308.64, allocation: 25, change: -1.2, icon: "Pocket" },
  { id: "AAPL", name: "Apple Inc.", ticker: "AAPL", category: "Stocks", value: 17846.91, allocation: 20, change: 1.8, icon: "Apple" },
  { id: "GOOGL", name: "Alphabet Inc.", ticker: "GOOGL", category: "Stocks", value: 8923.46, allocation: 10, change: 0.5, icon: "gem" },
  { id: "USDT", name: "Tether", ticker: "USDT", category: "Stablecoin", value: 4461.73, allocation: 5, change: 0.0, icon: "CircleDollarSign" },
];

export const tradingPerformance = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    profit: (Math.sin(i / 3) * 2000) + (Math.random() * 1000) - 500,
    portfolioValue: 120000 + (Math.sin(i / 5) * 8000) + (Math.random() * 3000) + (i * 200),
  };
});

export const tradeHistory = [
  { id: "TD001", pair: "BTC/USD", type: "Buy", amount: 0.05, price: 68500.00, timestamp: "2024-05-20T10:30:00Z", status: "Filled" },
  { id: "TD002", pair: "ETH/USD", type: "Sell", amount: 1.2, price: 3800.50, timestamp: "2024-05-20T11:05:00Z", status: "Filled" },
  { id: "TD003", pair: "AAPL", type: "Buy", amount: 10, price: 190.25, timestamp: "2024-05-19T14:00:00Z", status: "Filled" },
  { id: "TD004", pair: "EUR/USD", type: "Sell", amount: 5000, price: 1.0850, timestamp: "2024-05-19T09:15:00Z", status: "Pending" },
  { id: "TD005", pair: "BTC/USD", type: "Buy", amount: 0.1, price: 67950.00, timestamp: "2024-05-18T22:00:00Z", status: "Filled" },
];