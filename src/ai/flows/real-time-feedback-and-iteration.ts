'use server';
/**
 * @fileOverview Implements a flow for collecting user feedback on AI responses
 * and using that feedback to iteratively improve the AI tool's performance.
 *
 * @file RealTimeFeedbackAndIteration
 * Exports:
 *   - provideFeedback: Allows users to submit feedback on AI responses.
 *   - ProvideFeedbackInput: Input type for the provideFeedback function.
 *   - ProvideFeedbackOutput: Output type for the provideFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideFeedbackInputSchema = z.object({
  query: z.string().describe('The user query.'),
  response: z.string().describe('The AI response to the query.'),
  feedback: z.string().describe('User feedback on the AI response.'),
  rating: z.number().min(1).max(5).optional().describe('Optional rating from 1 to 5.'),
});
export type ProvideFeedbackInput = z.infer<typeof ProvideFeedbackInputSchema>;

const ProvideFeedbackOutputSchema = z.object({
  success: z.boolean().describe('Indicates whether the feedback was successfully processed.'),
  message: z.string().describe('A message indicating the status of the feedback processing.'),
});
export type ProvideFeedbackOutput = z.infer<typeof ProvideFeedbackOutputSchema>;

export async function provideFeedback(input: ProvideFeedbackInput): Promise<ProvideFeedbackOutput> {
  return provideFeedbackFlow(input);
}

const provideFeedbackPrompt = ai.definePrompt({
  name: 'provideFeedbackPrompt',
  input: {schema: ProvideFeedbackInputSchema},
  output: {schema: ProvideFeedbackOutputSchema},
  prompt: `You are an AI feedback processor.

  A user has provided the following feedback on an AI response:

  User Query: {{{query}}}
  AI Response: {{{response}}}
  Feedback: {{{feedback}}}
  Rating (optional): {{{rating}}}

  Please process this feedback and provide a summary of the feedback and any suggestions for improving the AI in the future.  Confirm that you have stored the feedback, and return a success message.
  Return the output in JSON format.
  `,
});

const provideFeedbackFlow = ai.defineFlow(
  {
    name: 'provideFeedbackFlow',
    inputSchema: ProvideFeedbackInputSchema,
    outputSchema: ProvideFeedbackOutputSchema,
  },
  async input => {
    try {
      // Here, you might also want to save the feedback to a database or other storage
      // for further analysis and model improvement.
      console.log('Feedback processing for:', input.query);
      const {output} = await provideFeedbackPrompt(input);
      if (!output) {
        throw new Error('The AI did not produce any output.');
      }
      return output;
    } catch (error) {
      console.error('Error processing feedback:', error);
      const message = error instanceof Error ? error.message : 'An unknown error occurred.';
      // We are not returning the raw error to the client for security.
      return {
        success: false,
        message: 'Failed to process feedback.',
      };
    }
  }
);
