'use server';

/**
 * @fileOverview Implements a RAG-powered chat interface for querying user documents.
 *
 * - ragPoweredChat - A function that processes user queries against their document notebooks.
 * - RagPoweredChatInput - The input type for the ragPoweredChat function.
 * - RagPoweredChatOutput - The return type for the ragPoweredChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RagPoweredChatInputSchema = z.object({
  query: z.string().describe('The user query to be answered.'),
  context: z.string().describe('Context from retrieved documents.'),
});
export type RagPoweredChatInput = z.infer<typeof RagPoweredChatInputSchema>;

const RagPoweredChatOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query, grounded in the provided context.'),
  citations: z.string().describe('Citations linking the answer to the source documents.'),
});
export type RagPoweredChatOutput = z.infer<typeof RagPoweredChatOutputSchema>;

export async function ragPoweredChat(input: RagPoweredChatInput): Promise<RagPoweredChatOutput> {
  return ragPoweredChatFlow(input);
}

const ragPrompt = ai.definePrompt({
  name: 'ragPrompt',
  input: {schema: RagPoweredChatInputSchema},
  output: {schema: RagPoweredChatOutputSchema},
  prompt: `Answer the user's question using only the provided context. Cite your sources.

Context: {{{context}}}

Question: {{{query}}}`,
});

const ragPoweredChatFlow = ai.defineFlow(
  {
    name: 'ragPoweredChatFlow',
    inputSchema: RagPoweredChatInputSchema,
    outputSchema: RagPoweredChatOutputSchema,
  },
  async input => {
    const {output} = await ragPrompt(input);
    if (!output) {
      throw new Error('The AI did not produce any output.');
    }
    return output;
  }
);
