'use server';

import { suggestDocuments } from '@/ai/flows/smart-document-suggestion';

export async function getSuggestedDocuments(serviceCategory: string): Promise<string[]> {
  try {
    const result = await suggestDocuments({ serviceCategory });
    return result.suggestedDocuments;
  } catch (error) {
    console.error('Error fetching document suggestions:', error);
    return [];
  }
}
