'use server';

/**
 * @fileOverview A smart document suggestion AI agent.
 *
 * - suggestDocuments - A function that suggests relevant documents based on a service category.
 * - SuggestDocumentsInput - The input type for the suggestDocuments function.
 * - SuggestDocumentsOutput - The return type for the suggestDocuments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDocumentsInputSchema = z.object({
  serviceCategory: z
    .string()
    .describe('The service category selected by the user (e.g., education, healthcare).'),
});
export type SuggestDocumentsInput = z.infer<typeof SuggestDocumentsInputSchema>;

const SuggestDocumentsOutputSchema = z.object({
  suggestedDocuments: z
    .array(z.string())
    .describe('An array of suggested document names relevant to the service category.'),
});
export type SuggestDocumentsOutput = z.infer<typeof SuggestDocumentsOutputSchema>;

export async function suggestDocuments(input: SuggestDocumentsInput): Promise<SuggestDocumentsOutput> {
  return suggestDocumentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDocumentsPrompt',
  input: {schema: SuggestDocumentsInputSchema},
  output: {schema: SuggestDocumentsOutputSchema},
  prompt: `You are a helpful assistant that suggests relevant documents based on the service category selected by the user.

  Based on the service category provided, suggest a list of document names that the user might need.
  Respond with only the document names.

  Service Category: {{{serviceCategory}}}
  `,
});

const suggestDocumentsFlow = ai.defineFlow(
  {
    name: 'suggestDocumentsFlow',
    inputSchema: SuggestDocumentsInputSchema,
    outputSchema: SuggestDocumentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
