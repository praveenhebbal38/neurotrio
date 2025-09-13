'use client';

import { Button } from '@/components/ui/button';
import {
  BookText,
  CreditCard,
  Landmark,
  PiggyBank,
  Wallet,
  Calculator,
  HeartPulse,
  GraduationCap,
  MessageCircleQuestion,
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { demoData } from '@/lib/dummy-data';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ExpensesChart } from '@/components/dashboard/expenses-chart';
import { SavingsChart } from '@/components/dashboard/savings-chart';
import { LoanChart } from '@/components/dashboard/loan-chart';

export default function DashboardPage() {
  const user = demoData.user;
  
  const totalBalance = demoData.accounts
    .filter(acc => acc.type === 'savings' || acc.type === 'investment')
    .reduce((sum, acc) => sum + acc.balance, 0);

  const totalInvestments =
    demoData.accounts.find((acc) => acc.type === 'investment')?.balance ?? 0;
  
  const outstandingLoans =
    demoData.accounts.find((acc) => acc.type === 'loan')?.balance ?? 0;
  
  const creditScore = demoData.user.credit_score;
  const creditScoreRemark = creditScore > 750 ? 'Excellent' : 'Good';
  const linkedAccounts = demoData.accounts.length;
  
  return (
    <>
      <div className="space-y-2 mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Hello, {user?.name?.split(' ')[0] ?? 'User'}!</h1>
        <p className="text-muted-foreground">Here is a summary of your financial health.</p>
      </div>

      <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Balance"
            value={`₹${totalBalance.toLocaleString('en-IN')}`}
            icon={<Wallet className="h-5 w-5 text-primary" />}
            description={`Across ${linkedAccounts} linked accounts`}
          />
          <StatCard
            title="Credit Score"
            value={creditScore.toString()}
            icon={<CreditCard className="h-5 w-5 text-primary" />}
            description={`Considered '${creditScoreRemark}'`}
          />
           <StatCard
            title="Total Investments"
            value={`₹${totalInvestments.toLocaleString('en-IN')}`}
            icon={<PiggyBank className="h-5 w-5 text-primary" />}
            description="+22.5% all-time returns"
          />
          <StatCard
            title="Outstanding Loans"
            value={`₹${outstandingLoans.toLocaleString('en-IN')}`}
            icon={<Landmark className="h-5 w-5 text-primary" />}
            description="Next EMI on Jul 5"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ExpensesChart />
          <SavingsChart />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LoanChart />
             <Card className="p-4 bg-card border border-border">
              <CardHeader className="pt-2">
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common financial tasks at your fingertips.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                 <Button variant="outline" className="p-6 flex-col h-auto justify-center items-center gap-2 bg-muted hover:bg-accent" asChild>
                   <Link href="/loans">
                      <Calculator className="h-7 w-7 text-primary" />
                      <div className='text-center'>
                        <p className='font-semibold'>Plan Loan</p>
                        <p className='text-xs text-muted-foreground'>Simulate prepayments</p>
                      </div>
                   </Link>
                 </Button>
                 <Button variant="outline" className="p-6 flex-col h-auto justify-center items-center gap-2 bg-muted hover:bg-accent" asChild>
                    <Link href="/budgets">
                      <PiggyBank className="h-7 w-7 text-primary" />
                      <div className='text-center'>
                        <p className='font-semibold'>Analyze Budget</p>
                        <p className='text-xs text-muted-foreground'>Review spending</p>
                      </div>
                    </Link>
                 </Button>
                 <Button variant="outline" className="p-6 flex-col h-auto justify-center items-center gap-2 bg-muted hover:bg-accent" asChild>
                    <Link href="/cards">
                        <HeartPulse className="h-7 w-7 text-primary" />
                        <div className='text-center'>
                          <p className='font-semibold'>Credit Health</p>
                          <p className='text-xs text-muted-foreground'>View your score</p>
                        </div>
                    </Link>
                 </Button>
                  <Button variant="outline" className="p-6 flex-col h-auto justify-center items-center gap-2 bg-muted hover:bg-accent" asChild>
                    <Link href="/jargon-buster">
                        <BookText className="h-7 w-7 text-primary" />
                        <div className='text-center'>
                          <p className='font-semibold'>Jargon Buster</p>
                          <p className='text-xs text-muted-foreground'>Explain finance terms</p>
                        </div>
                    </Link>
                 </Button>
              </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
