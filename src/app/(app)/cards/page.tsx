'use client';
import { Button } from '@/components/ui/button';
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
import { cn } from '@/lib/utils';
import { Download, CreditCard, ShieldCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

const creditCard = demoData.accounts.find((acc) => acc.type === 'credit');

const transactions = demoData.transactions.filter(
  (tx) => tx.account === 'Credit Card'
);

export default function CardsPage() {
  const { toast } = useToast();

  if (!creditCard || !creditCard.meta) return null;

  const usedLimit = Math.abs(creditCard.balance);
  const availableLimit = creditCard.meta.limit! - usedLimit;
  const utilization = (usedLimit / creditCard.meta.limit!) * 100;

  const handleDownload = () => {
    toast({
      title: "Statement Downloading",
      description: "Your credit card statement will be downloaded shortly.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Credit Cards</h1>
        <p className="text-muted-foreground">Manage your credit cards and statements.</p>
      </div>

      <Card>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <CreditCard className="h-8 w-8 text-primary" />
            <div>
              <CardTitle>{creditCard.displayName}</CardTitle>
              <CardDescription>{creditCard.maskedNumber}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Total Limit</p>
            <p className="text-2xl font-bold">₹{creditCard.meta.limit?.toLocaleString('en-IN')}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Amount Due</p>
            <p className="text-2xl font-bold text-red-500">
              ₹{usedLimit.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Available Limit</p>
            <p className="text-2xl font-bold text-green-500">
              ₹{availableLimit.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="col-span-3">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-muted-foreground">Limit Utilization</span>
              <span className={cn('text-sm font-semibold', { 'text-red-500': utilization > 40, 'text-yellow-500': utilization > 20 && utilization <=40, 'text-green-500': utilization <= 20 })}>{utilization.toFixed(2)}%</span>
            </div>
            <Progress value={utilization} className="h-2.5" />
          </div>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Credit Score</CardTitle>
                <CardDescription>A snapshot of your credit health.</CardDescription>
            </div>
             <div className="flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <span className="text-3xl font-bold">{demoData.user.credit_score}</span>
             </div>
        </CardHeader>
        <CardContent>
             <p className="text-sm text-muted-foreground">Your credit score is considered 'Excellent'. Keep up the good work by making payments on time and keeping your credit utilization low.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>
              Latest transactions on your credit card.
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download Statement
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx, index) => (
                <TableRow key={index}>
                  <TableCell>{new Date(tx.date).toLocaleDateString('en-GB')}</TableCell>
                  <TableCell>{tx.description}</TableCell>
                  <TableCell className="capitalize">{tx.category}</TableCell>
                  <TableCell className="text-right font-medium">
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
