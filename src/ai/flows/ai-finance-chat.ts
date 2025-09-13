'use server';
/**
 * @fileOverview An AI agent that answers user questions about their finances, incorporating their own data.
 *
 * - aiFinanceChat - A function that answers user questions about their finances.
 * - AiFinanceChatInput - The input type for the aiFinanceChat function.
 * - AiFinanceChatOutput - The return type for the aiFinanceChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiFinanceChatInputSchema = z.object({
  query: z.string().describe('The user query about their finances.'),
  financialData: z.string().describe('A JSON string containing the user\u2019s financial data, including salary, savings, SIPs, loans, credit score, and expenses.'),
});
export type AiFinanceChatInput = z.infer<typeof AiFinanceChatInputSchema>;

const AiFinanceChatOutputSchema = z.object({
  answer: z.string().describe('The answer to the user\u2019s question, incorporating their financial data.'),
});
export type AiFinanceChatOutput = z.infer<typeof AiFinanceChatOutputSchema>;

export async function aiFinanceChat(input: AiFinanceChatInput): Promise<AiFinanceChatOutput> {
  return aiFinanceChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFinanceChatPrompt',
  input: {schema: AiFinanceChatInputSchema},
  output: {schema: AiFinanceChatOutputSchema},
  prompt: `You are a personal finance advisor. Answer the user\'s question about their finances, incorporating their own data to provide personalized advice.\n\nUser\'s Question: {{{query}}}\n\nUser\'s Financial Data: {{{financialData}}}\n`,
});

const aiFinanceChatFlow = ai.defineFlow(
  {
    name: 'aiFinanceChatFlow',
    inputSchema: AiFinanceChatInputSchema,
    outputSchema: AiFinanceChatOutputSchema,
  },
  async input => {
    try {
      JSON.parse(input.financialData);
    } catch (e) {
      throw new Error('financialData must be a valid JSON string.');
    }
    const {output} = await prompt(input);
    return output!;
  }
);
