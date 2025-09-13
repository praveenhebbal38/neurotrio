
'use client';

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell, Legend } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { demoData } from '@/lib/dummy-data';

const loanAccount = demoData.accounts.find(acc => acc.type === 'loan');

const principal = loanAccount?.meta?.principal ?? 0;
const outstandingBalance = loanAccount?.balance ?? 0;
const principalRepaid = principal - outstandingBalance;

const chartData = [
  { name: 'Principal Repaid', value: principalRepaid },
  { name: 'Outstanding Principal', value: outstandingBalance },
];

const COLORS = ['#4CAF50', '#FF5252'];

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }: any) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  // Set text color based on the slice
  const textColor = index === 0 ? '#000000' : '#FFFFFF'; 

  return (
    <text x={x} y={y} fill={textColor} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight="bold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};


export function LoanChart() {
    if (!loanAccount) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Loan Breakdown</CardTitle>
        <CardDescription>Principal repaid vs. outstanding on your primary loan.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={renderCustomizedLabel}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => `₹${new Intl.NumberFormat('en-IN').format(value)}`}
               contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
