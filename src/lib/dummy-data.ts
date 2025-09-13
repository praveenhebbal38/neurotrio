import type { DemoData } from './types';

export const demoData: DemoData = {
  user: {
    name: 'Alex Doe',
    phone: '+919999999999',
    email: 'alex.doe@finverse.app',
    credit_score: 780,
    settings: { currency: 'INR', theme: 'dark' },
  },
  accounts: [
    {
      provider: 'mock-bank',
      type: 'savings',
      displayName: 'Salary Account',
      maskedNumber: 'xxxx1234',
      balance: 80000,
    },
    {
      provider: 'mock-bank',
      type: 'credit',
      displayName: 'Credit Card',
      maskedNumber: 'xxxx5678',
      balance: -18000,
      meta: { limit: 100000, apr: 0.36 },
    },
    {
      provider: 'mock-invest',
      type: 'investment',
      displayName: 'SIP - Axis Small Cap',
      balance: 45000,
      meta: { monthly: 5000, returnRate: 0.12 },
    },
    {
      provider: 'mock-loan',
      type: 'loan',
      displayName: 'Home Loan',
      balance: 2300000,
      meta: {
        principal: 2500000,
        interestRate: 0.075,
        tenureMonths: 240,
      },
    },
  ],
  transactions: [
    {
      account: 'Salary Account',
      amount: 50000,
      category: 'income',
      description: 'Monthly salary',
      date: '2025-09-01',
    },
    {
      account: 'Salary Account',
      amount: 1500,
      category: 'food',
      description: 'Grocery',
      date: '2025-09-02',
    },
    {
      account: 'Credit Card',
      amount: 12000,
      category: 'electronics',
      description: 'Phone EMIs',
      date: '2025-08-21',
    },
     {
      account: 'Salary Account',
      amount: 20000,
      category: 'rent',
      description: 'Rent Payment',
      date: '2025-09-05',
    },
     {
      account: 'Credit Card',
      amount: 2500,
      category: 'entertainment',
      description: 'Movie Tickets',
      date: '2025-09-07',
    },
     {
      account: 'Credit Card',
      amount: 800,
      category: 'food',
      description: 'Zomato Order',
      date: '2025-09-08',
    },
     {
      account: 'Salary Account',
      amount: 350,
      category: 'food',
      description: 'Coffee',
      date: '2025-09-09',
    },
     {
      account: 'Credit Card',
      amount: 199,
      category: 'subscription',
      description: 'Music Subscription',
      date: '2025-09-10',
    }
  ],
};
