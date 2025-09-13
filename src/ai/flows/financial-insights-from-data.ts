'use server';
/**
 * @fileOverview Provides personalized, actionable financial advice based on user data.
 *
 * - financialInsightsFromData - A function that provides actionable financial advice.
 * - FinancialInsightsFromDataInput - The input type for the financialInsightsFromData function.
 * - FinancialInsightsFromDataOutput - The return type for the financialInsightsFromData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialInsightsFromDataInputSchema = z.object({
  query: z.string().describe('The user\u2019s financial question, e.g., \'Can I afford a loan?\', \'How much can I save?\'.'),
  financialData: z
    .string()
    .describe("The user's financial data as a JSON string, including income, expenses, debts, and savings."),
});
export type FinancialInsightsFromDataInput = z.infer<
  typeof FinancialInsightsFromDataInputSchema
>;

const FinancialInsightsFromDataOutputSchema = z.object({
  advice: z.string().describe('Actionable financial advice based on the query and financial data.'),
  reasoning: z.string().describe('The reasoning behind the advice provided.'),
  summary: z.string().describe('A short summary of the advice given.'),
});
export type FinancialInsightsFromDataOutput = z.infer<
  typeof FinancialInsightsFromDataOutputSchema
>;

export async function financialInsightsFromData(
  input: FinancialInsightsFromDataInput
): Promise<FinancialInsightsFromDataOutput> {
  return financialInsightsFromDataFlow(input);
}

const financialInsightsFromDataPrompt = ai.definePrompt({
  name: 'financialInsightsFromDataPrompt',
  input: {schema: FinancialInsightsFromDataInputSchema},
  output: {schema: FinancialInsightsFromDataOutputSchema},
  prompt: `You are a personal finance advisor. A user will provide you with a question about their personal finances, along with some data as a JSON string.\n\n  Based on their question and data, provide actionable advice, and explain your reasoning. Keep your answers short and to the point, and be encouraging.\n\n  User Question: {{{query}}}\n\n  User Data: {{{financialData}}}\n\n  Format your response as JSON, and include:\n  * actionable advice\n  * reasoning\n  * summary\n  `,
});

const financialInsightsFromDataFlow = ai.defineFlow(
  {
    name: 'financialInsightsFromDataFlow',
    inputSchema: FinancialInsightsFromDataInputSchema,
    outputSchema: FinancialInsightsFromDataOutputSchema,
  },
  async input => {
    try {
      JSON.parse(input.financialData);
    } catch (e) {
      throw new Error('financialData must be a valid JSON string.');
    }
    const {output} = await financialInsightsFromDataPrompt(input);
    return output!;
  }
);
