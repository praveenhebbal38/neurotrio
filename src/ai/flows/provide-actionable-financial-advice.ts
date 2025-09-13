'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing actionable financial advice to users.
 *
 * - provideActionableFinancialAdvice - A function that takes a user's query and financial data, then returns actionable financial advice.
 * - ProvideActionableFinancialAdviceInput - The input type for the provideActionableFinancialAdvice function.
 * - ProvideActionableFinancialAdviceOutput - The return type for the provideActionableFinancialAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideActionableFinancialAdviceInputSchema = z.object({
  userQuery: z.string().describe("The user's financial question."),
  accounts: z.string().describe("The user's accounts data as a JSON string."),
  transactions: z.string().describe("The user's transactions data as a JSON string."),
  sips: z.string().describe("The user's SIPs data as a JSON string."),
  loans: z.string().describe("The user's loans data as a JSON string."),
  creditScore: z.string().describe("The user's credit score data as a JSON string."),
});
export type ProvideActionableFinancialAdviceInput = z.infer<
  typeof ProvideActionableFinancialAdviceInputSchema
>;

const ProvideActionableFinancialAdviceOutputSchema = z.object({
  plainTextAnswer: z.string().describe('A 1-2 sentence plain text answer.'),
  structuredJSON: z.object({
    decision: z.string(),
    numericOutputs: z.record(z.any()),
    recommendedSteps: z.array(z.string()),
  }),
  assumptions: z.array(z.string()),
  confidenceScore: z.number(),
});
export type ProvideActionableFinancialAdviceOutput = z.infer<
  typeof ProvideActionableFinancialAdviceOutputSchema
>;

export async function provideActionableFinancialAdvice(
  input: ProvideActionableFinancialAdviceInput
): Promise<ProvideActionableFinancialAdviceOutput> {
  return provideActionableFinancialAdviceFlow(input);
}

const provideActionableFinancialAdvicePrompt = ai.definePrompt({
  name: 'provideActionableFinancialAdvicePrompt',
  input: {schema: ProvideActionableFinancialAdviceInputSchema},
  output: {schema: ProvideActionableFinancialAdviceOutputSchema},
  prompt: `System: You are a trusted personal finance advisor. Be conservative, explain assumptions, return JSON + human text.
User: {{{userQuery}}}
Context: {
  "accounts": {{{accounts}}},
  "transactions": {{{transactions}}},
  "sips": {{{sips}}},
  "loans": {{{loans}}},
  "creditScore": {{{creditScore}}}
}
Instructions: 
  1. Give a 1–2 sentence plainTextAnswer.
  2. Provide structuredJSON: {decision, numeric outputs, recommendedSteps}.
  3. Provide assumptions + confidenceScore.
  `,
});

const provideActionableFinancialAdviceFlow = ai.defineFlow(
  {
    name: 'provideActionableFinancialAdviceFlow',
    inputSchema: ProvideActionableFinancialAdviceInputSchema,
    outputSchema: ProvideActionableFinancialAdviceOutputSchema,
  },
  async input => {
    const {output} = await provideActionableFinancialAdvicePrompt(input);
    return output!;
  }
);
