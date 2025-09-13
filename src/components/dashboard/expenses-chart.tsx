
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { demoData } from '@/lib/dummy-data';

const income = demoData.transactions
  .filter((tx) => tx.category === 'income')
  .reduce((acc, tx) => acc + tx.amount, 0);

const expenses = demoData.transactions
  .filter((tx) => tx.category !== 'income')
  .reduce((acc, tx) => acc + tx.amount, 0);


const chartData = [
  {
    name: 'Monthly Flow',
    income: income,
    expenses: expenses,
  },
];

export function ExpensesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Income vs Expenses</CardTitle>
        <CardDescription>Your monthly cash flow.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) =>
                `₹${new Intl.NumberFormat('en-IN', {
                    notation: "compact",
                    compactDisplay: "short"
                }).format(value)}`
              }
            />
            <Tooltip
              formatter={(value: number) => `₹${new Intl.NumberFormat('en-IN').format(value)}`}
              cursor={{ fill: 'hsl(var(--muted))' }}
            />
            <Legend />
            <Bar dataKey="income" fill="#4CAF50" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#F44336" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
