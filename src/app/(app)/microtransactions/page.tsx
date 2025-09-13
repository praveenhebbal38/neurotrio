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
import { demoData } from '@/lib/dummy-data';
import { Badge } from '@/components/ui/badge';
import { ShoppingBasket } from 'lucide-react';

const MICRO_TRANSACTION_THRESHOLD = 500;

const microTransactions = demoData.transactions
  .filter(tx => tx.category !== 'income' && tx.amount < MICRO_TRANSACTION_THRESHOLD)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const totalMicroSpending = microTransactions.reduce((sum, tx) => sum + tx.amount, 0);

export default function MicrotransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Microtransactions</h1>
        <p className="text-muted-foreground">
          Track your small, frequent purchases to uncover hidden spending habits.
        </p>
      </div>

      <Card>
        <CardHeader>
            <div className="flex items-center gap-3">
                <ShoppingBasket className="h-8 w-8 text-primary" />
                <div>
                    <CardTitle>Summary</CardTitle>
                    <CardDescription>
                        You've made <strong>{microTransactions.length}</strong> small purchases this month, totaling <strong>₹{totalMicroSpending.toLocaleString('en-IN')}</strong>.
                    </CardDescription>
                </div>
            </div>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Microtransactions</CardTitle>
          <CardDescription>
            A list of your recent purchases under ₹{MICRO_TRANSACTION_THRESHOLD}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Account</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {microTransactions.map((tx, index) => (
                <TableRow key={index}>
                  <TableCell>{new Date(tx.date).toLocaleDateString('en-GB')}</TableCell>
                  <TableCell className="font-medium">{tx.description}</TableCell>
                  <TableCell>
                      <Badge variant="outline" className="capitalize">{tx.category}</Badge>
                  </TableCell>
                  <TableCell>
                      <Badge variant="secondary">{tx.account}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    - ₹{tx.amount.toLocaleString('en-IN')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
