'use server';

/**
 * @fileOverview AI-powered hashtag generator for social media.
 *
 * - getHashtagSuggestions - A function that generates hashtag suggestions.
 * - HashtagSuggestionsInput - The input type for the getHashtagSuggestions function.
 * - HashtagSuggestionsOutput - The return type for the getHashtagSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const HashtagSuggestionsInputSchema = z.string().describe('The topic or content of the social media post.');
export type HashtagSuggestionsInput = z.infer<typeof HashtagSuggestionsInputSchema>;

const HashtagSuggestionsOutputSchema = z.object({
  hashtags: z.array(z.string()).describe('A list of 10-15 relevant hashtags, without the # prefix.'),
});
export type HashtagSuggestionsOutput = z.infer<typeof HashtagSuggestionsOutputSchema>;

export async function getHashtagSuggestions(
  input: HashtagSuggestionsInput
): Promise<HashtagSuggestionsOutput> {
  return hashtagGeneratorFlow(input);
}

const hashtagGeneratorPrompt = ai.definePrompt({
  name: 'hashtagGeneratorPrompt',
  input: {schema: HashtagSuggestionsInputSchema},
  output: {schema: HashtagSuggestionsOutputSchema},
  prompt: `You are an AI expert in social media marketing. Based on the following topic, generate a list of 10-15 relevant and popular hashtags.

Topic: {{{prompt}}}

Provide the hashtags as a JSON object.
`,
});

const hashtagGeneratorFlow = ai.defineFlow(
  {
    name: 'hashtagGeneratorFlow',
    inputSchema: HashtagSuggestionsInputSchema,
    outputSchema: HashtagSuggestionsOutputSchema,
  },
  async (input) => {
    const {output} = await hashtagGeneratorPrompt(input);
    return output!;
  }
);
