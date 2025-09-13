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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getJargonExplanation } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { BookText } from 'lucide-react';

export default function JargonBusterPage() {
  const [term, setTerm] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!term.trim()) return;

    setIsLoading(true);
    setExplanation('');
    try {
      const response = await getJargonExplanation({ term });
      if (response.success && response.data) {
        setExplanation(response.data.explanation);
      } else {
        throw new Error(response.error || 'Unknown error');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Failed to get an explanation. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-1 items-start justify-center">
      <Card className="w-full max-w-2xl">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
                <BookText className="h-8 w-8 text-primary" />
                <CardTitle className="text-3xl">Financial Jargon Buster</CardTitle>
            </div>
            <CardDescription>
              Confused by a financial term? Get a simple explanation from our AI.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="term">Financial Term</Label>
              <Input
                id="term"
                placeholder="e.g., 'Amortization', 'Bull Market'"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                required
              />
            </div>
            {isLoading && (
              <div className="flex justify-center items-center p-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {explanation && (
              <Card className="bg-muted border-l-4 border-primary">
                <CardHeader>
                  <CardTitle className="text-xl">{term}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/90">{explanation}</p>
                </CardContent>
              </Card>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading || !term.trim()}>
              {isLoading ? 'Thinking...' : 'Explain Term'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
