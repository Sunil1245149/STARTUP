'use server';

/**
 * @fileOverview AI-powered social media post generators.
 *
 * - generateSocialPost - A function that generates a post for a specific platform.
 * - SocialPostInput - The input type for the generateSocialPost function.
 * - SocialPostOutput - The return type for the generateSocialPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const SocialPostInputSchema = z.object({
  platform: z.enum(['Generic', 'Twitter', 'Instagram', 'LinkedIn']).describe('The social media platform for the post.'),
  prompt: z.string().describe('The topic or a detailed description for the post content.'),
  options: z.object({
    length: z.enum(['Short', 'Medium', 'Long']).optional().describe('The desired length of the post.'),
    tone: z.enum(['Professional', 'Casual', 'Witty', 'Inspirational', 'Informative']).optional().describe('The tone of voice for the post.'),
    includeHashtags: z.boolean().optional().describe('Whether to include relevant hashtags.'),
  }).optional(),
});
export type SocialPostInput = z.infer<typeof SocialPostInputSchema>;

export const SocialPostOutputSchema = z.object({
  post: z.string().describe('The generated social media post content.'),
});
export type SocialPostOutput = z.infer<typeof SocialPostOutputSchema>;

const socialPostGeneratorPrompt = ai.definePrompt({
  name: 'socialPostGeneratorPrompt',
  input: {schema: SocialPostInputSchema},
  output: {schema: SocialPostOutputSchema},
  prompt: `You are an expert social media manager. Generate a social media post based on the following requirements.

Platform: {{{platform}}}
Prompt: {{{prompt}}}

{{#if options.tone}}Tone: {{{options.tone}}}{{/if}}
{{#if options.length}}Length: {{{options.length}}}{{/if}}
{{#if options.includeHashtags}}Include a few relevant hashtags.{{/if}}

Tailor the post specifically for the requested platform. For example, Twitter posts should be concise, LinkedIn posts should be professional, and Instagram captions can be more descriptive and use emojis.
`,
});

const socialPostGeneratorFlow = ai.defineFlow(
  {
    name: 'socialPostGeneratorFlow',
    inputSchema: SocialPostInputSchema,
    outputSchema: SocialPostOutputSchema,
  },
  async (input) => {
    const {output} = await socialPostGeneratorPrompt(input);
    return output!;
  }
);

export async function generateSocialPost(
  input: SocialPostInput
): Promise<SocialPostOutput> {
  return socialPostGeneratorFlow(input);
}
