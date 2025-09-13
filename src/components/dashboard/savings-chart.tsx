
'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { demoData } from '@/lib/dummy-data';

const investmentAccount = demoData.accounts.find(acc => acc.type === 'investment');

const calculateSipGrowth = () => {
  const monthlyInvestment = investmentAccount?.meta?.monthly ?? 0;
  const annualReturn = investmentAccount?.meta?.returnRate ?? 0;
  
  if (monthlyInvestment === 0) return [];

  const data = [];
  let futureValue = investmentAccount?.balance ?? 0;
  const monthlyReturn = annualReturn / 12;

  data.push({
    year: 0,
    value: Math.round(futureValue),
  });

  for (let i = 1; i <= 120; i++) { // 10 years = 120 months
    // Introduce some "realistic" volatility for demo purposes
    const volatility = (Math.random() - 0.45) * monthlyReturn * 5;
    futureValue = (futureValue + monthlyInvestment) * (1 + monthlyReturn + volatility);
    
    if (i % 12 === 0) { // Add a data point for each year
        data.push({
        year: i / 12,
        value: Math.round(futureValue),
        });
    }
  }
  return data;
};

const chartData = calculateSipGrowth();

export function SavingsChart() {
  if (!investmentAccount) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>SIP Growth Projection</CardTitle>
        <CardDescription>10-year projection with simulated market volatility.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="year" unit="Y" label={{ value: 'Years', position: 'insideBottom', offset: -5 }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) =>
                `₹${new Intl.NumberFormat('en-IN', {
                  notation: 'compact',
                  compactDisplay: 'short',
                }).format(value)}`
              }
            />
            <Tooltip
              formatter={(value: number) => `₹${new Intl.NumberFormat('en-IN').format(value)}`}
               labelFormatter={(label) => `Year ${label}`}
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="value" name="Portfolio Value" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={{ r: 4, fill: 'hsl(var(--chart-1))' }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
