'use server';
/**
 * @fileOverview An AI agent that answers user questions about their finances, incorporating their own data.
 *
 * - aiFinanceChatWithData - A function that answers user questions about their finances.
 * - AiFinanceChatWithDataInput - The input type for the aiFinanceChatWithData function.
 * - AiFinanceChatWithDataOutput - The return type for the aiFinanceChatWithData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiFinanceChatWithDataInputSchema = z.object({
  query: z.string().describe('The user query about their finances.'),
  financialData: z.string().describe('A JSON string containing the user\u2019s financial data, including salary, savings, SIPs, loans, credit score, and expenses.'),
});
export type AiFinanceChatWithDataInput = z.infer<typeof AiFinanceChatWithDataInputSchema>;

const AiFinanceChatWithDataOutputSchema = z.object({
  answer: z.string().describe('The answer to the user\u2019s question, incorporating their financial data.'),
});
export type AiFinanceChatWithDataOutput = z.infer<typeof AiFinanceChatWithDataOutputSchema>;

export async function aiFinanceChatWithData(input: AiFinanceChatWithDataInput): Promise<AiFinanceChatWithDataOutput> {
  return aiFinanceChatWithDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFinanceChatWithDataPrompt',
  input: {schema: AiFinanceChatWithDataInputSchema},
  output: {schema: AiFinanceChatWithDataOutputSchema},
  prompt: `You are a personal finance advisor. Answer the user's question about their finances, incorporating their own data to provide personalized advice.

User's Question: {{{query}}}

User's Financial Data: {{{financialData}}}
`,
});

const aiFinanceChatWithDataFlow = ai.defineFlow(
  {
    name: 'aiFinanceChatWithDataFlow',
    inputSchema: AiFinanceChatWithDataInputSchema,
    outputSchema: AiFinanceChatWithDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
