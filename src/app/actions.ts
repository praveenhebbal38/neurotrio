'use server';

import {
  aiFinanceChatWithData,
  AiFinanceChatWithDataInput,
} from '@/ai/flows/ai-finance-chat-with-data';

import {
  explainFinancialJargon,
  ExplainFinancialJargonInput,
} from '@/ai/flows/explain-financial-jargon';

export async function getAiChatResponse(input: AiFinanceChatWithDataInput) {
  try {
    const result = await aiFinanceChatWithData(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get AI response.' };
  }
}

export async function getJargonExplanation(input: ExplainFinancialJargonInput) {
  try {
    const result = await explainFinancialJargon(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get jargon explanation.' };
  }
}
