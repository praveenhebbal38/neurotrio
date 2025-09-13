
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { demoData } from '@/lib/dummy-data';
import { LoanChart } from '@/components/dashboard/loan-chart';
import { Button } from '@/components/ui/button';
import { Calculator, Landmark } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const loanAccount = demoData.accounts.find((acc) => acc.type === 'loan');

export default function LoansPage() {
  const [simulationResult, setSimulationResult] = useState<string | null>(null);

  if (!loanAccount || !loanAccount.meta) return null;

  const { principal, interestRate, tenureMonths } = loanAccount.meta;
  const outstandingBalance = loanAccount.balance;
  const monthlyRate = interestRate! / 12;
  const emi = (principal! * monthlyRate) * (Math.pow(1 + monthlyRate, tenureMonths!) / (Math.pow(1 + monthlyRate, tenureMonths!) - 1));

  const handleSimulation = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const prepayment = Number(formData.get('prepayment')) || 0;
    const extraEmi = Number(formData.get('extra-emi')) || 0;
    
    if (prepayment <= 0 && extraEmi <= 0) {
      setSimulationResult("Please enter a value for prepayment or extra monthly payment.");
      return;
    }

    // Simplified simulation logic for hackathon purposes
    const newBalance = outstandingBalance - prepayment;
    const newEmi = emi + extraEmi;
    const originalMonthsLeft = Math.log(newEmi / (newEmi - outstandingBalance * monthlyRate)) / Math.log(1 + monthlyRate);
    const newMonthsLeft = Math.log(newEmi / (newEmi - newBalance * monthlyRate)) / Math.log(1 + monthlyRate);
    
    const monthsSaved = Math.round(originalMonthsLeft - newMonthsLeft);

    if (monthsSaved > 0) {
      setSimulationResult(`You could save approximately ${monthsSaved} months on your loan!`);
    } else {
      setSimulationResult("This payment may not significantly reduce your tenure with this simplified calculation.");
    }
  };


  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold tracking-tight">Loans</h1>
        <p className="text-muted-foreground">Manage and analyze your loans.</p>
      </div>

      <Card>
         <CardHeader>
          <div className='flex items-center gap-3'>
            <Landmark className="h-8 w-8 text-primary" />
            <div>
              <CardTitle>{loanAccount.displayName}</CardTitle>
              <CardDescription>{loanAccount.maskedNumber}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Principal Amount</p>
              <p className="text-2xl font-bold">₹{principal?.toLocaleString('en-IN')}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Outstanding Balance</p>
              <p className="text-2xl font-bold">₹{outstandingBalance.toLocaleString('en-IN')}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Interest Rate</p>
              <p className="text-2xl font-bold">{(interestRate! * 100).toFixed(2)}%</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Monthly EMI</p>
              <p className="text-2xl font-bold">₹{emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
            </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LoanChart />
        <Card>
            <CardHeader>
                <CardTitle>Loan Prepayment Simulator</CardTitle>
                <CardDescription>See how extra payments can affect your loan tenure.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <form onSubmit={handleSimulation}>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="prepayment">One-time Prepayment</Label>
                            <Input id="prepayment" name="prepayment" type="number" placeholder="e.g., 100000" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="extra-emi">Extra Monthly Payment</Label>
                            <Input id="extra-emi" name="extra-emi" type="number" placeholder="e.g., 5000" />
                        </div>
                        <Button type="submit">
                            <Calculator className="mr-2 h-4 w-4" />
                            Simulate
                        </Button>
                    </div>
                </form>

                 {simulationResult && (
                    <div className="bg-muted p-4 rounded-lg mt-4">
                        <p className="font-semibold">Simulation Results:</p>
                        <p className="text-sm text-muted-foreground">{simulationResult}</p>
                    </div>
                 )}
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
