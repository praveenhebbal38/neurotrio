'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { demoData } from '@/lib/dummy-data';
import { cn } from '@/lib/utils';
import { Banknote, ShoppingCart, Clapperboard, Utensils, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

// Mock budget data
const initialBudgets = [
  { category: 'food', allocated: 8000, icon: Utensils },
  { category: 'shopping', allocated: 15000, icon: ShoppingCart },
  { category: 'entertainment', allocated: 5000, icon: Clapperboard },
];

const getSpentAmount = (category: string) => {
  return demoData.transactions
    .filter(
      (tx) => tx.category === category && new Date(tx.date).getMonth() === 8 // September
    )
    .reduce((sum, tx) => sum + tx.amount, 0);
};

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState(initialBudgets);
  const { toast } = useToast();

  const handleCreateBudget = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const category = formData.get('category') as string;
    const allocated = Number(formData.get('allocated'));
    
    if (category && allocated) {
      setBudgets([...budgets, { category, allocated, icon: Banknote }]);
       toast({
        title: "Budget Created!",
        description: `Your new budget for ${category} has been set.`,
      });
      // In a real app, you'd close the dialog here.
      // For this hackathon, we'll let the user close it manually.
    }
  };

  const totalAllocated = budgets.reduce((sum, b) => sum + b.allocated, 0);
  const totalSpent = demoData.transactions
    .filter(tx => tx.category !== 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);
  
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold tracking-tight">Budgets</h1>
        <p className="text-muted-foreground">Monitor and manage your monthly spending budgets.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Budget Summary</CardTitle>
          <CardDescription>
            You've spent <strong>₹{totalSpent.toLocaleString('en-IN')}</strong> out of your <strong>₹{totalAllocated.toLocaleString('en-IN')}</strong> budget this month.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Progress value={(totalSpent / totalAllocated) * 100} className="h-4" />
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((budget) => {
          const spent = getSpentAmount(budget.category);
          const progress = (spent / budget.allocated) * 100;
          const remaining = budget.allocated - spent;
          const Icon = budget.icon;

          return (
            <Card key={budget.category}>
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-primary" />
                  <CardTitle className="capitalize">{budget.category}</CardTitle>
                </div>
                 <span className={cn('font-semibold', {
                    'text-red-500': progress > 90,
                    'text-yellow-500': progress > 70 && progress <= 90,
                 })}>{progress.toFixed(0)}%</span>
              </CardHeader>
              <CardContent>
                <Progress value={progress} className="h-2" />
                <div className="text-sm mt-2 text-muted-foreground">
                    <p>Spent: <span className="font-semibold text-foreground">₹{spent.toLocaleString('en-IN')}</span> / ₹{budget.allocated.toLocaleString('en-IN')}</p>
                    <p>Remaining: <span className="font-semibold text-green-500">₹{remaining.toLocaleString('en-IN')}</span></p>
                </div>
              </CardContent>
            </Card>
          );
        })}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-full flex-col gap-2 items-center justify-center border-dashed hover:border-primary hover:text-primary transition-colors">
                <PlusCircle className="h-8 w-8 text-muted-foreground group-hover:text-primary" />
                <p className="text-muted-foreground group-hover:text-primary">Create New Budget</p>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Budget</DialogTitle>
              <DialogDescription>
                Set a new category and allocate a monthly budget for it.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateBudget}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input id="category" name="category" placeholder="e.g., Travel" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="allocated">Allocated Amount (₹)</Label>
                  <Input id="allocated" name="allocated" type="number" placeholder="e.g., 20000" required />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="submit">Create Budget</Button>
                </DialogClose>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
