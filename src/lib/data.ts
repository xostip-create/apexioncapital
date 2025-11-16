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

export const recentTransactions: { id: string, name: string, email: string, avatarId: string, amount: number, type: 'deposit' | 'withdrawal'}[] = [];

export const portfolioAssets = [
  { id: "BTC", name: "Bitcoin", ticker: "BTC", category: "Crypto", value: 35693.82, allocation: 40, change: 2.5, icon: "Bitcoin" },
  { id: "ETH", name: "Ethereum", ticker: "ETH", category: "Crypto", value: 22308.64, allocation: 25, change: -1.2, icon: "Pocket" },
  { id: "AAPL", name: "Apple Inc.", ticker: "AAPL", category: "Stocks", value: 17846.91, allocation: 20, change: 1.8, icon: "Apple" },
  { id: "GOOGL", name: "Alphabet Inc.", ticker: "GOOGL", category: "Stocks", value: 8923.46, allocation: 10, change: 0.5, icon: "gem" },
  { id: "USDT", name: "Tether", ticker: "USDT", category: "Stablecoin", value: 4461.73, allocation: 5, change: 0.0, icon: "CircleDollarSign" },
];
