'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { SavingsChart } from '@/components/dashboard/savings-chart';
import { demoData } from '@/lib/dummy-data';
import { ArrowUpRight, PiggyBank, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const investmentAccounts = demoData.accounts.filter(
  (acc) => acc.type === 'investment'
);
const totalInvestmentValue = investmentAccounts.reduce(
  (sum, acc) => sum + acc.balance,
  0
);
// Mock data for holdings
const holdings = [
    { name: 'Axis Small Cap Fund', value: 45000, gain: 8500, gainPercent: 23.2 },
    { name: 'Parag Parikh Flexi Cap', value: 30000, gain: 4500, gainPercent: 17.6 },
    { name: 'Nifty 50 ETF', value: 25000, gain: 3000, gainPercent: 13.6 },
];
const totalGain = holdings.reduce((sum, h) => sum + h.gain, 0);

export default function InvestmentsPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold tracking-tight">Investments</h1>
        <p className="text-muted-foreground">Track your investment portfolio and growth.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-primary" />
            <div>
              <CardTitle>Portfolio Overview</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Total Invested Value</p>
            <p className="text-2xl font-bold">
              ₹{totalInvestmentValue.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Total Gain / Loss</p>
            <p className="text-2xl font-bold text-green-500">
              + ₹{totalGain.toLocaleString('en-IN')}
            </p>
          </div>
           <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Overall Returns</p>
            <p className="text-2xl font-bold text-green-500">
              + {((totalGain / totalInvestmentValue) * 100).toFixed(2)}%
            </p>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Holdings</CardTitle>
                <CardDescription>Breakdown of your investments.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Fund Name</TableHead>
                            <TableHead className="text-right">Value</TableHead>
                            <TableHead className="text-right">Gain (%)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {holdings.map(h => (
                            <TableRow key={h.name}>
                                <TableCell className="font-medium">{h.name}</TableCell>
                                <TableCell className="text-right">₹{h.value.toLocaleString('en-IN')}</TableCell>
                                <TableCell className="text-right text-green-500 font-semibold">
                                    + ₹{h.gain.toLocaleString('en-IN')} ({h.gainPercent}%)
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                 </Table>
                 <Button variant="link" className="p-0 h-auto mt-4" asChild>
                    <Link href="#">
                        View All Transactions
                        <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Link>
                 </Button>
            </CardContent>
        </Card>
        <SavingsChart />
      </div>
    </div>
  );
}
