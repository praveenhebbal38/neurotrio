export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  credit_score: number;
  settings: {
    currency: 'INR';
    theme: 'dark' | 'light';
  };
}

export interface Account {
  provider: string;
  type: 'savings' | 'credit' | 'investment' | 'loan';
  displayName: string;
  maskedNumber: string;
  balance: number;
  meta?: {
    limit?: number;
    apr?: number;
    monthly?: number;
    returnRate?: number;
    principal?: number;
    interestRate?: number;
    tenureMonths?: number;
  };
}

export interface Transaction {
  account: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface DemoData {
  user: UserProfile;
  accounts: Account[];
  transactions: Transaction[];
}
