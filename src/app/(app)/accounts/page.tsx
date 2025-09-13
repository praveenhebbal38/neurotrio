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
import { Badge } from '@/components/ui/badge';
import { demoData } from '@/lib/dummy-data';
import { Landmark, CreditCard, PiggyBank, Briefcase } from 'lucide-react';
import type { Account } from '@/lib/types';
import { cn } from '@/lib/utils';

const getAccountIcon = (type: Account['type']) => {
  switch (type) {
    case 'savings':
      return <Landmark className="h-5 w-5 text-muted-foreground" />;
    case 'credit':
      return <CreditCard className="h-5 w-5 text-muted-foreground" />;
    case 'investment':
      return <PiggyBank className="h-5 w-5 text-muted-foreground" />;
    case 'loan':
      return <Briefcase className="h-5 w-5 text-muted-foreground" />;
    default:
      return null;
  }
};

const getAccountTypeLabel = (type: Account['type']) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
}

export default function AccountsPage() {
  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-2xl font-bold tracking-tight">Accounts</h1>
            <p className="text-muted-foreground">
                View and manage your linked financial accounts.
            </p>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Linked Accounts</CardTitle>
          <CardDescription>
            A list of all your financial accounts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Account Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Provider</TableHead>
                <TableHead className="text-right">Balance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demoData.accounts.map((account) => (
                <TableRow key={account.displayName}>
                  <TableCell className="font-medium flex items-center gap-3">
                    {getAccountIcon(account.type)}
                    <div>
                        <p>{account.displayName}</p>
                        <p className="text-xs text-muted-foreground">{account.maskedNumber}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                      <Badge variant="outline" className="capitalize">{getAccountTypeLabel(account.type)}</Badge>
                  </TableCell>
                  <TableCell>
                      <Badge variant="secondary">{account.provider}</Badge>
                  </TableCell>
                  <TableCell className={cn("text-right font-semibold", {
                      'text-green-500': account.balance > 0 && account.type !== 'credit' && account.type !== 'loan',
                      'text-red-500': account.balance < 0 || account.type === 'credit' || account.type === 'loan',
                  })}>
                    {new Intl.NumberFormat('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                    }).format(account.balance)}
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
