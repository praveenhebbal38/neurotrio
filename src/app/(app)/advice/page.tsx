
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { getFinancialAdvice } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { demoData } from '@/lib/dummy-data';
import { Textarea } from '@/components/ui/textarea';
import type { ProvideActionableFinancialAdviceOutput } from '@/ai/flows/provide-actionable-financial-advice';

export default function AdvicePage() {
  const [query, setQuery] = useState('');
  const [advice, setAdvice] =
    useState<ProvideActionableFinancialAdviceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setAdvice(null);
    try {
      const response = await getFinancialAdvice({
        userQuery: query,
        accounts: JSON.stringify(demoData.accounts),
        transactions: JSON.stringify(demoData.transactions),
        sips: JSON.stringify(demoData.accounts.filter(acc => acc.type === 'investment')),
        loans: JSON.stringify(demoData.accounts.filter(acc => acc.type === 'loan')),
        creditScore: JSON.stringify(demoData.user.credit_score),
      });

      if (response.success && response.data) {
        setAdvice(response.data);
      } else {
        throw new Error(response.error || 'Unknown error');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Failed to get financial advice. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-1 items-start justify-center">
      <Card className="w-full max-w-3xl">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Actionable Financial Advice</CardTitle>
            <CardDescription>
              Ask a question and get personalized advice based on your financial
              data.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="query">Your Question</Label>
              <Textarea
                id="query"
                placeholder="e.g., 'Can I afford a ₹50L home loan?', 'How can I save more?'"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                required
                rows={3}
              />
            </div>
            {isLoading && (
              <div className="flex justify-center items-center p-8">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            )}
            {advice && (
              <div className="space-y-4">
                <Card className="bg-muted border-primary border-l-4">
                  <CardHeader>
                    <CardTitle>Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{advice.plainTextAnswer}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Decision</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{advice.structuredJSON.decision}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Recommended Steps</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-5 space-y-2">
                      {advice.structuredJSON.recommendedSteps.map(
                        (step, index) => (
                          <li key={index}>{step}</li>
                        )
                      )}
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Assumptions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                      {advice.assumptions.map((assumption, index) => (
                        <li key={index}>{assumption}</li>
                      ))}
                    </ul>
                     <p className="text-sm text-muted-foreground mt-4">Confidence: {advice.confidenceScore * 100}%</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading || !query.trim()}>
              {isLoading ? 'Getting Advice...' : 'Get Advice'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
