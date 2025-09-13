'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlusCircle, Target } from 'lucide-react';
import { useState } from 'react';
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

// Mock goals data
const initialGoals = [
  { name: 'Vacation to Europe', target: 200000, saved: 75000, deadline: '2025-12-31' },
  { name: 'New Laptop', target: 150000, saved: 110000, deadline: '2024-10-30' },
  { name: 'Emergency Fund', target: 500000, saved: 500000, deadline: '2024-06-30' },
];

export default function GoalsPage() {
  const [goals, setGoals] = useState(initialGoals);
  const { toast } = useToast();

  const handleContribute = (goalName: string, amount: number) => {
    setGoals(goals.map(g => 
      g.name === goalName ? { ...g, saved: g.saved + amount } : g
    ));
    toast({
      title: "Contribution Successful!",
      description: `You've contributed ₹${amount.toLocaleString('en-IN')} to your "${goalName}" goal.`,
    });
  };

  const handleCreateGoal = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const target = Number(formData.get('target'));
    const deadline = formData.get('deadline') as string;

    if (name && target && deadline) {
      setGoals([...goals, { name, target, deadline, saved: 0 }]);
      toast({
        title: "Goal Created!",
        description: `Your new goal "${name}" has been set.`,
      });
    }
  };

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold tracking-tight">Financial Goals</h1>
        <p className="text-muted-foreground">Set and track progress towards your financial goals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const progress = (goal.saved / goal.target) * 100;
           const daysRemaining = Math.ceil((new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

          return (
            <Card key={goal.name}>
              <CardHeader>
                <div className="flex items-center gap-3">
                    <Target className="h-6 w-6 text-primary" />
                    <CardTitle>{goal.name}</CardTitle>
                </div>
                <CardDescription>
                  Target: ₹{goal.target.toLocaleString('en-IN')} by {new Date(goal.deadline).toLocaleDateString('en-GB')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm font-medium">{progress.toFixed(0)}%</span>
                </div>
                <Progress value={progress} />
                 <div className="text-sm mt-2 text-muted-foreground">
                    <p>Saved: <span className="font-semibold text-foreground">₹{goal.saved.toLocaleString('en-IN')}</span></p>
                    { progress < 100 ?
                      <p>Days Left: <span className="font-semibold text-foreground">{daysRemaining > 0 ? daysRemaining : 0}</span></p>
                      : <p className="font-semibold text-green-500">Goal Achieved! 🎉</p>
                    }
                </div>
              </CardContent>
              <CardFooter>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="secondary" className="w-full" disabled={progress >= 100}>Contribute</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Contribute to "{goal.name}"</DialogTitle>
                        <DialogDescription>
                          Add funds to get closer to your goal.
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const amount = Number(new FormData(e.currentTarget).get('amount'));
                        if(amount > 0) handleContribute(goal.name, amount);
                      }}>
                        <div className="py-4">
                          <Label htmlFor="amount">Amount (₹)</Label>
                          <Input id="amount" name="amount" type="number" placeholder="e.g., 5000" required />
                        </div>
                        <DialogFooter>
                          <DialogClose asChild>
                            <Button type="submit">Contribute</Button>
                          </DialogClose>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
              </CardFooter>
            </Card>
          );
        })}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-full flex-col gap-2 items-center justify-center border-dashed min-h-[250px] hover:border-primary hover:text-primary transition-colors">
                <PlusCircle className="h-8 w-8 text-muted-foreground group-hover:text-primary" />
                <p className="text-muted-foreground group-hover:text-primary">Create New Goal</p>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Financial Goal</DialogTitle>
              <DialogDescription>
                Define your goal, target amount, and deadline.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateGoal}>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Goal Name</Label>
                  <Input id="name" name="name" placeholder="e.g., Buy a new car" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="target">Target Amount (₹)</Label>
                  <Input id="target" name="target" type="number" placeholder="e.g., 800000" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input id="deadline" name="deadline" type="date" required />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="submit">Create Goal</Button>
                </DialogClose>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
