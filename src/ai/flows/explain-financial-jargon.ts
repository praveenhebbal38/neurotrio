'use server';
/**
 * @fileOverview Explains financial jargon in plain English.
 *
 * - explainFinancialJargon - A function that explains financial terms.
 * - ExplainFinancialJargonInput - The input type for the explainFinancialJargon function.
 * - ExplainFinancialJargonOutput - The return type for the explainFinancialJargon function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainFinancialJargonInputSchema = z.object({
  term: z.string().describe('The financial term to explain.'),
});
export type ExplainFinancialJargonInput = z.infer<typeof ExplainFinancialJargonInputSchema>;

const ExplainFinancialJargonOutputSchema = z.object({
  explanation: z.string().describe('The explanation of the financial term in plain English.'),
});
export type ExplainFinancialJargonOutput = z.infer<typeof ExplainFinancialJargonOutputSchema>;

export async function explainFinancialJargon(input: ExplainFinancialJargonInput): Promise<ExplainFinancialJargonOutput> {
  return explainFinancialJargonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainFinancialJargonPrompt',
  input: {schema: ExplainFinancialJargonInputSchema},
  output: {schema: ExplainFinancialJargonOutputSchema},
  prompt: `You are a financial expert. Explain the following financial term in plain English:\n\n{{term}}`,
});

const explainFinancialJargonFlow = ai.defineFlow(
  {
    name: 'explainFinancialJargonFlow',
    inputSchema: ExplainFinancialJargonInputSchema,
    outputSchema: ExplainFinancialJargonOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
